import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchDbbaLocalStandards, fetchMeeAll } from './fetchers.mjs';
import { FIVE_CATEGORIES, PROVINCES, classifyDomain, computeDiff, evaluateWatchlist, normalizeCode } from './parser.mjs';
import { buildDashboardHtml } from './build_dashboard.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const PATHS = {
  watchlist: path.join(ROOT, 'config', 'watchlist.json'),
  classicStandards: path.join(ROOT, 'config', 'classic_standards.json'),
  dataDir: path.join(ROOT, 'data'),
  outputDir: path.join(ROOT, 'output'),
  latest: path.join(ROOT, 'data', 'latest.json'),
  previous: path.join(ROOT, 'data', 'previous.json'),
  cache: path.join(ROOT, 'data', 'announcement_cache.json'),
  conCache: path.join(ROOT, 'data', 'consultation_cache.json'),
  historyLog: path.join(ROOT, 'data', 'history_log.json'),
  dashboardHtml: path.join(ROOT, 'output', '污染源标准规范监控看板.html'),
  pagesIndexHtml: path.join(ROOT, 'docs', 'index.html'),
};

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function formatLocalTime(date) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

async function main() {
  const tStart = Date.now();
  const now = new Date();
  console.log('==============================================================');
  console.log('  污染源环境监测法律法规与标准规范监控看板 · 数据采集与更新');
  console.log(`  启动时间: ${formatLocalTime(now)}`);
  console.log('==============================================================\n');

  fs.mkdirSync(PATHS.dataDir, { recursive: true });
  fs.mkdirSync(PATHS.outputDir, { recursive: true });
  fs.mkdirSync(path.dirname(PATHS.pagesIndexHtml), { recursive: true });

  const watchlistCfg = readJsonSafe(PATHS.watchlist, { items: [] });
  const classicCfg = readJsonSafe(PATHS.classicStandards, { items: [] });
  const previousSnapshot = readJsonSafe(PATHS.latest, null);
  const announcementCache = readJsonSafe(PATHS.cache, {});
  const consultationCache = readJsonSafe(PATHS.conCache, {});
  const historyLog = readJsonSafe(PATHS.historyLog, []);

  console.log('[1/4] 正在抓取生态环境部官网（五大类+通用法规、标准发布、征求意见、标准文本、地方备案）...');
  const meeResult = await fetchMeeAll(announcementCache, consultationCache, msg => console.log(msg));

  console.log('\n[2/4] 正在抓取全国地方标准信息服务平台（覆盖全国31省现行/即将实施/废止）...');
  const dbbaResult = await fetchDbbaLocalStandards(msg => console.log(msg));

  console.log('\n[3/4] 正在执行增量变更比对（Diff）与核心台账预警匹配...');
  // 容错保底：若某次云端抓取因目标站点临时超时导致空结果，自动沿用上一版快照中对应数据，防止在线看板变空
  const useFallbackMee = meeResult.national.length === 0 && previousSnapshot?.national?.length > 0;
  const useFallbackCon = meeResult.consultations.length === 0 && previousSnapshot?.consultations?.length > 0;
  const useFallbackLoc = dbbaResult.localStandards.length === 0 && previousSnapshot?.localStandards?.length > 0;
  if (useFallbackMee) console.log('  [保底] 生态环境部本次未获取到数据，自动沿用上次有效快照');
  if (useFallbackLoc) console.log('  [保底] 全国地方标准平台本次未获取到数据，自动沿用上次有效快照');

  // 补齐 2014 年前发布但目前仍执行的经典国家基础标准（仅当实时列表中未出现时补入，并自动校验是否已被新版废止）
  const baseNational = useFallbackMee ? previousSnapshot.national : meeResult.national;
  const existingCodes = new Set(baseNational.map(x => normalizeCode(x.code)).filter(Boolean));
  const fullAbolishedSet = new Set(
    (meeResult.replacements.length ? meeResult.replacements : (previousSnapshot?.replacements || []))
      .filter(r => !/部分/.test(r.replaceType || ''))
      .map(r => normalizeCode(r.oldCode))
  );
  const classicExtras = [];
  for (const c of classicCfg.items || []) {
    const norm = normalizeCode(c.code);
    if (!norm || existingCodes.has(norm)) continue;
    const { fiveCategories, stdNature, tags, isPollutionCore } = classifyDomain(`${c.title} ${norm}`, c.section);
    classicExtras.push({
      id: `mee-classic-${norm}`,
      section: c.section,
      code: norm,
      codes: [norm],
      title: c.title,
      publishDate: '',
      implDate: c.implDate || '',
      status: fullAbolishedSet.has(norm) ? '已废止' : '现行',
      isAmendment: false,
      amendments: c.knownAmendments || [],
      replaces: [],
      fiveCategories,
      stdNature,
      tags,
      isPollutionCore,
      url: c.url,
    });
  }

  const currentCore = {
    meta: {
      generatedAt: now.toISOString(),
      generatedAtLocal: formatLocalTime(now),
      durationMs: Date.now() - tStart,
    },
    national: [...baseNational, ...classicExtras],
    consultations: useFallbackCon ? previousSnapshot.consultations : meeResult.consultations,
    localFilings: meeResult.localFilings.length ? meeResult.localFilings : (previousSnapshot?.localFilings || []),
    replacements: meeResult.replacements.length ? meeResult.replacements : (previousSnapshot?.replacements || []),
    localStandards: useFallbackLoc ? previousSnapshot.localStandards : dbbaResult.localStandards,
    sourceStats: [...meeResult.sourceStats, dbbaResult.stat],
    categories: FIVE_CATEGORIES,
    provinces: PROVINCES,
  };

  const diff = computeDiff(currentCore, previousSnapshot);
  const watchlist = evaluateWatchlist(watchlistCfg.items || [], {
    national: currentCore.national,
    consultations: currentCore.consultations,
    replacements: currentCore.replacements,
  });

  const durationMs = Date.now() - tStart;
  currentCore.meta.durationMs = durationMs;

  const logEntry = {
    timeIso: now.toISOString(),
    timeLocal: formatLocalTime(now),
    nationalCount: currentCore.national.length,
    consultCount: currentCore.consultations.length,
    localCount: currentCore.localStandards.length,
    replacementCount: currentCore.replacements.length,
    newTotal: diff.summary?.totalNew || 0,
    statusChanged: diff.summary?.statusChanged || 0,
    newlyAbolished: diff.summary?.newlyAbolished || 0,
    durationMs,
  };
  const updatedLog = [...historyLog, logEntry].slice(-60);

  const fullPayload = {
    ...currentCore,
    diff,
    watchlist,
    historyLog: updatedLog,
  };

  // 保存快照（若已有旧 latest.json，备份到 previous.json）
  if (previousSnapshot) {
    writeJson(PATHS.previous, previousSnapshot);
  }
  writeJson(PATHS.latest, currentCore);
  writeJson(PATHS.cache, meeResult.announcementCache);
  writeJson(PATHS.conCache, meeResult.consultationCache);
  writeJson(PATHS.historyLog, updatedLog);

  console.log('\n[4/4] 正在生成独立静态 HTML 看板（含 GitHub Pages 入口 docs/index.html）...');
  const html = buildDashboardHtml(fullPayload);
  fs.writeFileSync(PATHS.dashboardHtml, html, 'utf8');
  fs.writeFileSync(PATHS.pagesIndexHtml, html, 'utf8');

  const provCovered = new Set(
    currentCore.localStandards.map(x => x.province).filter(p => p && p !== '其他/跨省')
  ).size;
  const alertCount = watchlist.filter(x => x.alertLevel === 'danger' || x.alertLevel === 'warning').length;

  console.log('\n==============================================================');
  console.log('  ✅ 更新完成！');
  console.log(`  - 国家标准与法规库：${currentCore.national.length} 条`);
  console.log(`  - 征求意见稿追踪  ：${currentCore.consultations.length} 条`);
  console.log(`  - 废止与替代对照  ：${currentCore.replacements.length} 对`);
  console.log(`  - 全国地方标准    ：${currentCore.localStandards.length} 条（覆盖 ${provCovered}/31 省市区）`);
  console.log(`  - 核心台账预警    ：${alertCount} 项命中修订/修改单/废止动态`);
  if (!diff.isFirstRun) {
    console.log(`  - 本次增量对比    ：新增 ${diff.summary.totalNew} 条 | 状态变更 ${diff.summary.statusChanged} 条 | 新增废止/替代 ${diff.summary.newlyAbolished} 条`);
  } else {
    console.log('  - 本次为首次运行  ：已建立本地基线快照，下次更新自动展示增量变化');
  }
  console.log(`  - 静态看板文件    ：${PATHS.dashboardHtml}`);
  console.log(`  - 总耗时          ：${(durationMs / 1000).toFixed(1)} 秒`);
  console.log('==============================================================');
}

main().catch(err => {
  console.error('\n[FATAL] 更新过程发生错误:', err);
  process.exit(1);
});
