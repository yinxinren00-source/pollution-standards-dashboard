// 31 省/自治区/直辖市官方元数据（含地方标准前缀与省级生态环境厅局官网）
export const PROVINCES = [
  // 华北
  { name: '北京市', short: '北京', dbPrefix: 'DB11', region: '华北', url: 'https://sthjj.beijing.gov.cn/' },
  { name: '天津市', short: '天津', dbPrefix: 'DB12', region: '华北', url: 'https://sthj.tj.gov.cn/' },
  { name: '河北省', short: '河北', dbPrefix: 'DB13', region: '华北', url: 'https://hbepb.hebei.gov.cn/' },
  { name: '山西省', short: '山西', dbPrefix: 'DB14', region: '华北', url: 'https://sthjt.shanxi.gov.cn/' },
  { name: '内蒙古自治区', short: '内蒙古', dbPrefix: 'DB15', region: '华北', url: 'https://sthjt.nmg.gov.cn/' },
  // 东北
  { name: '辽宁省', short: '辽宁', dbPrefix: 'DB21', region: '东北', url: 'https://sthj.ln.gov.cn/' },
  { name: '吉林省', short: '吉林', dbPrefix: 'DB22', region: '东北', url: 'https://sthjt.jl.gov.cn/' },
  { name: '黑龙江省', short: '黑龙江', dbPrefix: 'DB23', region: '东北', url: 'https://sthj.hlj.gov.cn/' },
  // 华东
  { name: '上海市', short: '上海', dbPrefix: 'DB31', region: '华东', url: 'https://sthj.sh.gov.cn/' },
  { name: '江苏省', short: '江苏', dbPrefix: 'DB32', region: '华东', url: 'https://sthjt.jiangsu.gov.cn/' },
  { name: '浙江省', short: '浙江', dbPrefix: 'DB33', region: '华东', url: 'https://sthjt.zj.gov.cn/' },
  { name: '安徽省', short: '安徽', dbPrefix: 'DB34', region: '华东', url: 'https://sthjt.ah.gov.cn/' },
  { name: '福建省', short: '福建', dbPrefix: 'DB35', region: '华东', url: 'https://sthjt.fujian.gov.cn/' },
  { name: '江西省', short: '江西', dbPrefix: 'DB36', region: '华东', url: 'https://sthjt.jiangxi.gov.cn/' },
  { name: '山东省', short: '山东', dbPrefix: 'DB37', region: '华东', url: 'https://sthj.shandong.gov.cn/' },
  // 华中
  { name: '河南省', short: '河南', dbPrefix: 'DB41', region: '华中', url: 'https://sthjt.henan.gov.cn/' },
  { name: '湖北省', short: '湖北', dbPrefix: 'DB42', region: '华中', url: 'https://sthjt.hubei.gov.cn/' },
  { name: '湖南省', short: '湖南', dbPrefix: 'DB43', region: '华中', url: 'https://sthjt.hunan.gov.cn/' },
  // 华南
  { name: '广东省', short: '广东', dbPrefix: 'DB44', region: '华南', url: 'https://gdee.gd.gov.cn/' },
  { name: '广西壮族自治区', short: '广西', dbPrefix: 'DB45', region: '华南', url: 'https://sthjt.gxzf.gov.cn/' },
  { name: '海南省', short: '海南', dbPrefix: 'DB46', region: '华南', url: 'https://hnsthb.hainan.gov.cn/' },
  // 西南
  { name: '重庆市', short: '重庆', dbPrefix: 'DB50', region: '西南', url: 'https://sthjj.cq.gov.cn/' },
  { name: '四川省', short: '四川', dbPrefix: 'DB51', region: '西南', url: 'https://sthjt.sc.gov.cn/' },
  { name: '贵州省', short: '贵州', dbPrefix: 'DB52', region: '西南', url: 'https://sthj.guizhou.gov.cn/' },
  { name: '云南省', short: '云南', dbPrefix: 'DB53', region: '西南', url: 'https://sthjt.yn.gov.cn/' },
  { name: '西藏自治区', short: '西藏', dbPrefix: 'DB54', region: '西南', url: 'https://ee.xizang.gov.cn/' },
  // 西北
  { name: '陕西省', short: '陕西', dbPrefix: 'DB61', region: '西北', url: 'https://sthjt.shaanxi.gov.cn/' },
  { name: '甘肃省', short: '甘肃', dbPrefix: 'DB62', region: '西北', url: 'https://sthj.gansu.gov.cn/' },
  { name: '青海省', short: '青海', dbPrefix: 'DB63', region: '西北', url: 'https://sthjt.qinghai.gov.cn/' },
  { name: '宁夏回族自治区', short: '宁夏', dbPrefix: 'DB64', region: '西北', url: 'https://sthjt.nx.gov.cn/' },
  { name: '新疆维吾尔自治区', short: '新疆', dbPrefix: 'DB65', region: '西北', url: 'https://sthjt.xinjiang.gov.cn/' },
];

export const PROVINCE_BY_PREFIX = Object.fromEntries(PROVINCES.map(p => [p.dbPrefix, p]));
export const PROVINCE_BY_NAME = Object.fromEntries(PROVINCES.map(p => [p.name, p]));

export function normalizeProvince(rawIndustry, code = '') {
  if (rawIndustry) {
    for (const p of PROVINCES) {
      if (rawIndustry === p.name || rawIndustry.startsWith(p.short)) return p.name;
    }
  }
  const m = String(code || '').match(/^(DB\d{2})/i);
  if (m && PROVINCE_BY_PREFIX[m[1].toUpperCase()]) {
    return PROVINCE_BY_PREFIX[m[1].toUpperCase()].name;
  }
  return rawIndustry || '其他/跨省';
}

export function normalizeCode(code) {
  if (!code) return '';
  return String(code)
    .trim()
    .replace(/[—–－−]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/^(HJ|GB|DB\d{2})(\/T)?\s*(\d)/i, (_, p1, p2, d) => `${p1.toUpperCase()}${(p2 || '').toUpperCase()} ${d}`);
}

export function extractBaseCode(code) {
  const norm = normalizeCode(code);
  const m = norm.match(/^((?:HJ|GB|DB\d{2})(?:\/T)?\s*[\d.]+)/i);
  return m ? m[1].replace(/\/T/i, '').replace(/\s+/g, '') : '';
}

const STD_CODE_RE = /(?:HJ|GB|DB\d{2})(?:\/T)?\s*\d+(?:\.\d+)?\s*[—–－\-]\s*(?:19|20)\d{2}/gi;

export function extractAllCodes(text) {
  if (!text) return [];
  const matches = text.match(STD_CODE_RE) || [];
  const seen = new Set();
  const res = [];
  for (const raw of matches) {
    const c = normalizeCode(raw);
    if (!seen.has(c)) {
      seen.add(c);
      res.push(c);
    }
  }
  return res;
}

/**
 * 解析生态环境部标准文本列表标题：提取标准名、标准号、替代/部分替代旧标准列表
 * 示例：纺织工业水污染物排放标准 GB 4287—2026代替GB 4287—2012、GB 28936—2012等
 */
export function parseStandardTitle(rawTitle) {
  const cleaned = String(rawTitle || '').replace(/\s+/g, ' ').trim();
  const replIdx = cleaned.search(/(?:部分)?代替/);
  let mainPart = cleaned;
  let replacePart = '';
  let replaceType = '';
  if (replIdx !== -1) {
    mainPart = cleaned.slice(0, replIdx).trim();
    const rest = cleaned.slice(replIdx);
    replaceType = rest.startsWith('部分代替') ? '部分代替' : '代替';
    replacePart = rest.replace(/^(?:部分)?代替\s*/, '').trim();
  }
  const mainCodes = extractAllCodes(mainPart);
  const code = mainCodes[0] || '';
  const name = code
    ? mainPart.replace(STD_CODE_RE, '').replace(/\s+/g, ' ').trim()
    : mainPart;
  const replaces = extractAllCodes(replacePart);
  return {
    name: name || cleaned,
    code,
    replaces,
    replaceType: replaces.length ? replaceType : '',
    replaceText: replacePart,
  };
}

/**
 * 清理 HTML 为纯文本
 */
export function htmlToText(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|li|tr|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function parseCnDate(str) {
  if (!str) return '';
  const m = str.match(/(20\d{2})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
  if (!m) return '';
  return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
}

/**
 * 解析生态环境部「标准发布公告」详情页正文，精准提取：
 * - 发布文号
 * - 新发布标准清单（名称 + 标准号）
 * - 统一实施日期
 * - 同时废止 / 被代替的旧标准清单
 */
export function parseAnnouncementDetail(html, fallbackTitle = '', fallbackDate = '') {
  const fullText = htmlToText(html);
  // 截取公告正文区域（从“为贯彻”或“现批准”或“标准名称”开始，到“特此公告”或“印发”结束）
  let body = fullText;
  const startIdx = body.search(/为贯彻|现批准|现发布|根据《/);
  if (startIdx !== -1) body = body.slice(startIdx);
  const endIdx = body.search(/特此公告|生态环境部办公厅|字号：|相关阅读推荐/);
  if (endIdx !== -1) body = body.slice(0, endIdx + 10);

  const docNoMatch = fullText.match(/公告\s*20\d{2}\s*年\s*第\s*\d+\s*号/);
  const docNo = docNoMatch ? docNoMatch[0].replace(/\s+/g, ' ') : '';

  // 提取实施日期
  let implDate = '';
  const implMatch = body.match(/自\s*(20\d{2}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日)\s*起\s*实施/);
  if (implMatch) implDate = parseCnDate(implMatch[1]);

  // 将正文拆成“发布段”和“废止/代替段”
  const abolishSplitIdx = body.search(/自(?:标准|上述标准|以上标准)?实施之日起|同时废止|予以废止|不再执行/);
  const publishPart = abolishSplitIdx !== -1 ? body.slice(0, abolishSplitIdx) : body;
  const abolishPart = abolishSplitIdx !== -1 ? body.slice(abolishSplitIdx) : '';

  // 提取新发布标准（匹配《标准名》（标准号））
  const publishedStandards = [];
  const pubSeen = new Set();
  const pairRe = /《([^》]{2,120})》\s*[（(]\s*((?:HJ|GB)(?:\/T)?\s*\d+(?:\.\d+)?\s*[—–－\-]\s*(?:19|20)\d{2})\s*[）)]/gi;
  for (const m of publishPart.matchAll(pairRe)) {
    const name = m[1].replace(/\s+/g, ' ').trim();
    const code = normalizeCode(m[2]);
    if (!pubSeen.has(code)) {
      pubSeen.add(code);
      publishedStandards.push({ code, name });
    }
  }

  // 提取废止/代替旧标准
  const abolishedStandards = [];
  const abSeen = new Set();
  if (abolishPart) {
    // 截取废止句子（到句号或“以上标准内容”结束）
    const abSentenceEnd = abolishPart.search(/以上标准内容|特此公告|附件/);
    const abScope = abSentenceEnd !== -1 ? abolishPart.slice(0, abSentenceEnd) : abolishPart;
    for (const m of abScope.matchAll(pairRe)) {
      const name = m[1].replace(/\s+/g, ' ').trim();
      const code = normalizeCode(m[2]);
      if (!abSeen.has(code)) {
        abSeen.add(code);
        abolishedStandards.push({ code, name, isPartial: /部分废止|部分代替/.test(abScope) });
      }
    }
    // 兜底：若只写了标准号没写书名号
    if (abolishedStandards.length === 0) {
      for (const c of extractAllCodes(abScope)) {
        if (!pubSeen.has(c) && !abSeen.has(c)) {
          abSeen.add(c);
          abolishedStandards.push({ code: c, name: '', isPartial: /部分废止|部分代替/.test(abScope) });
        }
      }
    }
  }

  // 为每条废止标准尽量匹配对应的新标准
  const replacementPairs = abolishedStandards.map(oldStd => {
    const oldBase = extractBaseCode(oldStd.code);
    let matchedNew = publishedStandards.find(ns => extractBaseCode(ns.code) === oldBase);
    if (!matchedNew && publishedStandards.length === 1) {
      matchedNew = publishedStandards[0];
    }
    return {
      oldCode: oldStd.code,
      oldName: oldStd.name || matchedNew?.name || fallbackTitle,
      newCode: matchedNew ? matchedNew.code : (publishedStandards.map(x => x.code).join('、') || '见公告'),
      newName: matchedNew ? matchedNew.name : '',
      replaceType: oldStd.isPartial ? '部分废止/代替' : '废止/被代替',
      effectiveDate: implDate || fallbackDate,
    };
  });

  return {
    docNo,
    implDate,
    publishedStandards,
    abolishedStandards,
    replacementPairs,
    summary: body.slice(0, 260).replace(/\n/g, ' '),
  };
}

/**
 * 污染源环境监测领域标签打标 & 相关性判断
 */
export function classifyDomain(text = '', section = '') {
  const s = `${text} ${section}`;
  const tags = [];
  if (/连续监测|自动监测|在线监测|自动监控|CEMS|数据传输|HJ\s*212|HJ\s*75|HJ\s*76|HJ\s*35[3456]|HJ\s*1286|标记规则|视频监控|HJ\s*1480/.test(s)) {
    tags.push('在线/自动监测');
  }
  if (/自行监测|排污许可|排放口|HJ\s*819|HJ\s*1405|台账/.test(s)) {
    tags.push('自行监测/排污许可');
  }
  if (/废气|大气|烟气|颗粒物|VOC|挥发性有机物|非甲烷总烃|恶臭|锅炉|窑炉|焚烧|扬尘|SO2|NOX|氮氧化物|二氧化硫|固定污染源/.test(s)) {
    tags.push('废气/大气');
  }
  if (/水质|污水|废水|水污染物|地表水|COD|氨氮|总磷|总氮|溶解氧|流域|排水|水环境/.test(s)) {
    tags.push('废水/水质');
  }
  if (/土壤|地下水|沉积物|农田/.test(s)) {
    tags.push('土壤/地下水');
  }
  if (/固体废物|固废|危废|危险废物|垃圾|二噁英|污泥/.test(s)) {
    tags.push('固废/危废');
  }
  if (/噪声|声环境|振动|辐射|放射性/.test(s)) {
    tags.push('噪声/辐射');
  }
  if (/法律|法典|条例|规章|办法|监测条例/.test(s) || section === '法律法规') {
    tags.push('法律法规');
  }
  if (tags.length === 0) tags.push('综合/其他');

  const isPollutionCore = /污染源|污染物|排放|监测|自动监控|在线监控|自行监测|排污|污水|废水|废气|烟气|颗粒物|挥发性有机物|VOC|水质|噪声|生态环境监测|生态环境法典|修改单/.test(s);
  return { tags, isPollutionCore };
}

/**
 * 计算现行/即将实施/废止状态
 */
export function computeStandardStatus(implDate, explicitStatus = '', todayStr = '') {
  const today = todayStr || new Date().toISOString().slice(0, 10);
  if (explicitStatus) {
    if (/废止/.test(explicitStatus)) return '已废止';
    if (/即将实施/.test(explicitStatus)) return '即将实施';
    if (/征求意见/.test(explicitStatus)) return '征求意见中';
    if (/现行/.test(explicitStatus)) {
      if (implDate && implDate > today) return '即将实施';
      return '现行';
    }
  }
  if (implDate && implDate > today) return '即将实施';
  return '现行';
}

/**
 * 与上一版快照比对，生成本次刷新 Diff 变更集
 */
export function computeDiff(currentData, previousData) {
  if (!previousData) {
    return {
      isFirstRun: true,
      previousSyncTime: null,
      newNational: [],
      newConsultations: [],
      newLocal: [],
      statusChanges: [],
      newReplacements: [],
      summary: { totalNew: 0, statusChanged: 0, newlyAbolished: 0 },
    };
  }

  const prevNatMap = new Map((previousData.national || []).map(x => [x.id, x]));
  const prevConMap = new Map((previousData.consultations || []).map(x => [x.id, x]));
  const prevLocMap = new Map((previousData.localStandards || []).map(x => [x.id, x]));
  const prevRepSet = new Set((previousData.replacements || []).map(x => `${x.oldCode}=>${x.newCode}`));

  const newNational = (currentData.national || []).filter(x => !prevNatMap.has(x.id));
  const newConsultations = (currentData.consultations || []).filter(x => !prevConMap.has(x.id));
  const newLocal = (currentData.localStandards || []).filter(x => !prevLocMap.has(x.id));

  const statusChanges = [];
  for (const item of [...(currentData.national || []), ...(currentData.localStandards || [])]) {
    const old = prevNatMap.get(item.id) || prevLocMap.get(item.id);
    if (old && old.status !== item.status) {
      statusChanges.push({
        id: item.id,
        scope: item.province ? `地方(${item.province})` : '国家',
        code: item.code,
        title: item.title,
        oldStatus: old.status,
        newStatus: item.status,
        url: item.url,
      });
    }
  }

  const newReplacements = (currentData.replacements || []).filter(
    x => !prevRepSet.has(`${x.oldCode}=>${x.newCode}`)
  );

  const newlyAbolished =
    newReplacements.length +
    statusChanges.filter(x => x.newStatus === '已废止').length +
    newLocal.filter(x => x.status === '已废止').length;

  return {
    isFirstRun: false,
    previousSyncTime: previousData.meta?.generatedAt || null,
    newNational,
    newConsultations,
    newLocal,
    statusChanges,
    newReplacements,
    summary: {
      totalNew: newNational.length + newConsultations.length + newLocal.length,
      statusChanged: statusChanges.length,
      newlyAbolished,
    },
  };
}

/**
 * 将核心台账与最新全量抓取数据做自动预警匹配
 */
function extractYear(code) {
  const m = String(code || '').match(/(19|20)\d{2}/);
  return m ? Number(m[0]) : 0;
}

export function evaluateWatchlist(watchlistItems, { national, consultations, replacements }) {
  return (watchlistItems || []).map(w => {
    const normWatched = normalizeCode(w.code);
    const baseCode = extractBaseCode(w.code);
    const watchedYear = extractYear(w.code);
    const kws = (w.keywords || []).map(k => k.toLowerCase());
    const matches = [];

    const isMatch = (text, codes = []) => {
      const lower = String(text || '').toLowerCase();
      if (baseCode && codes.some(c => extractBaseCode(c) === baseCode)) return true;
      return kws.some(kw => kw.length >= 3 && lower.includes(kw));
    };

    // 1. 查是否被废止或替代（精准比对版本年份，避免把新版误报为已废止）
    for (const rep of replacements) {
      const oldNorm = normalizeCode(rep.oldCode);
      const oldBase = extractBaseCode(rep.oldCode);
      const oldYear = extractYear(rep.oldCode);
      const sameExact = normWatched && oldNorm === normWatched;
      const sameBaseAndNotNewer =
        baseCode && oldBase === baseCode && (!watchedYear || !oldYear || oldYear >= watchedYear);

      if (sameExact || sameBaseAndNotNewer) {
        const isPartial = /部分/.test(rep.replaceType || '');
        matches.push({
          level: isPartial ? 'info' : 'danger',
          badge: isPartial ? '行业部分替代' : '已被替代/废止',
          date: rep.effectiveDate || '',
          title: `${rep.oldCode} → ${rep.newCode}（${rep.replaceType}）`,
          url: rep.url,
        });
      }
    }

    // 2. 查是否有正在征求意见的修订稿
    for (const c of consultations) {
      if (isMatch(c.title, c.codes)) {
        matches.push({
          level: 'warning',
          badge: '修订征求意见',
          date: c.date,
          title: c.title,
          url: c.url,
        });
      }
    }

    // 3. 查最新国家发布/修改单/标准文本（仅匹配标题与标准号，避免公告套话误命中）
    for (const n of national) {
      if (isMatch(`${n.title} ${n.code}`, [n.code, ...(n.codes || [])])) {
        const isAmend = n.section === '标准修改与解释' || /修改单/.test(n.title);
        // 若是旧版的修改单，不误报给新版
        const amendCodes = n.codes || [];
        if (isAmend && watchedYear && amendCodes.length && amendCodes.every(c => extractYear(c) && extractYear(c) < watchedYear)) {
          continue;
        }
        const isUpcoming = n.status === '即将实施';
        matches.push({
          level: isAmend ? 'warning' : isUpcoming ? 'info' : 'ok',
          badge: isAmend ? '有修改单' : isUpcoming ? '即将实施' : n.section,
          date: n.implDate || n.publishDate || '',
          title: n.code ? `${n.code} ${n.title}` : n.title,
          url: n.url,
        });
      }
    }

    // 去重并按紧急度排序
    const priority = { danger: 0, warning: 1, info: 2, ok: 3 };
    const dedup = [];
    const seen = new Set();
    for (const m of matches.sort((a, b) => priority[a.level] - priority[b.level] || (b.date || '').localeCompare(a.date || ''))) {
      const key = `${m.badge}|${m.url}|${m.title}`;
      if (!seen.has(key)) {
        seen.add(key);
        dedup.push(m);
      }
    }

    let alertLevel = 'normal';
    let alertText = '暂无变更预警';
    if (dedup.some(m => m.level === 'danger')) {
      alertLevel = 'danger';
      alertText = '已废止/被替代';
    } else if (dedup.some(m => m.level === 'warning')) {
      alertLevel = 'warning';
      alertText = '有修订征求意见/修改单';
    } else if (dedup.some(m => m.level === 'info')) {
      alertLevel = 'info';
      alertText = '新版本即将实施';
    } else if (dedup.length > 0) {
      alertLevel = 'synced';
      alertText = '已匹配官方现行记录';
    }

    return {
      ...w,
      alertLevel,
      alertText,
      relatedEvents: dedup.slice(0, 5),
    };
  });
}
