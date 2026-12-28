// 五大核心专题 + 其他/通用 分类定义
export const FIVE_CATEGORIES = [
  {
    id: '大气环境',
    label: '大气环境',
    short: '大气环境',
    desc: '环境空气质量标准（GB 3095）、大气自动/手工监测规范、PM2.5/PM10/O₃/颗粒物解析、扬尘与遥感监测等',
  },
  {
    id: '水环境',
    label: '水环境',
    short: '水环境',
    desc: '地表水/饮用水水源地/地下水/海洋水环境质量标准（GB 3838）、水质分析方法与自动监测规范等',
  },
  {
    id: '污染源烟气',
    label: '污染源烟气',
    short: '污染源烟气',
    desc: '固定污染源废气/烟气排放标准、CEMS连续监测（HJ 75/76）、烟气颗粒物/SO₂/NOₓ/重金属及排污口规范等',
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
    desc: '固定污染源挥发性有机物（VOCs）/非甲烷总烃（NMHC）排放与连续/手工监测、LDAR、无组织排放控制与恶臭等',
  },
  {
    id: '其他',
    label: '其他 / 通用',
    short: '其他/通用',
    desc: '跨要素通用规范（自动监测数据传输/视频监控/点位/标记规则/自行监测总则）、生态环境法律法规，以及土壤、固废、噪声、移动源等其他标准',
  },
];

// 31 省/自治区/直辖市官方元数据（含地方标准前缀与省级生态环境厅局官网）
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
// 也匹配官方偶尔出现的不完整标准号（如 HJ 1230-202X 或 GB/T 16157）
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
    // 过滤过短误匹配（如单独的 GB 1）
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
 * 解析生态环境部「标准发布公告」详情页正文
 */
export function parseAnnouncementDetail(html, fallbackTitle = '', fallbackDate = '') {
  const fullText = htmlToText(html);
  let body = fullText;
  const startIdx = body.search(/为贯彻|现批准|现发布|根据《/);
  if (startIdx !== -1) body = body.slice(startIdx);
  const endIdx = body.search(/特此公告|生态环境部办公厅|字号：|相关阅读推荐/);
  if (endIdx !== -1) body = body.slice(0, endIdx + 10);

  const docNoMatch = fullText.match(/公告\s*20\d{2}\s*年\s*第\s*\d+\s*号/);
  const docNo = docNoMatch ? docNoMatch[0].replace(/\s+/g, ' ') : '';

  let implDate = '';
  const implMatch = body.match(/自\s*(20\d{2}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日)\s*起\s*实施/);
  if (implMatch) implDate = parseCnDate(implMatch[1]);

  const abolishSplitIdx = body.search(/自(?:标准|上述标准|以上标准)?实施之日起|同时废止|予以废止|不再执行/);
  const publishPart = abolishSplitIdx !== -1 ? body.slice(0, abolishSplitIdx) : body;
  const abolishPart = abolishSplitIdx !== -1 ? body.slice(abolishSplitIdx) : '';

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
 * 解析生态环境部「征求意见稿」详情页正文：
 * - 提取完整官方标题（避免列表页截断）
 * - 提取官方标注的标准号（含修订旧号或部分号，严禁杜撰，官方未标注时返回空并保留官方文号）
 * - 提取意见反馈截止日期
 * - 提取附件中的具体征求意见稿清单
 */
export function parseConsultationDetail(html, fallbackTitle = '') {
  const fullText = htmlToText(html);

  // 完整标题（兼容“名 称”与内容在同一行或换行的两种HTML结构）
  let fullTitle = fallbackTitle;
  const nameM = fullText.match(/名\s*称\s+([^\n]{6,260})/);
  if (nameM) {
    let cand = nameM[1].split(/索\s*引\s*号/)[0].replace(/\s+/g, ' ').trim();
    if (cand.length >= fallbackTitle.replace(/\.{2,}$/, '').length && !/^索\s*引\s*号/.test(cand)) {
      fullTitle = cand;
    }
  }

  // 官方文号（如 环办标征函〔2026〕34号 / 环办便函〔2026〕415号）
  const docNoM = fullText.match(/文\s*号\s+([^\n]{4,50})/);
  let docNo = docNoM ? docNoM[1].split(/主\s*题\s*词|生\s*成\s*日\s*期/)[0].trim() : '';
  if (/^主\s*题\s*词$|^-$|^无$/.test(docNo)) docNo = '';

  // 截取正文（含附件清单）
  let body = fullText;
  const startIdx = body.search(/为贯彻|根据|我部组织|现公开征求/);
  if (startIdx !== -1) body = body.slice(startIdx);
  const endIdx = body.search(/字号：|相关阅读推荐|此件社会公开/);
  if (endIdx !== -1) body = body.slice(0, endIdx + 10);

  // 意见反馈截止日期
  let deadline = '';
  const dlM = body.match(/(?:于|截止时间为|截止日期为)\s*(20\d{2}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日)/);
  if (dlM) deadline = parseCnDate(dlM[1]);

  // 提取官方正文及标题中实际出现的标准号（如 HJ 1230—2021、GB 3095—2012 等）
  const codes = extractOfficialCodesOrPartial(`${fullTitle} ${body}`);
  // 若无标准号但正文明确引用了某公告号（如 生态环境部公告2022年第21号）
  const noticeRefM = body.match(/生态环境部公告\s*20\d{2}\s*年\s*第\s*\d+\s*号/);
  const officialRef = noticeRefM ? noticeRefM[0].replace(/\s+/g, '') : '';

  // 提取附件里的具体征求意见稿标准名（过滤掉“编制说明”“征求意见单位名单”“反馈单”）
  const draftItems = [];
  const attachIdx = body.indexOf('附件');
  if (attachIdx !== -1) {
    const attachText = body.slice(attachIdx);
    for (const m of attachText.matchAll(/\d+\.\s*([^\n\d][^（(]*?(?:（[^）]*征求意见稿[^）]*）|\([^)]*征求意见稿[^)]*\)))/g)) {
      const item = m[1].replace(/\s+/g, ' ').trim();
      if (/编制说明|单位名单|反馈单/.test(item)) continue;
      if (item.length >= 6 && !draftItems.includes(item)) {
        draftItems.push(item);
      }
    }
  }

  // 严格按官方生成标准号展示文本：有则展示官方标准号，无则明确标注“官方暂未编号”并附官方文号
  let displayCode = '';
  if (codes.length > 0) {
    displayCode = codes.slice(0, 3).join('、') + (codes.length > 3 ? ` 等${codes.length}项` : '');
  } else if (officialRef) {
    displayCode = `修订 ${officialRef}`;
  } else if (docNo) {
    displayCode = `暂未编号（${docNo}）`;
  } else {
    displayCode = '官方暂未编号';
  }

  return {
    fullTitle,
    docNo,
    deadline,
    codes,
    officialRef,
    displayCode,
    draftItems,
    searchExtra: draftItems.join(' '),
  };
}

/**
 * 精准归入五大核心大类（可跨类，例如“环境空气和废气 VOCs”同时归属大气环境与污染源VOCs）
 * 五大类：大气环境 | 水环境 | 污染源烟气 | 污染源水质 | 污染源VOCs
 */
export function classifyFiveCategories(text = '', section = '') {
  const s = `${text} ${section}`;
  const cats = new Set();

  // 1. 污染源VOCs
  const isVocs =
    /挥发性有机物|\bVOCs?\b|非甲烷总烃|\bNMHC\b|泄漏检测与修复|\bLDAR\b|无组织排放|恶臭|苯系物|苯并|卤代烃|乙酸酯|醛酮|油气回收|油气排放|储油库|加油站大气|有机废气|涂装.*大气|印刷.*大气|制药.*大气|石化.*大气|石油炼制|石油化学|合成树脂|橡胶制品.*大气|气袋法|HJ\s*732|HJ\s*1286|HJ\s*1013|HJ\s*1230|GB\s*37822|HJ\s*38|HJ\s*604|HJ\s*734|HJ\s*1012/i.test(
      s
    );
  if (isVocs) cats.add('污染源VOCs');

  // 2. 大气环境（环境空气质量、环境空气监测、颗粒物/O3/酸雨/降尘/扬尘遥感等）
  const isAirEnv =
    section === '大气环境质量标准' ||
    /环境空气|大气环境质量|空气质量|GB\s*3095|PM10|PM2\.5|颗粒物来源解析|酸雨|降尘|扬尘源|大气.*遥感|环境空气和废气|HJ\s*193|HJ\s*194|HJ\s*653|HJ\s*654|HJ\s*655|HJ\s*817|HJ\s*818|HJ\s*1500|HJ\s*1501|HJ\s*1499|HJ\s*1351/i.test(
      s
    );
  if (isAirEnv) cats.add('大气环境');

  // 3. 污染源烟气（固定污染源废气、烟气、CEMS、锅炉/窑炉/火电/钢铁/水泥/玻璃/焚烧废气、排放口/自动监控通用等）
  const isMobileSource = /摩托车|汽车|轻型汽车|重型柴油车|船舶排气|非道路移动机械|机动车/.test(s);
  const isFlueGas =
    !isMobileSource &&
    (section === '固定源大气排放标准' ||
      /固定污染源(?:废气|排气|烟气)?|固定源废气|烟气|排气筒|排放连续(?:自动)?监测|CEMS|锅炉大气|工业炉窑|垃圾焚烧.*大气|火电.*大气|钢铁.*大气|水泥.*大气|玻璃.*大气|矿物棉.*大气|焦化.*大气|砖瓦.*大气|铸造.*大气|有色金属.*大气|大气污染物(?:综合)?排放|废气.*(?:颗粒物|二氧化硫|氮氧化物|SO2|NOX|汞|铅|铜|镍|镉|二噁英|氯化氢|氟化物|硫酸雾)|HJ\s*75|HJ\s*76|GB\/T\s*16157|HJ(?:\/T)?\s*397|HJ\s*836|HJ\s*1490|HJ\s*1405|HJ\s*212|HJ\s*1480|HJ\s*819|标记规则|便携式监测设备|固定污染源现场监测/i.test(
        s
      ));
  if (isFlueGas) cats.add('污染源烟气');

  // 4. 水环境（地表水、饮用水水源地、地下水、海洋/海水、流域水环境质量、通用水质测定方法）
  const isWaterEnv =
    section === '水环境质量标准' ||
    section === '水环境相关标准' ||
    /地表水|水环境质量|饮用水水源|地下水|海水|海洋.*(?:水|监测|倾倒)|近岸海域|湖库|水生毒性|水生态|流域水环境|GB\s*3838|HJ\s*91\.2|HJ\s*164|HJ\s*915|^水质\s|《水质\s|水质\s+[^\s]{1,40}的测定|水质.*监测/i.test(
      s
    );
  if (isWaterEnv) cats.add('水环境');

  // 5. 污染源水质（污水、废水、水污染源在线监测、行业水污染物排放标准、通用污水/废水监测方法）
  const isSourceWater =
    section === '水污染物排放标准' ||
    /水污染源|污水|废水|水污染物|医疗机构水污染物|纺织.*水污染物|染整.*水污染物|柠檬酸.*水污染物|屠宰.*水污染物|造纸.*水污染物|化工.*水污染物|电镀.*水污染物|农村生活污水|城镇污水处理|流域水污染物|HJ\s*91\.1|HJ\s*35[3456]|GB\s*8978|GB\s*18918|GB\s*4287|GB\s*47945|GB\s*47946|HJ\s*1405|HJ\s*212|HJ\s*1480|HJ\s*819|标记规则/i.test(
      s
    ) ||
    // 水质测定方法（COD、氨氮、总磷、总氮、溶解氧、电导率、重金属、有机物等）同样是污染源水质监测执行标准
    (/《?水质\s+[^\s]{1,40}的测定/.test(s) && !/海水|海洋/.test(s));
  if (isSourceWater) cats.add('污染源水质');

  // 6. 其他 / 通用（通用跨要素监控/排污许可/法律法规，或未命中上述五大类的土壤/固废/噪声/移动源等全部归入“其他”）
  const isGeneralUniversal =
    section === '法律法规' ||
    section === '排污许可标准' ||
    section === '环境噪声排放标准' ||
    /生态环境监测条例|生态环境法典|排污许可|自行监测技术指南\s*总则|数据传输技术要求|视频监控系统|排放口监测点位|标记规则|HJ\s*212|HJ\s*819|HJ\s*1405|HJ\s*1480|HJ(?:\/T)?\s*373|质量保证|质量控制|IPv6|便携式监测设备数据传输/.test(
      s
    );
  if (cats.size === 0 || isGeneralUniversal) {
    cats.add('其他');
  }

  return [...cats];
}

/**
 * 辅助细分标签（用于国家库/地方库二次检索）
 */
export function classifyDomain(text = '', section = '') {
  const s = `${text} ${section}`;
  const fiveCategories = classifyFiveCategories(text, section);
  const tags = [...fiveCategories];
  if (/连续监测|自动监测|在线监测|自动监控|CEMS|数据传输|HJ\s*212|HJ\s*75|HJ\s*76|HJ\s*35[3456]|HJ\s*1286|标记规则|视频监控|HJ\s*1480/.test(s)) {
    tags.push('在线/自动监测');
  }
  if (/自行监测|排污许可|排放口|HJ\s*819|HJ\s*1405/.test(s)) {
    tags.push('自行监测/排污许可');
  }
  if (/土壤|沉积物/.test(s)) tags.push('土壤/沉积物');
  if (/固体废物|固废|危废|危险废物|垃圾/.test(s)) tags.push('固废/危废');
  if (/噪声|声环境|振动|辐射|放射性/.test(s)) tags.push('噪声/辐射');
  if (/法律|法典|条例|规章|办法/.test(s) || section === '法律法规') tags.push('法律法规');
  if (tags.length === 0) tags.push('综合/其他');

  return {
    fiveCategories,
    tags: [...new Set(tags)],
    isPollutionCore: fiveCategories.length > 0 || /排污|污染源|生态环境监测|生态环境法典|修改单/.test(s),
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
        fiveCategories: item.fiveCategories || [],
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
      if (isMatch(`${c.title} ${c.searchExtra || ''}`, c.codes)) {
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
      if (isMatch(`${n.title} ${n.code} ${n.searchExtra || ''}`, [n.code, ...(n.codes || [])])) {
        const isAmend = n.section === '标准修改与解释' || /修改单/.test(n.title);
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
