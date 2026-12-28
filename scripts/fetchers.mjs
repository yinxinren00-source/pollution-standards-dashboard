import {
  classifyDomain,
  classifyFiveCategories,
  computeStandardStatus,
  extractOfficialCodesOrPartial,
  normalizeCode,
  normalizeProvince,
  parseAnnouncementDetail,
  parseConsultationDetail,
  parseStandardTitle,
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
  const all = [];
  const seen = new Set();
  for (let p = 0; p < maxPages; p++) {
    const pageUrl = p === 0 ? baseUrl : `${baseUrl}index_${p}.shtml`;
    try {
      const res = await fetchWithRetry(pageUrl);
      const html = await res.text();
      const items = parseMeeListHtml(html, pageUrl);
      if (items.length === 0) break;
      for (const it of items) {
        if (!seen.has(it.url)) {
          seen.add(it.url);
          all.push(it);
        }
      }
      if (p < maxPages - 1) await sleep(200);
    } catch {
      if (p === 0) throw new Error(`抓取失败: ${pageUrl}`);
      break;
    }
  }
  return all;
}

/**
 * 生态环境部核心栏目配置（覆盖五大类 + 其他/通用）
 */
export const MEE_SOURCES = [
  {
    key: 'bzfb',
    label: '国家标准发布公告',
    group: 'announcement',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzfb/',
    pages: 3,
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
    key: 'bzxgjs',
    label: '标准修改与解释',
    group: 'national',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzxgjs/',
    pages: 2,
  },
  {
    key: 'jcffbz',
    label: '环境监测方法与规范',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/',
    pages: 5,
  },
  {
    key: 'dqhjzlbz',
    label: '大气环境质量标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/dqhjbh/dqhjzlbz/',
    pages: 2,
  },
  {
    key: 'shjzlbz',
    label: '水环境质量标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/shjbh/shjzlbz/',
    pages: 2,
  },
  {
    key: 'shjxgbzh',
    label: '水环境相关标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/shjbh/xgbzh/',
    pages: 2,
  },
  {
    key: 'dqgdwry',
    label: '固定源大气排放标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/dqhjbh/dqgdwrywrwpfbz/',
    pages: 4,
  },
  {
    key: 'swrwpfbz',
    label: '水污染物排放标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/shjbh/swrwpfbz/',
    pages: 4,
  },
  {
    key: 'pwxk',
    label: '排污许可标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/pwxk/',
    pages: 2,
  },
  {
    key: 'hjzspfbz',
    label: '环境噪声排放标准',
    group: 'national_std',
    url: 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/wlhj/hjzspfbz/',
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
 * 抓取生态环境部全部栏目 + 增量解析公告正文与征求意见稿正文
 */
export async function fetchMeeAll(
  announcementCache = {},
  consultationCache = {},
  onLog = () => {}
) {
  const sourceStats = [];
  const national = [];
  const consultations = [];
  const localFilings = [];
  const replacements = [];
  const seenConsultationUrls = new Set();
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
          : classifyFiveCategories(`${rep.oldName} ${rep.newName} ${rep.oldCode} ${rep.newCode} ${rep.sourceTitle || ''}`),
    });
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

      if (src.group === 'consultation') {
        let conDetailFetched = 0;
        for (let i = 0; i < rawItems.length; i++) {
          const it = rawItems[i];
          if (seenConsultationUrls.has(it.url)) continue;
          seenConsultationUrls.add(it.url);

          // 增量解析征求意见稿详情页（提取完整标题、官方标准号/文号、意见截止日期与附件清单）
          let detail = updatedConCache[it.url];
          if (!detail && i < 45) {
            try {
              const res = await fetchWithRetry(it.url);
              const html = await res.text();
              detail = parseConsultationDetail(html, it.title);
              updatedConCache[it.url] = detail;
              conDetailFetched++;
              await sleep(140);
            } catch {
              detail = null;
            }
          }

          const title = detail?.fullTitle || it.title;
          const codes = detail?.codes?.length ? detail.codes : extractOfficialCodesOrPartial(title);
          const displayCode =
            detail?.displayCode ||
            (codes.length ? codes.slice(0, 3).join('、') : '官方暂未编号');
          const searchExtra = detail?.searchExtra || '';
          const { fiveCategories, tags, isPollutionCore } = classifyDomain(
            `${title} ${codes.join(' ')} ${searchExtra}`,
            src.label
          );

          consultations.push({
            id: `mee-con-${it.url}`,
            section: src.label,
            code: displayCode,
            codes,
            docNo: detail?.docNo || '',
            title,
            date: it.date,
            deadline: detail?.deadline || '',
            draftItems: detail?.draftItems || [],
            searchExtra,
            status: '征求意见中',
            fiveCategories,
            tags,
            isPollutionCore,
            url: it.url,
          });
        }
        if (conDetailFetched > 0) {
          onLog(`       ↳ 新解析征求意见稿正文 ${conDetailFetched} 篇（提取官方标准号/文号与附件清单）`);
        }
      } else if (src.group === 'local_filing') {
        for (const it of rawItems) {
          localFilings.push({
            id: `mee-dfba-${it.url}`,
            title: it.title,
            date: it.date,
            url: it.url,
          });
        }
      } else if (src.group === 'announcement') {
        let detailFetched = 0;
        for (let i = 0; i < rawItems.length; i++) {
          const it = rawItems[i];
          let detail = updatedAnnCache[it.url];
          if (!detail && i < 30) {
            try {
              const res = await fetchWithRetry(it.url);
              const html = await res.text();
              detail = parseAnnouncementDetail(html, it.title, it.date);
              updatedAnnCache[it.url] = detail;
              detailFetched++;
              await sleep(150);
            } catch {
              detail = null;
            }
          }

          const codes = detail?.publishedStandards?.map(s => s.code) || extractOfficialCodesOrPartial(it.title);
          const pubNames = (detail?.publishedStandards || []).map(s => `${s.code} ${s.name}`).join(' ');
          const { fiveCategories, tags, isPollutionCore } = classifyDomain(
            `${it.title} ${pubNames}`,
            src.label
          );
          const implDate = detail?.implDate || '';
          const status = computeStandardStatus(implDate, '', today);
          const displayCode =
            codes.length > 0
              ? codes.slice(0, 3).join('、') + (codes.length > 3 ? ` 等${codes.length}项` : '')
              : (detail?.docNo || '见公告原文');

          national.push({
            id: `mee-ann-${it.url}`,
            section: src.label,
            code: displayCode,
            codes,
            title: it.title,
            publishDate: it.date,
            implDate,
            status,
            docNo: detail?.docNo || '',
            replaces: detail?.abolishedStandards?.map(a => a.code) || [],
            publishedCount: detail?.publishedStandards?.length || 0,
            searchExtra: pubNames,
            summary: detail?.summary || '',
            fiveCategories,
            tags,
            isPollutionCore,
            url: it.url,
          });

          if (detail?.replacementPairs?.length) {
            for (const pair of detail.replacementPairs) {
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
        }
        if (detailFetched > 0) {
          onLog(`       ↳ 新解析公告正文 ${detailFetched} 篇（提取替代/废止信息）`);
        }
      } else if (src.group === 'national_std') {
        for (const it of rawItems) {
          const parsed = parseStandardTitle(it.title);
          const { fiveCategories, tags, isPollutionCore } = classifyDomain(
            `${parsed.name} ${parsed.code}`,
            src.label
          );
          const implDate = it.date;
          const status = computeStandardStatus(implDate, '', today);
          national.push({
            id: `mee-std-${it.url}`,
            section: src.label,
            code: parsed.code || '见标准原文',
            codes: parsed.code ? [parsed.code] : [],
            title: parsed.name,
            publishDate: '',
            implDate,
            status,
            docNo: '',
            replaces: parsed.replaces,
            replaceType: parsed.replaceType,
            fiveCategories,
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
              sourceTitle: `${src.label}：${parsed.name}`,
              fiveCategories,
              url: it.url,
            });
          }
        }
      } else {
        // law / bzxgjs
        for (const it of rawItems) {
          const sectionName = src.group === 'law' ? '法律法规' : src.label;
          const codes = extractOfficialCodesOrPartial(it.title);
          const { fiveCategories, tags, isPollutionCore } = classifyDomain(it.title, sectionName);
          national.push({
            id: `mee-${src.key}-${it.url}`,
            section: sectionName,
            subSection: src.label,
            code: codes.length ? codes.join('、') : (src.group === 'law' ? src.label : '见修改单原文'),
            codes,
            title: it.title,
            publishDate: it.date,
            implDate: '',
            status: '现行',
            replaces: [],
            fiveCategories,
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

  consultations.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  national.sort((a, b) => (b.implDate || b.publishDate || '').localeCompare(a.implDate || a.publishDate || ''));
  replacements.sort((a, b) => (b.effectiveDate || '').localeCompare(a.effectiveDate || ''));

  return {
    national,
    consultations,
    localFilings,
    replacements,
    sourceStats,
    announcementCache: updatedAnnCache,
    consultationCache: updatedConCache,
  };
}

/**
 * 全国地方标准信息服务平台（dbba.sacinfo.org.cn）
 * 覆盖全国全部 31 省/市/自治区：五大类 + 通用环保监测与排放地方标准（含现行/即将实施/已废止）
 */
const DBBA_QUERIES = [
  { key: '污染物排放', status: '', pages: 5, size: 50 },
  { key: '污染物排放', status: '废止', pages: 3, size: 50 },
  { key: '污染源', status: '', pages: 3, size: 50 },
  { key: '环境监测', status: '', pages: 2, size: 50 },
  { key: '环境空气', status: '', pages: 2, size: 50 },
  { key: '地表水', status: '', pages: 2, size: 50 },
  { key: '挥发性有机物', status: '', pages: 3, size: 50 },
  { key: '挥发性有机物', status: '废止', pages: 1, size: 50 },
  { key: '非甲烷总烃', status: '', pages: 1, size: 50 },
  { key: '固定污染源', status: '', pages: 2, size: 50 },
  { key: '自行监测', status: '', pages: 2, size: 50 },
  { key: '在线监测', status: '', pages: 2, size: 50 },
  { key: '自动监测', status: '', pages: 2, size: 50 },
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
          const { fiveCategories, tags, isPollutionCore } = classifyDomain(`${title} ${code}`, '地方标准');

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
