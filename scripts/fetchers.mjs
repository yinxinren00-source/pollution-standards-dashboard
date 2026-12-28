import {
  classifyDomain,
  classifyFiveCategories,
  computeStandardStatus,
  extractBaseCode,
  extractOfficialCodesOrPartial,
  filterActiveConsultations,
  normalizeCode,
  normalizeProvince,
  parseAnnouncementDetail,
  parseConsultationDetail,
  parseStandardTitle,
  parseTitleAbolition,
} from './parser.mjs';

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
};

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchWithRetry(url, options = {}, retries = 2) {
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url, {
        ...options,
        headers: { ...HEADERS, ...(options.headers || {}) },
        signal: AbortSignal.timeout(options.timeoutMs || 18000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (err) {
      lastErr = err;
      if (i < retries) await sleep(600 * (i + 1));
    }
  }
  throw lastErr;
}

function resolveUrl(base, href) {
  try {
    return new URL(href, base).toString();
  } catch {
    return href;
  }
}

function parseMeeListHtml(html, baseUrl) {
  const items = [];
  const seen = new Set();
  for (const m of html.matchAll(/<li[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/li>/gi)) {
    const href = m[1];
    const title = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const dateM = m[0].match(/(20\d{2}-\d{2}-\d{2})/);
    if (!dateM || title.length < 4) continue;
    const url = resolveUrl(baseUrl, href);
    if (seen.has(url)) continue;
    seen.add(url);
    items.push({ date: dateM[1], title, url });
  }
  return items;
}

async function fetchMeePagedList(baseUrl, maxPages = 3) {
  // 先抓第1页，自动读取真实总页数 createPageHTML(N, ...)；多页采用并发池(4并发)快速抓取
  const firstRes = await fetchWithRetry(baseUrl);
  const firstHtml = await firstRes.text();
  const all = [];
  const seen = new Set();
  for (const it of parseMeeListHtml(firstHtml, baseUrl)) {
    if (!seen.has(it.url)) {
      seen.add(it.url);
      all.push(it);
    }
  }
  const pageM = firstHtml.match(/createPageHTML\((\d+)/i);
  const serverPages = pageM ? Number(pageM[1]) : 1;
  const totalPages = Math.min(maxPages, serverPages);

  if (totalPages > 1) {
    const pageIndices = [];
    for (let p = 1; p < totalPages; p++) pageIndices.push(p);
    const CONCURRENCY = 4;
    const pageResults = new Array(pageIndices.length);
    let cursor = 0;
    const workers = Array.from({ length: Math.min(CONCURRENCY, pageIndices.length) }, async () => {
      while (cursor < pageIndices.length) {
        const idx = cursor++;
        const p = pageIndices[idx];
        const pageUrl = `${baseUrl}index_${p}.shtml`;
        try {
          const res = await fetchWithRetry(pageUrl);
          const html = await res.text();
          pageResults[idx] = parseMeeListHtml(html, pageUrl);
        } catch {
          pageResults[idx] = [];
        }
        await sleep(80);
      }
    });
    await Promise.all(workers);
    for (const items of pageResults) {
      for (const it of items || []) {
        if (!seen.has(it.url)) {
          seen.add(it.url);
          all.push(it);
        }
      }
    }
  }
  return all;
}

export const MEE_SOURCES = [
  {
    key: 'jcffbz',
    label: '环境监测方法与规范',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/',
    pages: 100, // 自动按官网实际总页数(createPageHTML)全量抓取，后续翻页增长自动跟随
  },
  {
    key: 'dqhjzlbz',
    label: '大气环境质量标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/dqhjbh/dqhjzlbz/',
    pages: 50,
  },
  {
    key: 'dqgdwry',
    label: '固定源大气排放标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/dqhjbh/dqgdwrywrwpfbz/',
    pages: 50,
  },
  {
    key: 'dqxgbz',
    label: '大气相关标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/dqhjbh/xgbz/',
    pages: 50,
  },
  {
    key: 'shjzlbz',
    label: '水环境质量标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/shjbh/shjzlbz/',
    pages: 50,
  },
  {
    key: 'swrwpfbz',
    label: '水污染物排放标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/shjbh/swrwpfbz/',
    pages: 50,
  },
  {
    key: 'shjxgbzh',
    label: '水环境相关标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/shjbh/xgbzh/',
    pages: 50,
  },
  {
    key: 'pwxk',
    label: '排污许可与自行监测',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/pwxk/',
    pages: 50,
  },
  {
    key: 'otherqt',
    label: '其他环保标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/other/qt/',
    pages: 50,
  },
  {
    key: 'hjzspfbz',
    label: '环境噪声排放标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/wlhj/hjzspfbz/',
    pages: 50,
  },
  {
    key: 'bzfb',
    label: '标准发布公告拆解',
    group: 'announcement',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzfb/',
    pages: 3,
  },
  {
    key: 'bzxgjs',
    label: '标准修改单',
    group: 'amendment',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzxgjs/',
    pages: 2,
  },
  {
    key: 'bzzqyj',
    label: '标准征求意见',
    group: 'consultation',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzzqyj/',
    pages: 3,
  },
  {
    key: 'yjzj',
    label: '综合意见征集',
    group: 'consultation',
    url: 'https://www.mee.gov.cn/hdjl/yjzj/',
    pages: 1,
  },
  {
    key: 'fl',
    label: '国家法律',
    group: 'law',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/fl/',
    pages: 1,
  },
  {
    key: 'xzfg',
    label: '行政法规',
    group: 'law',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/xzfg/',
    pages: 1,
  },
  {
    key: 'dfhjbhbzba',
    label: '全国地方标准备案汇总',
    group: 'local_filing',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/dfhjbhbzba/',
    pages: 1,
  },
];

/**
 * 抓取生态环境部全部栏目，并将「发布公告」「修改单公告」「征求意见通知」全部拆解为逐条独立标准！
 */
export async function fetchMeeAll(
  announcementCache = {},
  consultationCache = {},
  onLog = () => {}
) {
  const sourceStats = [];
  const nationalByCode = new Map(); // 按标准号去重合并，避免同一标准既出现在文本库又出现在公告中重复显示
  const nationalUnindexed = []; // 法律/行政法规/无标准号项
  const consultations = [];
  const localFilings = [];
  const replacements = [];
  const seenConsultationKeys = new Set();
  const seenReplacementKeys = new Set();
  const updatedAnnCache = { ...announcementCache };
  const updatedConCache = { ...consultationCache };
  const today = new Date().toISOString().slice(0, 10);

  const pushReplacement = rep => {
    const key = `${normalizeCode(rep.oldCode)}=>${normalizeCode(rep.newCode)}`;
    if (!rep.oldCode || seenReplacementKeys.has(key)) return;
    seenReplacementKeys.add(key);
    replacements.push({
      ...rep,
      fiveCategories:
        rep.fiveCategories && rep.fiveCategories.length
          ? rep.fiveCategories
          : classifyFiveCategories(`${rep.oldName} ${rep.newName} ${rep.oldCode} ${rep.newCode}`),
    });
  };

  const upsertNationalStandard = item => {
    const norm = item.code ? normalizeCode(item.code) : '';
    const key = norm ? `${norm}${item.isAmendment ? '#AMEND' : ''}` : '';
    if (!key) {
      nationalUnindexed.push(item);
      return;
    }
    const existing = nationalByCode.get(key);
    if (!existing) {
      nationalByCode.set(key, item);
    } else {
      // 合并补充：保留标准文本页链接（更全），补全发布日期、公告文号、替代旧标准
      if (!existing.publishDate && item.publishDate) existing.publishDate = item.publishDate;
      if (!existing.implDate && item.implDate) existing.implDate = item.implDate;
      if (!existing.docNo && item.docNo) existing.docNo = item.docNo;
      if (!existing.announcementUrl && item.announcementUrl) existing.announcementUrl = item.announcementUrl;
      if (item.replaces?.length) {
        existing.replaces = [...new Set([...(existing.replaces || []), ...item.replaces])];
      }
      existing.status = computeStandardStatus(existing.implDate, '', today);
    }
  };

  for (const src of MEE_SOURCES) {
    const t0 = Date.now();
    try {
      const rawItems = await fetchMeePagedList(src.url, src.pages);
      sourceStats.push({
        source: `生态环境部 · ${src.label}`,
        url: src.url,
        count: rawItems.length,
        ok: true,
        ms: Date.now() - t0,
      });
      onLog(`  [OK] MEE ${src.label}: ${rawItems.length} 条 (${Date.now() - t0}ms)`);

      if (src.group === 'national_std') {
        for (const it of rawItems) {
          const parsed = parseStandardTitle(it.title);
          const { fiveCategories, stdNature, tags, isPollutionCore } = classifyDomain(
            `${parsed.name} ${parsed.code}`,
            src.label
          );
          const implDate = it.date;
          const titleAb = parseTitleAbolition(parsed.name, today);
          const status = titleAb.isAbolished ? '已废止' : computeStandardStatus(implDate, '', today);
          upsertNationalStandard({
            id: parsed.code ? `mee-code-${normalizeCode(parsed.code)}` : `mee-std-${it.url}`,
            section: src.label,
            code: parsed.code || '官方暂未编号',
            codes: parsed.code ? [parsed.code] : [],
            title: parsed.name,
            publishDate: '',
            implDate,
            status,
            abolishNote: titleAb.abolishNote || '',
            isAmendment: /修改单/.test(parsed.name),
            docNo: '',
            replaces: parsed.replaces,
            replaceType: parsed.replaceType,
            fiveCategories,
            stdNature,
            tags,
            isPollutionCore,
            url: it.url,
          });

          for (const oldCode of parsed.replaces) {
            pushReplacement({
              scope: '国家标准',
              oldCode,
              oldName: parsed.name,
              newCode: parsed.code || '见新标准',
              newName: parsed.name,
              replaceType: parsed.replaceType || '代替',
              effectiveDate: implDate,
              sourceTitle: `${parsed.name}`,
              fiveCategories,
              url: it.url,
            });
          }
        }
      } else if (src.group === 'announcement' || src.group === 'amendment') {
        // 拆解「标准发布公告」与「标准修改单公告」为逐条独立标准，不再把“关于发布……的公告”放进标准列表！
        let detailFetched = 0;
        let unpackedCount = 0;
        const limit = src.group === 'announcement' ? 35 : 20;

        for (let i = 0; i < rawItems.length; i++) {
          const it = rawItems[i];
          let detail = updatedAnnCache[it.url];
          if (!detail && i < limit) {
            try {
              const res = await fetchWithRetry(it.url);
              const html = await res.text();
              detail = parseAnnouncementDetail(html, it.title, it.date, src.group === 'amendment');
              updatedAnnCache[it.url] = detail;
              detailFetched++;
              await sleep(140);
            } catch {
              detail = null;
            }
          }
          if (!detail) continue;

          // 提取拆解出来的每一项独立标准
          for (const std of detail.publishedStandards || []) {
            unpackedCount++;
            const isAmend = Boolean(std.isAmendment || src.group === 'amendment');
            const secLabel = isAmend ? '标准修改单' : '最新标准发布';
            const { fiveCategories, stdNature, tags, isPollutionCore } = classifyDomain(
              `${std.name} ${std.code}`,
              secLabel
            );
            const implDate = detail.implDate || '';
            const status = computeStandardStatus(implDate, '', today);
            // 仅在精准 1 对 1 匹配时关联旧标准，避免多标准打包公告把 A 标准的废止旧号错挂到 B 标准上
            const myReplaces = (detail.replacementPairs || [])
              .filter(p => p.exactMatched && p.newCode === std.code)
              .map(p => p.oldCode);

            upsertNationalStandard({
              id: `mee-code-${normalizeCode(std.code)}${isAmend ? '-amend' : ''}`,
              section: secLabel,
              code: std.code,
              codes: [std.code],
              title: std.name,
              publishDate: it.date,
              implDate,
              status,
              isAmendment: isAmend,
              docNo: detail.docNo || '',
              replaces: myReplaces,
              announcementTitle: it.title,
              announcementUrl: it.url,
              fiveCategories,
              stdNature,
              tags,
              isPollutionCore,
              url: it.url,
            });
          }

          for (const pair of detail.replacementPairs || []) {
            pushReplacement({
              scope: '国家标准',
              oldCode: pair.oldCode,
              oldName: pair.oldName,
              newCode: pair.newCode,
              newName: pair.newName,
              replaceType: pair.replaceType,
              effectiveDate: pair.effectiveDate || it.date,
              sourceTitle: it.title,
              url: it.url,
            });
          }
        }
        onLog(`       ↳ 拆解为 ${unpackedCount} 条独立标准（新解析正文 ${detailFetched} 篇）`);
      } else if (src.group === 'consultation') {
        // 拆解「征求意见通知」为逐条独立的征求意见稿标准，不再把“关于公开征求……的通知”当作一行！
        let conDetailFetched = 0;
        let unpackedDraftCount = 0;

        for (let i = 0; i < rawItems.length; i++) {
          const it = rawItems[i];
          let detail = updatedConCache[it.url];
          if (!detail && i < 45) {
            try {
              const res = await fetchWithRetry(it.url);
              const html = await res.text();
              detail = parseConsultationDetail(html, it.title);
              updatedConCache[it.url] = detail;
              conDetailFetched++;
              await sleep(130);
            } catch {
              detail = null;
            }
          }

          const drafts =
            detail?.unpackedDrafts?.length
              ? detail.unpackedDrafts
              : [{ code: '官方暂未编号', codes: extractOfficialCodesOrPartial(it.title), title: it.title }];

          for (const d of drafts) {
            const dedupKey = d.title.replace(/[（(].*?[）)]/g, '').replace(/\s+/g, '');
            if (seenConsultationKeys.has(dedupKey)) continue;
            seenConsultationKeys.add(dedupKey);
            unpackedDraftCount++;

            const { fiveCategories, tags, isPollutionCore } = classifyDomain(
              `${d.title} ${(d.codes || []).join(' ')}`,
              src.label
            );

            consultations.push({
              id: `mee-draft-${it.url}#${unpackedDraftCount}`,
              section: src.label,
              code: d.code || '官方暂未编号',
              codes: d.codes || [],
              docNo: detail?.docNo || '',
              title: d.title,
              noticeTitle: detail?.noticeTitle || it.title,
              date: it.date,
              deadline: detail?.deadline || '',
              status: '征求意见中',
              fiveCategories,
              tags,
              isPollutionCore,
              url: it.url, // 直接跳转原官方征求意见公告页
            });
          }
        }
        onLog(`       ↳ 拆解为 ${unpackedDraftCount} 条独立征求意见稿（新解析正文 ${conDetailFetched} 篇）`);
      } else if (src.group === 'local_filing') {
        for (const it of rawItems) {
          localFilings.push({
            id: `mee-dfba-${it.url}`,
            title: it.title,
            date: it.date,
            url: it.url,
          });
        }
      } else if (src.group === 'law') {
        for (const it of rawItems) {
          // 过滤行政法规栏目中混入的“关于废止部分规范性文件的公告”类非法规公告
          if (/^关于废止/.test(it.title)) continue;
          const { fiveCategories, stdNature, tags, isPollutionCore } = classifyDomain(it.title, '法律法规');
          nationalUnindexed.push({
            id: `mee-${src.key}-${it.url}`,
            section: src.label,
            code: src.label,
            codes: [],
            title: it.title,
            publishDate: it.date,
            implDate: '',
            status: '现行',
            isAmendment: false,
            replaces: [],
            fiveCategories,
            stdNature,
            tags,
            isPollutionCore,
            url: it.url,
          });
        }
      }
    } catch (err) {
      sourceStats.push({
        source: `生态环境部 · ${src.label}`,
        url: src.url,
        count: 0,
        ok: false,
        error: err.message,
        ms: Date.now() - t0,
      });
      onLog(`  [ERR] MEE ${src.label}: ${err.message}`);
    }
  }

  // 1) 根据全量替代/废止对照表建立旧标准废止映射
  const fullReplacedBy = new Map();
  for (const rep of replacements) {
    if (/部分/.test(rep.replaceType || '')) continue;
    const oldNorm = normalizeCode(rep.oldCode);
    if (!oldNorm) continue;
    if (!fullReplacedBy.has(oldNorm)) {
      fullReplacedBy.set(oldNorm, { newCode: rep.newCode, effectiveDate: rep.effectiveDate });
    }
  }

  const rawNational = [...nationalByCode.values(), ...nationalUnindexed];

  // 2) 建立「同基础标准号最新版本」索引（例如 GB 13271-2014 已生效，则 GB 13271-2001 必已废止！）
  const extractYr = c => {
    const m = String(c || '').match(/-(19\d{2}|20\d{2}|\d{2})$/);
    if (!m) return 0;
    const n = Number(m[1]);
    return n < 100 ? (n >= 50 ? 1900 + n : 2000 + n) : n;
  };
  const newestByBase = new Map();
  for (const item of rawNational) {
    if (item.isAmendment || item.status === '已废止') continue;
    const base = extractBaseCode(item.code);
    const yr = extractYr(item.code);
    if (!base || !yr) continue;
    const prev = newestByBase.get(base);
    if (!prev || yr > prev.yr) {
      newestByBase.set(base, { yr, item });
    }
  }

  // 3) 收集全部有效「标准修改单」，反向挂载到对应的主标准上，避免执行主标准时漏看强制修改单！
  const amendmentsByCode = new Map();
  for (const item of rawNational) {
    if (!item.isAmendment) continue;
    const norm = normalizeCode(item.code);
    if (!norm) continue;
    if (!amendmentsByCode.has(norm)) amendmentsByCode.set(norm, []);
    amendmentsByCode.get(norm).push({
      title: item.title,
      publishDate: item.publishDate || '',
      implDate: item.implDate || '',
      docNo: item.docNo || '',
      url: item.url,
    });
  }

  const national = rawNational
    .map(item => {
      let next = { ...item };
      // 再次检查标题自身废止声明
      const titleAb = parseTitleAbolition(next.title, today);
      if (titleAb.isAbolished) {
        next.status = '已废止';
        next.abolishNote = titleAb.abolishNote;
      } else if (titleAb.abolishNote && !next.abolishNote) {
        next.abolishNote = titleAb.abolishNote;
      }

      if (!next.isAmendment && next.code) {
        const norm = normalizeCode(next.code);
        // 反向挂载有效修改单
        const ams = amendmentsByCode.get(norm);
        if (ams && ams.length) {
          next.amendments = ams;
        }
        // 查替代对照表
        const repInfo = fullReplacedBy.get(norm);
        if (repInfo) {
          if (!repInfo.effectiveDate || repInfo.effectiveDate <= today) {
            next.status = '已废止';
            next.replacedBy = repInfo.newCode;
          } else {
            next.replacedBy = `${repInfo.newCode}(${repInfo.effectiveDate}起代替)`;
          }
        }
        // 查同基础编号是否有更新的已生效版本
        const base = extractBaseCode(next.code);
        const myYr = extractYr(next.code);
        const newest = base ? newestByBase.get(base) : null;
        if (newest && myYr && newest.yr > myYr) {
          if (newest.item.status === '现行') {
            next.status = '已废止';
            next.replacedBy = next.replacedBy || newest.item.code;
            next.abolishNote = next.abolishNote || `已被新版 ${newest.item.code} 替代`;
          } else if (newest.item.status === '即将实施') {
            next.replacedBy = next.replacedBy || `${newest.item.code}(${newest.item.implDate || '即将'}起代替)`;
          }
        }
      }
      return next;
    })
    .sort((a, b) =>
      (b.implDate || b.publishDate || '').localeCompare(a.implDate || a.publishDate || '')
    );
  const { active: activeConsultations, retired: retiredConsultations } = filterActiveConsultations(
    consultations,
    national,
    today
  );
  if (retiredConsultations.length > 0) {
    onLog(`  [过滤] 自动隐藏 ${retiredConsultations.length} 条已正式发布新标准的过期征求意见稿`);
  }

  activeConsultations.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  replacements.sort((a, b) => (b.effectiveDate || '').localeCompare(a.effectiveDate || ''));

  return {
    national,
    consultations: activeConsultations,
    localFilings,
    replacements,
    sourceStats,
    announcementCache: updatedAnnCache,
    consultationCache: updatedConCache,
  };
}

const DBBA_QUERIES = [
  { key: '污染物排放', status: '', pages: 5, size: 50 },
  { key: '污染物排放', status: '废止', pages: 3, size: 50 },
  { key: '排放限值', status: '', pages: 3, size: 50 },
  { key: '污染源', status: '', pages: 3, size: 50 },
  { key: '环境监测', status: '', pages: 2, size: 50 },
  { key: '水质监测', status: '', pages: 2, size: 50 },
  { key: '环境空气', status: '', pages: 2, size: 50 },
  { key: '地表水', status: '', pages: 2, size: 50 },
  { key: '挥发性有机物', status: '', pages: 3, size: 50 },
  { key: '挥发性有机物', status: '废止', pages: 1, size: 50 },
  { key: '非甲烷总烃', status: '', pages: 1, size: 50 },
  { key: '恶臭', status: '', pages: 2, size: 50 },
  { key: '烟气', status: '', pages: 2, size: 50 },
  { key: '工业废气', status: '', pages: 2, size: 50 },
  { key: '污水处理', status: '', pages: 2, size: 50 },
  { key: '固定污染源', status: '', pages: 2, size: 50 },
  { key: '自行监测', status: '', pages: 2, size: 50 },
  { key: '在线监测', status: '', pages: 2, size: 50 },
  { key: '自动监测', status: '', pages: 2, size: 50 },
  { key: '环境噪声', status: '', pages: 1, size: 50 },
  { key: '水污染物', status: '', pages: 3, size: 50 },
  { key: '大气污染物', status: '', pages: 3, size: 50 },
  { key: '大气污染物', status: '废止', pages: 2, size: 50 },
  { key: '水污染物', status: '废止', pages: 2, size: 50 },
];

function msToDate(ts) {
  if (!ts || Number.isNaN(Number(ts))) return '';
  try {
    return new Date(Number(ts)).toISOString().slice(0, 10);
  } catch {
    return '';
  }
}

export async function fetchDbbaLocalStandards(onLog = () => {}) {
  const apiUrl = 'https://dbba.sacinfo.org.cn/stdQueryList';
  const map = new Map();
  const today = new Date().toISOString().slice(0, 10);
  const t0 = Date.now();
  let requestsOk = 0;
  let requestsFailed = 0;

  for (const q of DBBA_QUERIES) {
    for (let page = 1; page <= q.pages; page++) {
      const body = new URLSearchParams({
        current: String(page),
        size: String(q.size),
        key: q.key,
        status: q.status,
      }).toString();

      try {
        const res = await fetchWithRetry(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body,
        });
        const json = await res.json();
        requestsOk++;
        const records = json.records || [];
        if (records.length === 0) break;

        for (const r of records) {
          const pk = r.pk || `${r.code}-${r.chName}`;
          const code = normalizeCode(r.code || '') || '官方暂未编号';
          const title = String(r.chName || '').trim();
          if (!title) continue;
          if (/食品安全|食品中|粮食|饲料|临床|医用|桥梁|建筑结构|气象|地震|病虫害|林木|草原鼠害|交通流量|铁路|公路养护|电梯|起重机|游乐设施|体育场馆/.test(title)) {
            continue;
          }
          const province = normalizeProvince(r.industry, code);
          const issueDate = msToDate(r.issueDate);
          const actDate = msToDate(r.actDate);
          const recordDate = msToDate(r.recordDate);
          const rawStatus = r.displayStatus || r.status || '';
          const status = computeStandardStatus(actDate, rawStatus, today);
          const { fiveCategories, stdNature, tags, isPollutionCore } = classifyDomain(`${title} ${code}`, '地方标准');

          const existing = map.get(pk);
          if (!existing || (status === '已废止' && existing.status !== '已废止')) {
            map.set(pk, {
              id: `dbba-${pk}`,
              pk,
              code,
              title,
              province,
              chargeDept: r.chargeDept || '',
              recordNo: r.recordNo || '',
              issueDate,
              implDate: actDate,
              recordDate,
              status,
              rawStatus,
              fiveCategories,
              stdNature,
              tags,
              isPollutionCore,
              url: r.pk ? `https://dbba.sacinfo.org.cn/stdDetail/${r.pk}` : 'https://dbba.sacinfo.org.cn/',
            });
          }
        }

        if (page >= (json.pages || 1)) break;
        await sleep(140);
      } catch (err) {
        requestsFailed++;
        onLog(`  [WARN] DBBA(${q.key}/${q.status || '全状态'} p${page}): ${err.message}`);
        break;
      }
    }
  }

  const localStandards = [...map.values()].sort((a, b) =>
    (b.issueDate || b.recordDate || b.implDate || '').localeCompare(
      a.issueDate || a.recordDate || a.implDate || ''
    )
  );

  const stat = {
    source: '全国地方标准信息服务平台（覆盖31省）',
    url: 'https://dbba.sacinfo.org.cn/',
    count: localStandards.length,
    ok: requestsOk > 0,
    error: requestsFailed > 0 ? `${requestsFailed} 个分页请求失败` : undefined,
    ms: Date.now() - t0,
  };
  onLog(`  [OK] DBBA 全国地方标准: 去重后 ${localStandards.length} 条 (${stat.ms}ms)`);

  return { localStandards, stat };
}
