// 五大核心专题 + 其他/通用 分类定义
export const FIVE_CATEGORIES = [
  {
    id: '大气环境',
    label: '大气环境',
    short: '大气环境',
    desc: '环境空气质量标准（GB 3095）、大气自动/手工监测规范、PM2.5/PM10/O₃/颗粒物解析、降尘与大气遥感等',
  },
  {
    id: '水环境',
    label: '水环境',
    short: '水环境',
    desc: '地表水/饮用水水源地/地下水/海洋水环境质量标准（GB 3838）、水质分析方法与水环境自动监测规范等',
  },
  {
    id: '污染源烟气',
    label: '污染源烟气',
    short: '污染源烟气',
    desc: '固定污染源废气/烟气排放标准、烟气CEMS连续监测（HJ 75/76）、烟气颗粒物/SO₂/NOₓ/重金属手工监测等',
  },
  {
    id: '污染源水质',
    label: '污染源水质',
    short: '污染源水质',
    desc: '工业与城镇污水/废水排放标准、水污染源在线监测（HJ 353~356）、污水手工监测（HJ 91.1）及水质测定方法等',
  },
  {
    id: '污染源VOCs',
    label: '污染源VOCs',
    short: '污染源VOCs',
    desc: '固定污染源挥发性有机物（VOCs）/非甲烷总烃（NMHC）排放与监测、LDAR、无组织排放控制与恶臭等',
  },
  {
    id: '其他',
    label: '其他 / 通用',
    short: '其他/通用',
    desc: '通用监控与管理规范（数据标记规则、HJ 212数据传输、视频监控、排污口点位、自行监测总则、质控与防篡改、法律法规）及土壤、固废、噪声、辐射、移动源等',
  },
];

export const PROVINCES = [
  { name: '北京市', short: '北京', dbPrefix: 'DB11', region: '华北', url: 'https://sthjj.beijing.gov.cn/' },
  { name: '天津市', short: '天津', dbPrefix: 'DB12', region: '华北', url: 'https://sthj.tj.gov.cn/' },
  { name: '河北省', short: '河北', dbPrefix: 'DB13', region: '华北', url: 'https://hbepb.hebei.gov.cn/' },
  { name: '山西省', short: '山西', dbPrefix: 'DB14', region: '华北', url: 'https://sthjt.shanxi.gov.cn/' },
  { name: '内蒙古自治区', short: '内蒙古', dbPrefix: 'DB15', region: '华北', url: 'https://sthjt.nmg.gov.cn/' },
  { name: '辽宁省', short: '辽宁', dbPrefix: 'DB21', region: '东北', url: 'https://sthj.ln.gov.cn/' },
  { name: '吉林省', short: '吉林', dbPrefix: 'DB22', region: '东北', url: 'https://sthjt.jl.gov.cn/' },
  { name: '黑龙江省', short: '黑龙江', dbPrefix: 'DB23', region: '东北', url: 'https://sthj.hlj.gov.cn/' },
  { name: '上海市', short: '上海', dbPrefix: 'DB31', region: '华东', url: 'https://sthj.sh.gov.cn/' },
  { name: '江苏省', short: '江苏', dbPrefix: 'DB32', region: '华东', url: 'https://sthjt.jiangsu.gov.cn/' },
  { name: '浙江省', short: '浙江', dbPrefix: 'DB33', region: '华东', url: 'https://sthjt.zj.gov.cn/' },
  { name: '安徽省', short: '安徽', dbPrefix: 'DB34', region: '华东', url: 'https://sthjt.ah.gov.cn/' },
  { name: '福建省', short: '福建', dbPrefix: 'DB35', region: '华东', url: 'https://sthjt.fujian.gov.cn/' },
  { name: '江西省', short: '江西', dbPrefix: 'DB36', region: '华东', url: 'https://sthjt.jiangxi.gov.cn/' },
  { name: '山东省', short: '山东', dbPrefix: 'DB37', region: '华东', url: 'https://sthj.shandong.gov.cn/' },
  { name: '河南省', short: '河南', dbPrefix: 'DB41', region: '华中', url: 'https://sthjt.henan.gov.cn/' },
  { name: '湖北省', short: '湖北', dbPrefix: 'DB42', region: '华中', url: 'https://sthjt.hubei.gov.cn/' },
  { name: '湖南省', short: '湖南', dbPrefix: 'DB43', region: '华中', url: 'https://sthjt.hunan.gov.cn/' },
  { name: '广东省', short: '广东', dbPrefix: 'DB44', region: '华南', url: 'https://gdee.gd.gov.cn/' },
  { name: '广西壮族自治区', short: '广西', dbPrefix: 'DB45', region: '华南', url: 'https://sthjt.gxzf.gov.cn/' },
  { name: '海南省', short: '海南', dbPrefix: 'DB46', region: '华南', url: 'https://hnsthb.hainan.gov.cn/' },
  { name: '重庆市', short: '重庆', dbPrefix: 'DB50', region: '西南', url: 'https://sthjj.cq.gov.cn/' },
  { name: '四川省', short: '四川', dbPrefix: 'DB51', region: '西南', url: 'https://sthjt.sc.gov.cn/' },
  { name: '贵州省', short: '贵州', dbPrefix: 'DB52', region: '西南', url: 'https://sthj.guizhou.gov.cn/' },
  { name: '云南省', short: '云南', dbPrefix: 'DB53', region: '西南', url: 'https://sthjt.yn.gov.cn/' },
  { name: '西藏自治区', short: '西藏', dbPrefix: 'DB54', region: '西南', url: 'https://ee.xizang.gov.cn/' },
  { name: '陕西省', short: '陕西', dbPrefix: 'DB61', region: '西北', url: 'https://sthjt.shaanxi.gov.cn/' },
  { name: '甘肃省', short: '甘肃', dbPrefix: 'DB62', region: '西北', url: 'https://sthj.gansu.gov.cn/' },
  { name: '青海省', short: '青海', dbPrefix: 'DB63', region: '西北', url: 'https://sthjt.qinghai.gov.cn/' },
  { name: '宁夏回族自治区', short: '宁夏', dbPrefix: 'DB64', region: '西北', url: 'https://sthjt.nx.gov.cn/' },
  { name: '新疆维吾尔自治区', short: '新疆', dbPrefix: 'DB65', region: '西北', url: 'https://sthjt.xinjiang.gov.cn/' },
];

export const PROVINCE_BY_PREFIX = Object.fromEntries(PROVINCES.map(p => [p.dbPrefix, p]));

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
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .replace(
      /^(HJ|GB|DB\d{2})(\/T)?\s*(\d)/i,
      (_, p1, p2, d) => `${p1.toUpperCase()}${(p2 || '').toUpperCase()} ${d}`
    );
}

export function extractBaseCode(code) {
  const norm = normalizeCode(code);
  const m = norm.match(/^((?:HJ|GB|DB\d{2})(?:\/T)?\s*[\d.]+)/i);
  return m ? m[1].replace(/\/T/i, '').replace(/\s+/g, '') : '';
}

function extractYear(code) {
  const m = String(code || '').match(/(19|20)\d{2}/);
  return m ? Number(m[0]) : 0;
}

const STD_CODE_RE = /(?:HJ|GB|DB\d{2})(?:\/T)?\s*\d+(?:\.\d+)?\s*[—–－\-]\s*(?:19|20)\d{2}/gi;
const PARTIAL_CODE_RE = /(?:HJ|GB|DB\d{2})(?:\/T)?\s*\d+(?:\.\d+)?(?:\s*[—–－\-]\s*(?:(?:19|20)\d{2}|20\d[xX]|xxxx|XXXX))?/gi;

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

export function extractOfficialCodesOrPartial(text) {
  if (!text) return [];
  const full = extractAllCodes(text);
  if (full.length) return full;
  const partial = text.match(PARTIAL_CODE_RE) || [];
  const seen = new Set();
  const res = [];
  for (const raw of partial) {
    const c = normalizeCode(raw);
    if (!/\d{2,}/.test(c)) continue;
    if (!seen.has(c)) {
      seen.add(c);
      res.push(c);
    }
  }
  return res;
}

/**
 * 解析生态环境部标准文本列表标题：提取标准名、标准号、替代/部分替代旧标准列表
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
  const mainCodes = extractOfficialCodesOrPartial(mainPart);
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
 * 清理征求意见稿或标准标题中的“关于公开征求……意见的通知/关于发布……的公告”外壳
 */
export function cleanDraftName(raw) {
  let s = String(raw || '').replace(/\s+/g, ' ').trim();
  // 去掉开头的 “附件：1.” / “附件1.” / “2.” / “1、”
  s = s.replace(/^附件\s*[:：]?\s*/i, '').trim();
  s = s.replace(/^\d+\s*[.、．]\s*/, '').trim();
  // 去掉 “关于公开征求...意见的通知/的函” 外壳
  s = s.replace(/^关于(?:公开)?征求(?:国家生态环境标准)?/, '');
  s = s.replace(/(?:等\d+项(?:国家)?(?:生态环境)?标准)?意见的(?:通知|函)$/, '').trim();
  // 去掉 “关于发布〈xxx〉的公告” 外壳，保留核心规范名称（如 污染物排放自动监测设备标记规则）
  const innerPub = s.match(/《?关于发布[〈《]([^〉》]+)[〉》]的公告(.*?)》?$/);
  if (innerPub) {
    s = `${innerPub[1].trim()}${innerPub[2].trim()}`;
  }
  if (s.startsWith('《') && s.endsWith('》')) {
    s = s.slice(1, -1).trim();
  }
  s = s.replace(/^《/, '').replace(/》$/, '').trim();
  s = s.replace(/SO\s+2/gi, 'SO2').replace(/NO\s+[Xx]/g, 'NOX').replace(/PM\s+10/gi, 'PM10').replace(/PM\s+2\.5/gi, 'PM2.5');
  return s;
}

/**
 * 解析标准自身标题中的官方废止声明（如“（已废止）”、“（自2023年1月1日起废止）”、“（2026年9月1日起废止）”）
 */
export function parseTitleAbolition(title = '', todayStr = '') {
  const today = todayStr || new Date().toISOString().slice(0, 10);
  const s = String(title || '');
  if (/[（(]\s*(?:已废止|已停止实施|废止)\s*[）)]/.test(s)) {
    return { isAbolished: true, abolishDate: '', abolishNote: '官方标题标注已废止' };
  }
  const m = s.match(/[（(]\s*自?\s*(20\d{2})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日\s*起\s*(?:废止|停止实施)\s*[）)]/);
  if (m) {
    const dt = `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    if (dt <= today) {
      return { isAbolished: true, abolishDate: dt, abolishNote: `${dt}起已废止` };
    }
    return { isAbolished: false, abolishDate: dt, abolishNote: `将于 ${dt} 起废止` };
  }
  return { isAbolished: false, abolishDate: '', abolishNote: '' };
}

/**
 * 标准性质精准打标（监测与运维规范 / 污染物排放标准 / 环境质量标准 / 管理规范与法规）
 */
export function classifyStandardNature(title = '', section = '') {
  const s = `${title} ${section}`;
  if (section === '大气环境质量标准' || section === '水环境质量标准' || /环境质量标准|空气质量标准|声环境质量标准/.test(title)) {
    return '环境质量标准';
  }
  if (
    section === '固定源大气排放标准' ||
    section === '水污染物排放标准' ||
    section === '环境噪声排放标准' ||
    /污染物排放标准|污染物排放限值|排放控制标准|无组织排放控制标准|排放限值及测量方法/.test(title)
  ) {
    return '污染物排放标准';
  }
  if (
    section === '环境监测方法与规范' ||
    /的测定|采样方法|采样技术|监测技术规范|监测系统|连续监测|自动监测|在线监测|自行监测|监测方法|监测导则|监测指南|监测点位|数据传输技术要求|视频监控系统|标记规则|防范篡改|质量保证|质量控制|遥感识别|遥感监测|来源解析|检测方法|测定方法|分析方法/.test(
      s
    )
  ) {
    return '监测与运维规范';
  }
  return '管理规范与法规';
}

/**
 * 解析生态环境部「标准发布公告」或「标准修改单公告」详情页正文，拆解出逐条独立标准！
 */
export function parseAnnouncementDetail(html, fallbackTitle = '', fallbackDate = '', isAmendmentSource = false) {
  const fullText = htmlToText(html);
  let body = fullText;
  const startIdx = body.search(/为贯彻|现批准|现发布|根据《/);
  if (startIdx !== -1) body = body.slice(startIdx);
  const endIdx = body.search(/特此公告|生态环境部办公厅|字号：|相关阅读推荐/);
  if (endIdx !== -1) body = body.slice(0, endIdx + 10);

  const isAmendment = isAmendmentSource || /修改单/.test(fallbackTitle) || /批准.*?修改单/.test(body);

  const docNoMatch = fullText.match(/公告\s*20\d{2}\s*年\s*第\s*\d+\s*号/);
  const docNo = docNoMatch ? docNoMatch[0].replace(/\s+/g, ' ') : '';

  let implDate = '';
  const implMatch = body.match(/自\s*(20\d{2}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日)\s*起\s*(?:全面)?实施/);
  if (implMatch) implDate = parseCnDate(implMatch[1]);

  const abolishSplitIdx = body.search(/自(?:标准|上述标准|以上标准)?实施之日起|同时废止|予以废止|不再执行|原国家环境保护标准|原标准/);
  const publishPart = abolishSplitIdx !== -1 ? body.slice(0, abolishSplitIdx) : body;
  const abolishPart = abolishSplitIdx !== -1 ? body.slice(abolishSplitIdx) : '';

  const publishedStandards = [];
  const pubSeen = new Set();
  const pairRe = /《([^》]{2,120})》\s*[（(]\s*((?:HJ|GB)(?:\/T)?\s*\d+(?:\.\d+)?\s*[—–－\-]\s*(?:19|20)\d{2})\s*[）)]/gi;
  for (const m of publishPart.matchAll(pairRe)) {
    let name = m[1].replace(/\s+/g, ' ').replace(/SO\s+2/gi, 'SO2').replace(/NO\s+[Xx]/g, 'NOX').replace(/PM\s+10/gi, 'PM10').replace(/PM\s+2\.5/gi, 'PM2.5').trim();
    const code = normalizeCode(m[2]);
    if (isAmendment && !/修改单/.test(name)) {
      name = `${name}（修改单）`;
    }
    if (!pubSeen.has(code)) {
      pubSeen.add(code);
      publishedStandards.push({ code, name, isAmendment });
    }
  }

  const abolishedStandards = [];
  const abSeen = new Set();
  if (abolishPart) {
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
    if (abolishedStandards.length === 0) {
      for (const c of extractAllCodes(abScope)) {
        if (!pubSeen.has(c) && !abSeen.has(c)) {
          abSeen.add(c);
          abolishedStandards.push({ code: c, name: '', isPartial: /部分废止|部分代替/.test(abScope) });
        }
      }
    }
  }

  const replacementPairs = abolishedStandards.map(oldStd => {
    const oldBase = extractBaseCode(oldStd.code);
    let matchedNew = publishedStandards.find(ns => extractBaseCode(ns.code) === oldBase);
    if (!matchedNew && publishedStandards.length === 1) {
      matchedNew = publishedStandards[0];
    }
    // 若编号改了（如 HJ/T 63.1 -> HJ 1490.1），按核心污染物/方法关键词匹配，避免张冠李戴
    if (!matchedNew && oldStd.name && publishedStandards.length > 1) {
      const oldClean = oldStd.name.replace(/的测定|固定污染源|废气|水质|环境空气|大气固定污染源|测定|标准|方法/g, '');
      let bestScore = 0;
      for (const ns of publishedStandards) {
        let score = 0;
        for (const token of ['铜', '镍', '镉', '铅', '汞', '砷', '铬', '恶臭', '二噁英', '挥发性有机物', '非甲烷总烃', '溶解氧', '电导率', '纺织', '缫丝', '毛纺', '麻纺', '石油', '摩托车', '船舶', '噪声']) {
          if (oldStd.name.includes(token) && ns.name.includes(token)) score += 2;
        }
        if (oldClean.length >= 2 && ns.name.includes(oldClean.slice(0, 4))) score += 1;
        if (score > bestScore) {
          bestScore = score;
          matchedNew = ns;
        }
      }
      if (bestScore === 0) matchedNew = null;
    }
    return {
      oldCode: oldStd.code,
      oldName: oldStd.name || matchedNew?.name || fallbackTitle,
      newCode: matchedNew ? matchedNew.code : '见原发布公告',
      newName: matchedNew ? matchedNew.name : '',
      exactMatched: Boolean(matchedNew),
      replaceType: oldStd.isPartial ? '部分废止/代替' : '废止/被代替',
      effectiveDate: implDate || fallbackDate,
    };
  });

  return {
    docNo,
    implDate,
    isAmendment,
    publishedStandards,
    abolishedStandards,
    replacementPairs,
  };
}

/**
 * 解析生态环境部「征求意见稿」通知详情页，拆解出逐条独立的征求意见标准/规范！
 * 严格遵循：列出具体征求意见稿（而不是公告通知），标准号以官方为准（无编号则标“官方暂未编号”）
 */
export function parseConsultationDetail(html, fallbackTitle = '') {
  const fullText = htmlToText(html);

  // 完整通知标题
  let noticeTitle = fallbackTitle;
  const nameM = fullText.match(/名\s*称\s+([^\n]{6,260})/);
  if (nameM) {
    const cand = nameM[1].split(/索\s*引\s*号/)[0].replace(/\s+/g, ' ').trim();
    if (cand.length >= fallbackTitle.replace(/\.{2,}$/, '').length && !/^索\s*引\s*号/.test(cand)) {
      noticeTitle = cand;
    }
  }

  // 官方文号
  const docNoM = fullText.match(/文\s*号\s+([^\n]{4,50})/);
  let docNo = docNoM ? docNoM[1].split(/主\s*题\s*词|生\s*成\s*日\s*期/)[0].trim() : '';
  if (/^主\s*题\s*词$|^-$|^无$/.test(docNo)) docNo = '';

  let body = fullText;
  const startIdx = body.search(/为贯彻|根据|我部组织|现公开征求/);
  if (startIdx !== -1) body = body.slice(startIdx);
  const endIdx = body.search(/字号：|相关阅读推荐|此件社会公开/);
  if (endIdx !== -1) body = body.slice(0, endIdx + 10);

  // 截止日期
  let deadline = '';
  const dlM = body.match(/(?:于|截止时间为|截止日期为)\s*(20\d{2}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日)/);
  if (dlM) deadline = parseCnDate(dlM[1]);

  // 正文引用的旧公告号（如 生态环境部公告2022年第21号）
  const noticeRefM = body.match(/生态环境部公告\s*20\d{2}\s*年\s*第\s*\d+\s*号/);
  const officialRef = noticeRefM ? noticeRefM[0].replace(/\s+/g, '') : '';

  // 逐行解析附件中的独立征求意见稿（彻底剔除“编制说明”“单位名单”“反馈单”等非标准附件）
  const unpackedDrafts = [];
  const seenNames = new Set();

  const pushDraft = (rawName, fallbackCodes = []) => {
    let cleaned = cleanDraftName(rawName);
    if (!cleaned || cleaned.length < 4) return;
    if (/编制说明|单位名单|反馈单|起草说明|修改说明|解读|答记者问/.test(cleaned)) return;

    // 提取条目内自身携带的官方标准号（例如 HJ 1230-2021）
    const itemCodes = extractOfficialCodesOrPartial(cleaned);
    const codes = itemCodes.length ? itemCodes : fallbackCodes;

    // 去掉标题里已经提取到标准号列的冗余括号标准号（含“修订HJ808-2016”）以及残留书名号
    let pureTitle = cleaned;
    if (itemCodes.length) {
      pureTitle = pureTitle
        .replace(/[（(]\s*(?:修订|代替)?\s*(?:HJ|GB|DB\d{2})(?:\/T)?\s*\d+(?:\.\d+)?\s*[—–－\-]\s*(?:19|20)\d{2}\s*[）)]/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
    }
    pureTitle = pureTitle.replace(/[《》]/g, '').replace(/\s+/g, ' ').trim();
    if (!/征求意见稿/.test(pureTitle)) {
      pureTitle = `${pureTitle}（征求意见稿）`;
    }

    const dedupKey = pureTitle.replace(/[（(].*?[）)]/g, '').replace(/\s+/g, '');
    if (seenNames.has(dedupKey)) return;
    seenNames.add(dedupKey);

    let code = '官方暂未编号';
    if (codes.length > 0) {
      code = codes[0];
    } else if (officialRef && unpackedDrafts.length === 0) {
      code = officialRef;
    }

    unpackedDrafts.push({
      code,
      codes,
      title: pureTitle,
    });
  };

  // 先从 HTML 附件区（<a> 链接或编号行）精准拆解
  const attachIdx = body.indexOf('附件');
  if (attachIdx !== -1) {
    const attachText = body.slice(attachIdx);
    const lines = attachText.split('\n').map(l => l.trim()).filter(Boolean);
    for (const line of lines) {
      if (/^附件[:：]?$/.test(line)) continue;
      if (/生态环境部|办公厅|此件社会公开|联系人|电话|邮箱|地址/.test(line)) break;
      if (/编制说明|单位名单|反馈单|起草说明|修改说明|意见表/.test(line)) continue;
      // 拆开同一行里可能连在一起的 “1. xxx 2. xxx”
      const subParts = line.split(/(?=(?:^|\s)\d{1,2}\.\s*)/).map(p => p.trim()).filter(Boolean);
      for (const part of subParts) {
        if (/编制说明|单位名单|反馈单|起草说明|修改说明|意见表/.test(part)) continue;
        if (/征求意见稿|修改单|标准|规范|指南|导则|规则|条例|办法|目录|分类|意见/.test(part) && part.length >= 6) {
          pushDraft(part);
        }
      }
    }
  }

  // 若附件区未拆出任何条目（例如单标准通知无附件列表），从通知标题里直接提取具体标准名称
  if (unpackedDrafts.length === 0) {
    const titleCodes = extractOfficialCodesOrPartial(`${noticeTitle} ${body}`);
    const bookMatches = [...noticeTitle.matchAll(/《([^》]{3,140})》/g)].map(m => m[1]);
    if (bookMatches.length > 0) {
      for (const bm of bookMatches) {
        const suffix = /修改单/.test(noticeTitle) && !/修改单/.test(bm) ? '（修改单·征求意见稿）' : '';
        pushDraft(`${bm}${suffix}`, bookMatches.length === 1 ? titleCodes : []);
      }
    } else {
      pushDraft(noticeTitle, titleCodes);
    }
  }

  return {
    noticeTitle,
    docNo,
    deadline,
    officialRef,
    unpackedDrafts,
  };
}

/**
 * 精准归入五大专业大类 +「其他 / 通用」：
 * 严格遵循：
 * 1) 数据标记规则、数据传输(HJ 212)、视频监控(HJ 1480)、排放口点位(HJ 1405)、自行监测总则(HJ 819)、
 *    防篡改/便携式传输/监测质控总则/弄虚作假判定/排污许可通用/生态环境法规 —— 统一只归入【其他 / 通用】！
 * 2) 五大专业大类只收录真正对应该要素/该污染源的具体标准规范！
 */
export function classifyFiveCategories(text = '', section = '') {
  const s = `${text} ${section}`;

  // 0. 优先识别“跨要素通用监控/管理规范与法律法规” -> 明确只归入「其他」（通用）！
  const isPureUniversal =
    section === '法律法规' ||
    /标记规则|生态环境监测条例|生态环境法典|排污许可管理条例|排污单位自行监测技术指南\s*总则|数据传输技术要求|视频监控系统|排放口监测点位|防范篡改伪造|弄虚作假情节严重|质量保证与质量控制技术规范|环境监测质量管理技术导则|环境管理台账及排污许可证执行报告|HJ\s*212\b|HJ\s*819\b|HJ\s*944\b|HJ\s*1405\b|HJ\s*1480\b|HJ(?:\/T)?\s*373\b|HJ\s*630\b|IPv6|碳排放|温室气体|生物安全|生态保护|美丽河湖|生态质量/i.test(
      s
    );
  if (isPureUniversal) {
    return ['其他'];
  }

  // 土壤/固废/危废/噪声/辐射/移动源（机动车船舶）不属于五大类（除非同时涉及固定源烟气/VOCs/污水）
  const isNonFiveDomain =
    section === '环境噪声排放标准' ||
    /^(?:土壤|固体废物|危险废物|建筑垃圾|生活垃圾|医疗废物|辐射|放射性|电磁辐射|摩托车|汽车|轻型汽车|重型柴油车|船舶|非道路移动机械|城市轨道交通噪声|建筑施工噪声|工业企业厂界环境噪声)/.test(
      String(text || '').trim()
    );
  if (isNonFiveDomain && !/垃圾焚烧.*大气|生活污水|水污染物|固定污染源废气/.test(s)) {
    return ['其他'];
  }

  const cats = new Set();
  const titleTrim = String(text || '').trim();

  // 判断是否为纯粹的「环境空气 / 大气遥感」标准（不含“废气 / 固定污染源 / 排放标准 / 无组织排放 / 工业企业 / 油气 / 储罐”）
  const isPureAmbientAir =
    section === '大气环境质量标准' ||
    ((/^《?环境空气(?!和废气)/.test(titleTrim) || /卫星遥感|遥感识别|空气质量|大气环境质量|环境空气(?:挥发性有机物|恶臭|颗粒物|气态污染物|自动监测)/.test(titleTrim)) &&
      !/固定污染源|固定源|废气|排放标准|排放控制|无组织排放|工业企业|泄漏检测|油气|储油库|加油站/.test(titleTrim));

  // 1. 污染源VOCs（必须是明确针对污染源/废气/排放/工业企业/无组织/油气/LDAR的VOCs标准，严格排除纯环境空气与大气卫星遥感！）
  const hasVocsTopic =
    /挥发性有机物|\bVOCs?\b|非甲烷总烃|\bNMHC\b|泄漏检测与修复|\bLDAR\b|无组织排放|恶臭|苯系物|卤代烃|乙酸酯|醛酮|油气回收|油气排放|储油库|加油站大气|有机废气|涂装.*大气|印刷.*大气|制药.*大气|橡胶制品.*大气|气袋法|HJ\s*732\b|HJ\s*1286\b|HJ\s*1013\b|HJ\s*1230\b|GB\s*37822\b|HJ\s*38\b|HJ\s*604\b|HJ\s*734\b|HJ\s*1012\b/i.test(
      s
    ) ||
    (!/水污染物/.test(s) && /石油炼制|石油化学|合成树脂/.test(s));
  const isVocs = !isPureAmbientAir && hasVocsTopic;
  if (isVocs) cats.add('污染源VOCs');

  // 2. 大气环境（环境空气质量、环境空气监测方法/自动监测、PM2.5/PM10/O3/酸雨/降尘/大气遥感）
  const isAirEnv =
    isPureAmbientAir ||
    /环境空气|大气环境质量|空气质量|GB\s*3095\b|PM10|PM2\.5|颗粒物来源解析|酸雨|降尘|扬尘源|大气.*遥感|环境空气和废气|HJ\s*193\b|HJ\s*194\b|HJ\s*653\b|HJ\s*654\b|HJ\s*655\b|HJ\s*817\b|HJ\s*818\b|HJ\s*1500\b|HJ\s*1501\b|HJ\s*1499\b|HJ\s*1351\b/i.test(
      s
    );
  if (isAirEnv) cats.add('大气环境');

  // 3. 污染源烟气（固定污染源废气/烟气排放标准、烟气CEMS、锅炉/窑炉/火电/钢铁/水泥/焚烧/玻璃等大气排放与监测）
  const isMobileSource = /摩托车|汽车|轻型汽车|重型柴油车|船舶排气|非道路移动机械|机动车/.test(s);
  const isFlueGas =
    !isMobileSource &&
    (section === '固定源大气排放标准' ||
      /固定污染源(?:废气|排气|烟气)?|固定源废气|烟气|排气筒|排放连续(?:自动)?监测|CEMS|锅炉大气|工业炉窑|垃圾焚烧.*大气|火电.*大气|钢铁.*大气|水泥.*大气|玻璃.*大气|矿物棉.*大气|焦化.*大气|砖瓦.*大气|铸造.*大气|有色金属.*大气|大气污染物(?:综合)?排放|废气.*(?:颗粒物|二氧化硫|氮氧化物|SO2|NOX|汞|铅|铜|镍|镉|二噁英|氯化氢|氟化物|硫酸雾|氨排放)|HJ\s*75\b|HJ\s*76\b|GB\/T\s*16157\b|HJ(?:\/T)?\s*397\b|HJ\s*836\b|HJ\s*1490(?:\.\d)?\b/i.test(
        s
      ));
  // 若纯属 VOCs 专属监测（如 固定污染源废气 非甲烷总烃/VOCs气袋法），优先归污染源VOCs，不重复塞污染源烟气
  const isPureVocsFixed = isVocs && !/颗粒物|二氧化硫|氮氧化物|SO2|NOX|锅炉|炉窑|火电|钢铁|水泥|焚烧|石油炼制|石油化学|合成树脂/.test(s);
  if (isFlueGas && !isPureVocsFixed) cats.add('污染源烟气');

  // 4. 水环境（地表水/饮用水水源地/地下水/海洋水环境质量、水环境监测、通用水质测定方法）
  const isWaterEnv =
    section === '水环境质量标准' ||
    section === '水环境相关标准' ||
    /地表水|水环境质量|饮用水水源|地下水|海水|海洋.*(?:水|监测|倾倒)|近岸海域|湖库|水生毒性|水生态|流域水环境|水环境执法|GB\s*3838(?:\.\d)?\b|HJ\s*91\.2\b|HJ\s*164\b|HJ\s*915(?:\.\d)?\b|^水质\s|《水质\s|水质\s+[^\s]{1,40}的测定|水质自动(?:在线)?监测/i.test(
      s
    );
  if (isWaterEnv) cats.add('水环境');

  // 5. 污染源水质（工业/城镇污水废水排放标准、水污染源在线监测、污水手工监测、非海水水质测定方法）
  const isSourceWater =
    section === '水污染物排放标准' ||
    /水污染源|污水|废水|水污染物|水质自动在线监测仪|医疗机构水污染物|纺织.*水污染物|染整.*水污染物|柠檬酸.*水污染物|淀粉.*水污染物|酵母.*水污染物|屠宰.*水污染物|造纸.*水污染物|化工.*水污染物|电镀.*水污染物|农村生活污水|城镇污水处理|流域水污染物|HJ\s*91\.1\b|HJ\s*35[3456]\b|GB\s*8978\b|GB\s*18918\b|GB\s*4287\b|GB\s*47945\b|GB\s*47946\b/i.test(
      s
    ) ||
    (/《?水质\s+[^\s]{1,40}的测定/.test(s) && !/海水|海洋/.test(s));
  if (isSourceWater) cats.add('污染源水质');

  if (cats.size === 0) cats.add('其他');
  return [...cats];
}

export function classifyDomain(text = '', section = '') {
  const fiveCategories = classifyFiveCategories(text, section);
  const stdNature = classifyStandardNature(text, section);
  return {
    fiveCategories,
    stdNature,
    tags: [...fiveCategories],
    isPollutionCore: fiveCategories.some(c => c !== '其他'),
  };
}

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

function normTitleForPublishCheck(title) {
  return String(title || '')
    .replace(/（[^）]*征求意见稿[^）]*）|\([^)]*征求意见稿[^)]*\)/g, '')
    .replace(/（(?:试行|修订草案|二次|修订)）/g, '')
    .replace(/[《》〈〉\s\-—–－·、，,：:（）()\/]/g, '')
    .toLowerCase();
}

/**
 * 自动剔除「已经正式发布新标准/正式修改单」的历史征求意见稿，
 * 并对尚未正式发布但意见反馈已截止的草案标注“意见已截止·待发布”
 */
export function filterActiveConsultations(consultations, national, todayStr = '') {
  const today = todayStr || new Date().toISOString().slice(0, 10);

  // 建立正式已发布标准索引（按规范化名称 + 按修改单标准号）
  const publishedByName = new Map();
  const publishedAmendByCode = new Map();
  for (const n of national || []) {
    const dt = n.publishDate || n.implDate || '';
    const nk = normTitleForPublishCheck(n.title);
    if (nk.length >= 6) {
      const prev = publishedByName.get(nk);
      if (!prev || dt > prev.dt) publishedByName.set(nk, { item: n, dt });
    }
    if (n.isAmendment || /修改单/.test(n.title)) {
      for (const c of [n.code, ...(n.codes || [])]) {
        const nc = normalizeCode(c);
        if (!nc) continue;
        const prev = publishedAmendByCode.get(nc);
        if (!prev || dt > prev.dt) publishedAmendByCode.set(nc, { item: n, dt });
      }
    }
  }

  const retired = [];
  const active = [];

  for (const c of consultations || []) {
    const ck = normTitleForPublishCheck(c.title);
    const isAmendDraft = /修改单/.test(c.title);
    let publishedHit = null;

    // 1. 按规范化名称精准匹配（正式发布/实施日期不早于征求意见日期）
    const byName = publishedByName.get(ck);
    if (byName && (!byName.dt || !c.date || byName.dt >= c.date)) {
      publishedHit = byName.item;
    }

    // 2. 若是“修改单（征求意见稿）”，检查同标准号的正式修改单是否在征求意见之后发布
    if (!publishedHit && isAmendDraft && c.codes?.length) {
      for (const code of c.codes) {
        const hit = publishedAmendByCode.get(normalizeCode(code));
        if (hit && (!hit.dt || !c.date || hit.dt >= c.date)) {
          publishedHit = hit.item;
          break;
        }
      }
    }

    if (publishedHit) {
      retired.push({ draft: c, published: publishedHit });
      continue;
    }

    const status = c.deadline && c.deadline < today ? '意见已截止·待发布' : '征求意见中';
    active.push({ ...c, status });
  }

  return { active, retired };
}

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
        code: item.code || '官方暂未编号',
        title: item.title,
        oldStatus: old.status,
        newStatus: item.status,
        fiveCategories: item.fiveCategories || ['其他'],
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
    previousSyncTime: previousData.meta?.generatedAtLocal || previousData.meta?.generatedAt || null,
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
          badge: isPartial ? '部分替代' : '已被替代/废止',
          date: rep.effectiveDate || '',
          title: `${rep.oldCode} → ${rep.newCode}（${rep.replaceType}）`,
          url: rep.url,
        });
      }
    }

    for (const c of consultations) {
      if (isMatch(`${c.title} ${c.code || ''}`, c.codes)) {
        matches.push({
          level: 'warning',
          badge: '修订征求意见',
          date: c.date,
          title: c.title,
          url: c.url,
        });
      }
    }

    for (const n of national) {
      if (isMatch(`${n.title} ${n.code}`, [n.code, ...(n.codes || [])])) {
        const isAmend = n.isAmendment || n.section === '标准修改单' || /修改单/.test(n.title);
        const amendCodes = n.codes || [];
        if (
          isAmend &&
          watchedYear &&
          amendCodes.length &&
          amendCodes.every(c => extractYear(c) && extractYear(c) < watchedYear)
        ) {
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
      alertText = '新版本即将实施/部分替代';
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
