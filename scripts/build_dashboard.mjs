/**
 * 生成完全独立、离线可浏览、PC与移动端自适应的单文件静态 HTML 看板
 * 架构：五大核心专题（大气环境 / 水环境 / 污染源烟气 / 污染源水质 / 污染源VOCs）+ 其他/通用
 * 每大类均包含：现行标准、征求意见稿、动态变更与废止代替（全部展示标准号，以官方为准）
 * 同时保留：国家标准与法规库（按名称或标准号检索）、全国31省地方标准专区、核心台账预警、数据源日志
 */
export function buildDashboardHtml(payload) {
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="大气环境、水环境、污染源烟气、污染源水质、污染源VOCs及通用标准规范动态监控看板（含全国31省地方标准）" />
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%230f766e'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-size='34' fill='white'>🌿</text></svg>" />
<title>环境监测与污染源标准规范监控看板（五大类+通用）</title>
<style>
  :root {
    --bg: #f3f6f5;
    --surface: #ffffff;
    --surface-soft: #f8faf9;
    --border: #dde5e2;
    --border-strong: #c2d0cb;
    --text: #152420;
    --text-muted: #516660;
    --text-light: #7c908a;
    --primary: #0f766e;
    --primary-hover: #0d5e58;
    --primary-soft: #e6f4f1;
    --accent: #0284c7;
    --accent-soft: #e0f2fe;
    --warning: #b45309;
    --warning-bg: #fef3c7;
    --danger: #b91c1c;
    --danger-bg: #fee2e2;
    --success: #15803d;
    --success-bg: #dcfce7;
    --radius: 10px;
    --shadow: 0 1px 3px rgba(15, 41, 34, 0.06), 0 1px 2px rgba(15, 41, 34, 0.04);
    --mono: Consolas, "Cascadia Mono", "Courier New", monospace;
    --sans: "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, -apple-system, sans-serif;
  }

  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    background: var(--bg); color: var(--text);
    font-family: var(--sans); font-size: 14px; line-height: 1.5;
  }
  a { color: var(--primary); text-decoration: none; }
  a:hover { text-decoration: underline; }

  /* 顶部栏 */
  .topbar {
    background: linear-gradient(135deg, #0b2924 0%, #11443c 55%, #145b51 100%);
    color: #fff; padding: 16px 24px;
    box-shadow: 0 2px 10px rgba(11, 41, 36, 0.18);
  }
  .topbar-inner {
    max-width: 1480px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between;
    gap: 14px; flex-wrap: wrap;
  }
  .brand h1 {
    margin: 0; font-size: 19px; font-weight: 700;
    display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  }
  .brand-badge {
    font-size: 11px; font-weight: 600;
    background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.28);
    padding: 2px 8px; border-radius: 999px; color: #d1fae5;
  }
  .brand-sub {
    margin-top: 4px; font-size: 12.5px; color: rgba(255,255,255,0.8);
    display: flex; gap: 14px; flex-wrap: wrap;
  }
  .top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .btn-top {
    background: rgba(255,255,255,0.13); color: #fff;
    border: 1px solid rgba(255,255,255,0.25); padding: 6px 12px;
    border-radius: 7px; font-size: 12.5px; cursor: pointer; font-family: inherit;
  }
  .btn-top:hover { background: rgba(255,255,255,0.23); }
  .countdown-pill {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(16, 185, 129, 0.2);
    border: 1px solid rgba(110, 231, 183, 0.48);
    color: #ecfdf5;
    padding: 6px 13px; border-radius: 8px;
    font-size: 12.5px; white-space: nowrap;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
  }
  .countdown-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #34d399;
    box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.28);
    animation: pulseDot 2s infinite;
    flex-shrink: 0;
  }
  @keyframes pulseDot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.55; transform: scale(0.85); }
  }
  .countdown-time {
    font-family: var(--mono); font-size: 14px; font-weight: 700;
    color: #fef08a; letter-spacing: 0.4px;
    font-variant-numeric: tabular-nums;
  }

  /* 主容器 */
  .container { max-width: 1480px; margin: 0 auto; padding: 16px 24px 48px; }

  /* 主导航 Tabs */
  .tabs-bar {
    display: flex; gap: 6px; border-bottom: 2px solid var(--border);
    margin-bottom: 16px; overflow-x: auto;
  }
  .tab-btn {
    border: none; background: transparent; padding: 10px 16px;
    font-size: 14px; font-weight: 600; color: var(--text-muted);
    cursor: pointer; border-bottom: 3px solid transparent; margin-bottom: -2px;
    white-space: nowrap; font-family: inherit;
    display: flex; align-items: center; gap: 6px;
  }
  .tab-btn:hover { color: var(--primary); }
  .tab-btn.active {
    color: var(--primary); border-bottom-color: var(--primary);
    background: rgba(15, 118, 110, 0.05); border-radius: 6px 6px 0 0;
  }
  .tab-count {
    font-size: 11.5px; font-weight: 600; background: #e7eeec; color: var(--text-muted);
    padding: 1px 7px; border-radius: 999px;
  }
  .tab-btn.active .tab-count { background: var(--primary-soft); color: var(--primary); }
  .tab-panel { display: none; }
  .tab-panel.active { display: block; }

  /* 六大分类切换卡片 */
  .cat-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 16px;
  }
  @media (max-width: 1200px) { .cat-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 640px) { .cat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

  .cat-card {
    background: var(--surface);
    border: 2px solid var(--border);
    border-radius: var(--radius);
    padding: 13px 14px;
    cursor: pointer;
    box-shadow: var(--shadow);
    transition: all 0.14s ease;
    text-align: left;
    font-family: inherit;
    position: relative;
  }
  .cat-card:hover {
    border-color: var(--cat-color, var(--primary));
    transform: translateY(-2px);
  }
  .cat-card.active {
    border-color: var(--cat-color, var(--primary));
    background: var(--cat-soft, var(--primary-soft));
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.12);
  }
  .cat-name {
    font-size: 15px; font-weight: 700; color: var(--text);
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
    margin-bottom: 8px;
  }
  .cat-dot {
    width: 9px; height: 9px; border-radius: 50%;
    background: var(--cat-color, var(--primary)); flex-shrink: 0;
  }
  .cat-metrics {
    display: flex; flex-direction: column; gap: 3px;
    font-size: 12px; color: var(--text-muted);
  }
  .cat-metrics .row { display: flex; justify-content: space-between; }
  .cat-metrics b { font-family: var(--mono); color: var(--text); }
  .cat-metrics .num-warn { color: var(--warning); }
  .cat-metrics .num-danger { color: var(--danger); }

  /* 分类内三子栏切换 */
  .sub-header {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 14px 18px;
    margin-bottom: 14px;
    box-shadow: var(--shadow);
  }
  .sub-header-top {
    display: flex; align-items: center; justify-content: space-between;
    gap: 12px; flex-wrap: wrap; margin-bottom: 12px;
  }
  .sub-title { font-size: 17px; font-weight: 700; margin: 0; display: flex; align-items: center; gap: 8px; }
  .sub-desc { font-size: 12.5px; color: var(--text-muted); margin-top: 3px; }

  .subtabs {
    display: flex; gap: 8px; flex-wrap: wrap;
  }
  .subtab-btn {
    border: 1px solid var(--border-strong);
    background: #fff; color: var(--text);
    padding: 7px 14px; border-radius: 8px;
    font-size: 13.5px; font-weight: 600; cursor: pointer;
    font-family: inherit; display: inline-flex; align-items: center; gap: 7px;
    transition: all 0.14s;
  }
  .subtab-btn:hover { border-color: var(--primary); color: var(--primary); }
  .subtab-btn.active {
    background: var(--primary); color: #fff; border-color: var(--primary);
  }
  .subtab-btn .scnt {
    font-family: var(--mono); font-size: 11.5px;
    background: #edf2f0; color: var(--text-muted);
    padding: 1px 7px; border-radius: 999px;
  }
  .subtab-btn.active .scnt { background: rgba(255,255,255,0.22); color: #fff; }

  /* 通用卡片与筛选栏 */
  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); box-shadow: var(--shadow);
    margin-bottom: 16px; overflow: hidden;
  }
  .card-header {
    padding: 12px 18px; border-bottom: 1px solid var(--border);
    background: var(--surface-soft);
    display: flex; align-items: center; justify-content: space-between;
    gap: 12px; flex-wrap: wrap;
  }
  .card-title { margin: 0; font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
  .card-body { padding: 14px 18px; }
  .card-body.no-pad { padding: 0; }

  .filter-bar {
    display: flex; flex-wrap: wrap; gap: 10px; align-items: center;
    padding: 12px 18px; background: #fafcfb; border-bottom: 1px solid var(--border);
  }
  .input, .select {
    height: 34px; padding: 0 10px;
    border: 1px solid var(--border-strong); border-radius: 6px;
    background: #fff; color: var(--text); font-size: 13px; font-family: inherit; outline: none;
  }
  .input:focus, .select:focus {
    border-color: var(--primary); box-shadow: 0 0 0 2px rgba(15, 118, 110, 0.14);
  }
  .input.search { min-width: 240px; flex: 1; max-width: 390px; }
  .check-label {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 13px; color: var(--text-muted); cursor: pointer; user-select: none;
  }
  .btn {
    height: 34px; padding: 0 12px;
    border: 1px solid var(--border-strong); border-radius: 6px;
    background: #fff; color: var(--text); font-size: 13px; font-weight: 500;
    cursor: pointer; font-family: inherit;
  }
  .btn:hover { background: var(--surface-soft); border-color: var(--primary); color: var(--primary); }
  .btn-primary { background: var(--primary); color: #fff; border-color: var(--primary); }
  .btn-primary:hover { background: var(--primary-hover); color: #fff; }
  .result-meta { margin-left: auto; font-size: 12.5px; color: var(--text-muted); }

  /* 表格 */
  .table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .table-scroll { max-height: 360px; overflow-y: auto; }
  .table-scroll.compact { max-height: 320px; }
  table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  th {
    text-align: left; padding: 10px 12px;
    background: #f1f5f4; color: var(--text-muted);
    font-weight: 600; font-size: 12.5px;
    border-bottom: 1px solid var(--border); white-space: nowrap;
  }
  .table-scroll th {
    position: sticky; top: 0; z-index: 2;
    box-shadow: inset 0 -1px 0 var(--border);
  }
  td { padding: 10px 12px; border-bottom: 1px solid #edf2f0; vertical-align: top; }
  tbody tr:hover { background: #f7fbfa; }

  .code-pill {
    font-family: var(--mono); font-size: 12px; font-weight: 600;
    background: #edf3f2; color: #164e63;
    padding: 2px 7px; border-radius: 5px; display: inline-block;
    white-space: nowrap; max-width: 260px; overflow: hidden; text-overflow: ellipsis;
  }
  .code-pill.unnumbered {
    background: #f3f4f6; color: #6b7280; font-weight: 500;
  }
  .code-pill.old { background: var(--danger-bg); color: var(--danger); text-decoration: line-through; }
  .code-pill.new { background: var(--success-bg); color: var(--success); }
  .date-cell { font-family: var(--mono); font-size: 12.5px; color: var(--text-muted); white-space: nowrap; }

  /* 徽章与标签 */
  .badge {
    display: inline-flex; align-items: center;
    padding: 2px 8px; border-radius: 999px;
    font-size: 12px; font-weight: 600; white-space: nowrap;
  }
  .badge-ok { background: var(--success-bg); color: var(--success); }
  .badge-info { background: var(--accent-soft); color: var(--accent); }
  .badge-warn { background: var(--warning-bg); color: var(--warning); }
  .badge-danger { background: var(--danger-bg); color: var(--danger); }
  .badge-neutral { background: #e8eeec; color: var(--text-muted); }

  .tag {
    display: inline-block; font-size: 11.5px; padding: 1px 6px;
    border-radius: 4px; background: #eff5f4; color: #2f554e;
    border: 1px solid #d7e5e1; margin: 2px 4px 2px 0; white-space: nowrap;
  }
  .tag.nat { background: #e6f4f1; color: #0f766e; border-color: #99f6e4; font-weight: 600; }
  .tag.loc { background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe; }

  .draft-sublist {
    margin: 6px 0 0; padding-left: 16px;
    font-size: 12.5px; color: var(--text-muted);
  }
  .draft-sublist li { margin-bottom: 2px; }

  /* 分页 */
  .pager {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 18px; border-top: 1px solid var(--border);
    background: var(--surface-soft); font-size: 13px; color: var(--text-muted);
    flex-wrap: wrap; gap: 10px;
  }
  .pager-btns { display: flex; gap: 6px; align-items: center; }

  /* 地方标准：31省七大区矩阵 */
  .region-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 10px; }
  .region-box { border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; background: #fbfdfc; }
  .region-title { font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 8px; display: flex; justify-content: space-between; }
  .prov-list { display: flex; flex-wrap: wrap; gap: 6px; }
  .prov-chip {
    border: 1px solid var(--border-strong); background: #fff; border-radius: 6px;
    padding: 4px 9px; font-size: 12.5px; cursor: pointer;
    display: inline-flex; align-items: center; gap: 5px; font-family: inherit; color: var(--text);
  }
  .prov-chip:hover { border-color: var(--primary); color: var(--primary); }
  .prov-chip.active { background: var(--primary); color: #fff; border-color: var(--primary); }
  .prov-chip .cnt { font-size: 11px; font-family: var(--mono); background: #edf2f0; color: var(--text-muted); padding: 0 5px; border-radius: 999px; }
  .prov-chip.active .cnt { background: rgba(255,255,255,0.22); color: #fff; }
  .dot-upcoming { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); display: inline-block; }
  .dot-abolished { width: 6px; height: 6px; border-radius: 50%; background: var(--danger); display: inline-block; }
  .prov-banner {
    display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
    padding: 11px 15px; background: var(--primary-soft); border: 1px solid #b5dfd7;
    border-radius: 8px; margin-top: 12px;
  }

  .notice-box {
    padding: 11px 15px; border-radius: 8px;
    background: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a;
    font-size: 13px; margin-bottom: 14px;
  }
  .notice-box.diff-ok { background: #f0fdf4; border-color: #bbf7d0; color: #14532d; }
  .empty-state { padding: 32px 20px; text-align: center; color: var(--text-light); }

  .event-list { list-style: none; margin: 0; padding: 0; }
  .event-list li { margin-bottom: 5px; font-size: 12.5px; display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap; }

  /* 弹窗 */
  .modal-backdrop {
    position: fixed; inset: 0; background: rgba(15, 23, 42, 0.48);
    display: none; align-items: center; justify-content: center; z-index: 999; padding: 16px;
  }
  .modal-backdrop.open { display: flex; }
  .modal { background: #fff; border-radius: 12px; max-width: 680px; width: 100%; box-shadow: 0 20px 50px rgba(0,0,0,0.25); overflow: hidden; }
  .modal-head { padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; font-weight: 700; }
  .modal-body { padding: 16px 18px; font-size: 13.5px; line-height: 1.7; }
  .modal-body code { font-family: var(--mono); background: #f1f5f4; padding: 2px 6px; border-radius: 4px; font-size: 12.5px; }

  @media (max-width: 768px) {
    .topbar { padding: 14px 14px; }
    .brand h1 { font-size: 16.5px; }
    .container { padding: 12px 12px 36px; }
    .filter-bar { padding: 10px 12px; gap: 8px; }
    .input.search { min-width: 100%; max-width: none; }
    .select { flex: 1; min-width: 120px; }
    .result-meta { width: 100%; margin-left: 0; }
    .card-header, .card-body { padding: 11px 13px; }
    th, td { padding: 8px 9px; font-size: 12.5px; }
    .region-grid { grid-template-columns: 1fr; }
    .tab-btn { padding: 9px 11px; font-size: 13px; }
  }
</style>
</head>
<body>

<header class="topbar">
  <div class="topbar-inner">
    <div class="brand">
      <h1>
        环境监测与污染源标准规范监控看板
        <span class="brand-badge">五大类 + 通用 · 每日自动更新</span>
      </h1>
      <div class="brand-sub" id="topMeta">正在加载数据...</div>
    </div>
    <div class="top-actions">
      <div class="countdown-pill" id="nextUpdateCountdown" title="每天北京时间 08:17 主触发（08:47 防漏补触发），由云端自动抓取生态环境部及全国31省地方标准并更新上线">
        <span class="countdown-dot"></span>
        <span>下次自动更新(每日08:17)：</span>
        <span class="countdown-time" id="countdownClock">--:--:--</span>
      </div>
      <button class="btn-top" onclick="openHelpModal()">更新说明与帮助</button>
      <button class="btn-top" onclick="switchTab('sources')">数据源与更新日志</button>
    </div>
  </div>
</header>

<main class="container">
  <!-- 顶层导航 -->
  <nav class="tabs-bar">
    <button class="tab-btn active" data-tab="categories" onclick="switchTab('categories')">
      五大类与通用专题 <span class="tab-count" id="cnt-cat-total">6大类</span>
    </button>
    <button class="tab-btn" data-tab="national" onclick="switchTab('national')">
      国家标准与法规库 <span class="tab-count" id="cnt-national">0</span>
    </button>
    <button class="tab-btn" data-tab="local" onclick="switchTab('local')">
      全国地方标准（31省） <span class="tab-count" id="cnt-local">0</span>
    </button>
    <button class="tab-btn" data-tab="watchlist" onclick="switchTab('watchlist')">
      核心台账预警 <span class="tab-count" id="cnt-watchlist">0</span>
    </button>
    <button class="tab-btn" data-tab="sources" onclick="switchTab('sources')">
      数据源与更新日志
    </button>
  </nav>

  <!-- ==================== TAB 1: 五大类与通用专题 ==================== -->
  <section class="tab-panel active" id="panel-categories">
    <!-- 6张大类切换卡：大气环境 / 水环境 / 污染源烟气 / 污染源水质 / 污染源VOCs / 其他通用 -->
    <div class="cat-grid" id="catGrid"></div>

    <!-- 当前选中大类的头部 + 3子模块切换 -->
    <div class="sub-header">
      <div class="sub-header-top">
        <div>
          <h2 class="sub-title" id="activeCatTitle">-</h2>
          <div class="sub-desc" id="activeCatDesc">-</div>
        </div>
        <div class="subtabs" id="catSubtabs">
          <button class="subtab-btn active" data-sub="active" onclick="switchCatSub('active')">
            现行标准 <span class="scnt" id="subcnt-active">0</span>
          </button>
          <button class="subtab-btn" data-sub="consult" onclick="switchCatSub('consult')">
            征求意见稿 <span class="scnt" id="subcnt-consult">0</span>
          </button>
          <button class="subtab-btn" data-sub="changes" onclick="switchCatSub('changes')">
            动态变更与废止代替 <span class="scnt" id="subcnt-changes">0</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 子面板 A: 现行标准（含即将实施） -->
    <div id="cat-sub-active">
      <div class="card">
        <div class="filter-bar">
          <input class="input search" id="catActSearch" placeholder="按标准号（如 HJ 75、GB 3095）或名称检索..." oninput="state.catActPage=1;renderCatActive()" />
          <select class="select" id="catActScope" onchange="state.catActPage=1;renderCatActive()">
            <option value="">全部级别（国家+地方）</option>
            <option value="国家">国家标准/法规</option>
            <option value="地方">地方标准（31省）</option>
          </select>
          <select class="select" id="catActNature" onchange="state.catActPage=1;renderCatActive()">
            <option value="">全部标准性质</option>
            <option value="监测与运维规范">监测与运维规范</option>
            <option value="污染物排放标准">污染物排放标准</option>
            <option value="环境质量标准">环境质量标准</option>
            <option value="管理规范与法规">管理规范与法规</option>
          </select>
          <select class="select" id="catActStatus" onchange="state.catActPage=1;renderCatActive()">
            <option value="">全部状态</option>
            <option value="现行">现行</option>
            <option value="即将实施">即将实施</option>
          </select>
          <button class="btn" onclick="exportCatActiveCsv()">导出本类现行标准 CSV</button>
          <span class="result-meta" id="catActMeta"></span>
        </div>
        <div class="table-wrap" id="catActTable"></div>
        <div class="pager" id="catActPager"></div>
      </div>
    </div>

    <!-- 子面板 B: 征求意见稿 -->
    <div id="cat-sub-consult" style="display:none;">
      <div class="card">
        <div class="filter-bar">
          <input class="input search" id="catConSearch" placeholder="按标准号、文号或征求意见稿名称检索..." oninput="state.catConPage=1;renderCatConsult()" />
          <select class="select" id="catConSection" onchange="state.catConPage=1;renderCatConsult()">
            <option value="">全部征集栏目</option>
            <option value="标准征求意见">标准征求意见</option>
            <option value="综合意见征集">综合意见征集</option>
          </select>
          <button class="btn" onclick="exportCatConsultCsv()">导出本类征求意见 CSV</button>
          <span class="result-meta" id="catConMeta"></span>
        </div>
        <div class="table-wrap" id="catConTable"></div>
        <div class="pager" id="catConPager"></div>
      </div>
    </div>

    <!-- 子面板 C: 动态变更与废止代替 -->
    <div id="cat-sub-changes" style="display:none;">
      <div id="catDiffBanner"></div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title" id="catDiffTitle">本类近期动态与刷新变更</h3>
          <span style="font-size:12.5px;color:var(--text-muted);" id="catDiffSub"></span>
        </div>
        <div class="card-body no-pad">
          <div class="table-wrap table-scroll" id="catDiffTable"></div>
          <div class="pager" id="catDiffPager"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">本类国家标准 · 废止与新旧替代对照表</h3>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <input class="input" id="catRepSearch" placeholder="搜索旧标准号 / 新标准号 / 名称..." oninput="state.catRepPage=1;renderCatChanges()" />
            <button class="btn" onclick="exportCatRepCsv()">导出替代对照表 CSV</button>
          </div>
        </div>
        <div class="card-body no-pad">
          <div class="table-wrap table-scroll" id="catRepTable"></div>
          <div class="pager" id="catRepPager"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">本类全国地方标准 · 已废止清单</h3>
          <span style="font-size:12.5px;color:var(--text-muted);" id="catLocAbMeta"></span>
        </div>
        <div class="card-body no-pad">
          <div class="table-wrap table-scroll" id="catLocAbTable"></div>
          <div class="pager" id="catLocAbPager"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== TAB 2: 国家标准与法规库（保留） ==================== -->
  <section class="tab-panel" id="panel-national">
    <div class="card">
      <div class="filter-bar">
        <input class="input search" id="natSearch" placeholder="按标准号（如 HJ 212、GB 3095、GB 4287）或名称关键词检索..." oninput="state.natPage=1;renderNational()" />
        <select class="select" id="natCat" onchange="state.natPage=1;renderNational()">
          <option value="">全部大类</option>
        </select>
        <select class="select" id="natNature" onchange="state.natPage=1;renderNational()">
          <option value="">全部标准性质</option>
          <option value="监测与运维规范">监测与运维规范</option>
          <option value="污染物排放标准">污染物排放标准</option>
          <option value="环境质量标准">环境质量标准</option>
          <option value="管理规范与法规">管理规范与法规</option>
        </select>
        <select class="select" id="natSection" onchange="state.natPage=1;renderNational()">
          <option value="">全部官方栏目</option>
        </select>
        <select class="select" id="natStatus" onchange="state.natPage=1;renderNational()">
          <option value="">全部状态</option>
          <option value="现行">现行</option>
          <option value="即将实施">即将实施</option>
          <option value="已废止">已废止</option>
        </select>
        <label class="check-label">
          <input type="checkbox" id="natHasReplace" onchange="state.natPage=1;renderNational()" />
          仅看含替代/废止说明
        </label>
        <button class="btn" onclick="exportNationalCsv()">导出 CSV</button>
        <span class="result-meta" id="natMeta"></span>
      </div>
      <div class="table-wrap" id="natTable"></div>
      <div class="pager" id="natPager"></div>
    </div>
  </section>

  <!-- ==================== TAB 3: 全国地方标准（31省） ==================== -->
  <section class="tab-panel" id="panel-local">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">
          全国 31 省/自治区/直辖市地方标准导航
          <span style="font-size:12px;font-weight:400;color:var(--text-muted);">
            （<span class="dot-upcoming"></span> 含即将实施 &nbsp;<span class="dot-abolished"></span> 含已废止）
          </span>
        </h2>
        <div style="display:flex;gap:8px;align-items:center;">
          <button class="btn" onclick="selectProvince('')">查看全国（全部31省）</button>
          <button class="btn" onclick="toggleProvPortalModal()">31省生态环境厅官网速查</button>
        </div>
      </div>
      <div class="card-body">
        <div class="notice-box" style="margin-bottom:12px;">
          <b>地方标准数据口径说明：</b>本专区收录数据来自国家标准委「全国地方标准信息服务平台（dbba.sacinfo.org.cn）」覆盖全国 31 省市区的<b>已备案正式及已废止地方标准</b>；不含各省尚未备案的<b>地方征求意见稿</b>，如需查阅某省地方征求意见稿，请点击下方对应省份后直达该省生态环境厅（局）官网。
        </div>
        <div class="region-grid" id="regionGrid"></div>
        <div class="prov-banner" id="provBanner"></div>
      </div>
    </div>

    <div class="card">
      <div class="filter-bar">
        <input class="input search" id="locSearch" placeholder="按地方标准号（如 DB44、DB11）或名称检索..." oninput="state.locPage=1;renderLocal()" />
        <select class="select" id="locCat" onchange="state.locPage=1;renderLocal()">
          <option value="">全部大类</option>
        </select>
        <select class="select" id="locStatus" onchange="state.locPage=1;renderLocal()">
          <option value="">全部状态</option>
          <option value="现行">现行</option>
          <option value="即将实施">即将实施</option>
          <option value="已废止">已废止</option>
        </select>
        <select class="select" id="locYear" onchange="state.locPage=1;renderLocal()">
          <option value="">全部年份</option>
        </select>
        <select class="select" id="locSort" onchange="state.locPage=1;renderLocal()">
          <option value="issue">按发布日期倒序</option>
          <option value="impl">按实施日期倒序</option>
          <option value="record">按备案日期倒序</option>
        </select>
        <button class="btn" onclick="exportLocalCsv()">导出 CSV</button>
        <span class="result-meta" id="locMeta"></span>
      </div>
      <div class="table-wrap" id="locTable"></div>
      <div class="pager" id="locPager"></div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">生态环境部 · 全国地方生态环境标准年度备案汇总公告</h2>
        <a href="https://www.mee.gov.cn/ywgz/fgbz/bz/dfhjbhbzba/" target="_blank" rel="noopener">前往生态环境部备案专栏 ↗</a>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap table-scroll compact" id="meeFilingTable"></div>
      </div>
    </div>
  </section>

  <!-- ==================== TAB 4: 核心台账预警 ==================== -->
  <section class="tab-panel" id="panel-watchlist">
    <div class="notice-box">
      台账读取自 <code>config/watchlist.json</code>，已覆盖<b>大气环境、水环境、污染源烟气、污染源水质、污染源VOCs</b>及通用法规，每次自动更新时实时比对修订征求意见、修改单与废止替代动态。
    </div>
    <div class="card">
      <div class="filter-bar">
        <input class="input search" id="wlSearch" placeholder="按标准号、名称或分类检索..." oninput="state.wlPage=1;renderWatchlist()" />
        <select class="select" id="wlFiveCat" onchange="state.wlPage=1;renderWatchlist()">
          <option value="">全部大类</option>
        </select>
        <select class="select" id="wlAlert" onchange="state.wlPage=1;renderWatchlist()">
          <option value="">全部预警状态</option>
          <option value="danger">已废止/被替代</option>
          <option value="warning">有修订征求意见/修改单</option>
          <option value="info">新版本即将实施/部分替代</option>
          <option value="synced">已匹配官方现行记录</option>
          <option value="normal">暂无变更预警</option>
        </select>
        <button class="btn" onclick="exportWatchlistCsv()">导出台账 CSV</button>
        <span class="result-meta" id="wlMeta"></span>
      </div>
      <div class="table-wrap" id="wlTable"></div>
      <div class="pager" id="wlPager"></div>
    </div>
  </section>

  <!-- ==================== TAB 5: 数据源与更新日志 ==================== -->
  <section class="tab-panel" id="panel-sources">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">历史更新运行日志</h2>
        <span style="font-size:12.5px;color:var(--text-muted);" id="historyLogMeta"></span>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap table-scroll" id="historyLogTable"></div>
        <div class="pager" id="historyLogPager"></div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h2 class="card-title">本次数据抓取源健康状态</h2></div>
      <div class="card-body no-pad"><div class="table-wrap table-scroll" id="sourceHealthTable"></div></div>
    </div>
    <div class="card">
      <div class="card-header"><h2 class="card-title">官方权威发布与查询网址汇总</h2></div>
      <div class="card-body no-pad"><div class="table-wrap table-scroll compact" id="officialPortalsTable"></div></div>
    </div>
  </section>

  <!-- 底部数据口径与合规核验声明 -->
  <footer style="margin-top:24px;padding:14px 18px;background:#fff;border:1px solid var(--border);border-radius:var(--radius);font-size:12.5px;color:var(--text-muted);line-height:1.7;">
    <b>数据口径与合规核验声明：</b>
    ① <b>数据来源</b>：国家标准、修改单、征求意见稿与法律法规均采自中华人民共和国生态环境部官网（mee.gov.cn）；全国 31 省地方标准采自国家标准委全国地方标准信息服务平台（dbba.sacinfo.org.cn）。
    ② <b>覆盖范围</b>：生态环境部监测方法文本库覆盖 2014 年至今官网全量记录，并辅以 2014 年前高频现行经典基础国标/行标；已正式发布新标准的征求意见稿自动下架，存在已生效新版或标题注明的废止标准自动标记为「已废止」。
    ③ <b>权威依据提示</b>：本看板用于标准动态追踪、预警与辅助检索，正式项目验收、排污许可执行、环境监测报告出具及执法合规依据，请务必点击每条右侧「原文公告」以官方正式文本为准。
  </footer>
</main>

<!-- 帮助弹窗 -->
<div class="modal-backdrop" id="helpModal" onclick="if(event.target===this)closeModal('helpModal')">
  <div class="modal">
    <div class="modal-head">
      <span>更新说明与标准号标注原则</span>
      <button class="btn" onclick="closeModal('helpModal')" style="height:28px;">关闭</button>
    </div>
    <div class="modal-body">
      <p><b>1. 逐条标准拆解（非公告堆砌）</b><br/>
      系统自动解析生态环境部发布公告、修改单公告与征求意见通知正文，将其中的多标准打包文件<b>拆解为逐条独立的标准/征求意见稿</b>并按所属领域归类，每条右侧均保留直达官方原文公告的跳转链接。</p>
      <p><b>2. 五大类 + 其他/通用分类</b><br/>
      按<b>大气环境、水环境、污染源烟气、污染源水质、污染源VOCs</b>五大专业类清晰划分；跨要素通用规范（如数据标记规则、HJ 212数据传输、视频监控、排污口点位、自行监测总则、法律法规）及土壤/固废/噪声/移动源统一归入<b>其他/通用</b>栏。</p>
      <p><b>3. 标准号展示原则（严格以官方为准）</b><br/>
      无论是正式标准还是征求意见稿，均独立设置「标准号」列：官方已赋予标准号或修订旧标准号的，原样展示；官方暂未编号的新制修订征求意见稿如实标注<code>官方暂未编号</code>，绝不编造。</p>
    </div>
  </div>
</div>

<!-- 31省生态环境厅官网弹窗 -->
<div class="modal-backdrop" id="portalModal" onclick="if(event.target===this)closeModal('portalModal')">
  <div class="modal" style="max-width:860px;">
    <div class="modal-head">
      <span>全国 31 省/自治区/直辖市生态环境厅（局）官网直达</span>
      <button class="btn" onclick="closeModal('portalModal')" style="height:28px;">关闭</button>
    </div>
    <div class="modal-body" style="max-height:70vh;overflow-y:auto;" id="portalModalBody"></div>
  </div>
</div>

<script>
const DATA = ${safeJson};

const CAT_COLORS = {
  '大气环境': { color: '#0284c7', soft: '#e0f2fe' },
  '水环境': { color: '#0891b2', soft: '#cffafe' },
  '污染源烟气': { color: '#0f766e', soft: '#e6f4f1' },
  '污染源水质': { color: '#059669', soft: '#d1fae5' },
  '污染源VOCs': { color: '#d97706', soft: '#fef3c7' },
  '其他': { color: '#475569', soft: '#f1f5f9' },
};

const REGIONS = ['华北', '东北', '华东', '华中', '华南', '西南', '西北'];

const state = {
  tab: 'categories',
  activeCat: '大气环境',
  catSub: 'active',
  catActPage: 1,
  catConPage: 1,
  catDiffPage: 1,
  catRepPage: 1,
  catLocAbPage: 1,
  natPage: 1,
  locPage: 1,
  wlPage: 1,
  logPage: 1,
  pageSize: 25,
  selectedProvince: '',
};

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 容错检索：忽略空格、短横线、斜杠差异，输入 "HJ75" / "hj 75" / "HJ75-2017" 均可命中 "HJ 75-2017"
function normSearch(s) {
  return String(s == null ? '' : s).toLowerCase().replace(/[\s\-—–－_\/]+/g, '');
}
function matchesQuery(kw, hay) {
  const q = String(kw || '').trim().toLowerCase();
  if (!q) return true;
  const h = String(hay || '').toLowerCase();
  if (h.includes(q)) return true;
  const qc = normSearch(q);
  return qc.length > 0 && normSearch(h).includes(qc);
}

function codePill(code, extraCls = '') {
  const txt = String(code || '').trim() || '官方暂未编号';
  const isUn = /暂未编号|见公告|见标准|见修改单|国家法律|行政法规/.test(txt);
  const cls = 'code-pill ' + (extraCls || (isUn ? 'unnumbered' : ''));
  return '<span class="' + cls + '" title="' + esc(txt) + '">' + esc(txt) + '</span>';
}

function statusBadge(status) {
  if (status === '已废止') return '<span class="badge badge-danger">已废止</span>';
  if (status === '即将实施') return '<span class="badge badge-info">即将实施</span>';
  if (status === '征求意见中') return '<span class="badge badge-warn">征求意见中</span>';
  if (status === '意见已截止·待发布') return '<span class="badge badge-neutral">意见已截止·待发布</span>';
  if (status === '现行') return '<span class="badge badge-ok">现行</span>';
  return '<span class="badge badge-neutral">' + esc(status || '-') + '</span>';
}

function renderCatBadges(cats) {
  return (cats || []).map(c => {
    const label = c === '其他' ? '其他/通用' : c;
    return '<span class="tag">' + esc(label) + '</span>';
  }).join('');
}

function switchTab(tabId) {
  state.tab = tabId;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabId));
}

function openHelpModal() { document.getElementById('helpModal').classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function toggleProvPortalModal() { document.getElementById('portalModal').classList.add('open'); }

function downloadCsv(filename, headers, rows) {
  const bom = '\\uFEFF';
  const line = arr => arr.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',');
  const csv = bom + [line(headers), ...rows.map(line)].join('\\r\\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ===== 按大类汇总数据（每大类包含：现行标准[国家+地方]、征求意见稿、废止替代与地方废止） ===== */
function getCategoryData(catId) {
  // 1. 现行标准（含即将实施）：国家标准/法规 + 地方标准(非废止)
  const natActive = DATA.national
    .filter(x => (x.fiveCategories || []).includes(catId) && x.status !== '已废止')
    .map(x => ({
      scope: '国家',
      sourceLabel: x.section,
      stdNature: x.stdNature || '管理规范与法规',
      code: x.code || '官方暂未编号',
      codes: x.codes || [],
      title: x.title,
      status: x.status,
      date: x.implDate || x.publishDate || '',
      dateNote: x.implDate ? '施:' + x.implDate : (x.publishDate ? '发:' + x.publishDate : '-'),
      replaces: x.replaces || [],
      amendments: x.amendments || [],
      replacedBy: x.replacedBy || '',
      abolishNote: x.abolishNote || '',
      announcementUrl: x.announcementUrl || '',
      url: x.url,
    }));

  const locActive = DATA.localStandards
    .filter(x => (x.fiveCategories || []).includes(catId) && x.status !== '已废止')
    .map(x => ({
      scope: '地方',
      sourceLabel: x.province,
      stdNature: x.stdNature || '污染物排放标准',
      code: x.code || '官方暂未编号',
      codes: [x.code],
      title: x.title,
      status: x.status,
      date: x.issueDate || x.implDate || '',
      dateNote: x.implDate ? '施:' + x.implDate : (x.issueDate ? '发:' + x.issueDate : '-'),
      replaces: [],
      amendments: [],
      replacedBy: '',
      abolishNote: '',
      searchExtra: x.province,
      url: x.url,
    }));

  const activeList = [...natActive, ...locActive].sort((a, b) => {
    if (a.scope !== b.scope) return a.scope === '国家' ? -1 : 1;
    return (b.date || '').localeCompare(a.date || '');
  });

  // 2. 征求意见稿
  const consultList = DATA.consultations.filter(x => (x.fiveCategories || []).includes(catId));

  // 3. 废止与替代（国家替代对照 + 地方已废止）
  const repList = DATA.replacements.filter(x => (x.fiveCategories || []).includes(catId));
  const locAbolished = DATA.localStandards.filter(x => (x.fiveCategories || []).includes(catId) && x.status === '已废止');

  // 4. Diff 增量
  const diff = DATA.diff || {};
  const diffItems = [];
  if (!diff.isFirstRun) {
    for (const s of (diff.statusChanges || [])) {
      if ((s.fiveCategories || []).includes(catId)) {
        diffItems.push({ kind: '状态变更 · ' + s.scope, code: s.code, title: s.title + '（' + s.oldStatus + ' → ' + s.newStatus + '）', status: s.newStatus, date: DATA.meta.generatedAt.slice(0, 10), url: s.url });
      }
    }
    for (const c of (diff.newConsultations || [])) {
      if ((c.fiveCategories || []).includes(catId)) {
        diffItems.push({ kind: '新增征求意见', code: c.code, title: c.title, status: '征求意见中', date: c.date, url: c.url });
      }
    }
    for (const n of (diff.newNational || [])) {
      if ((n.fiveCategories || []).includes(catId)) {
        diffItems.push({ kind: '新增国家标准/法规', code: n.code, title: n.title, status: n.status, date: n.implDate || n.publishDate, url: n.url });
      }
    }
    for (const l of (diff.newLocal || [])) {
      if ((l.fiveCategories || []).includes(catId)) {
        diffItems.push({ kind: '新增地方·' + l.province, code: l.code, title: l.title, status: l.status, date: l.issueDate || l.implDate, url: l.url });
      }
    }
  }

  return { activeList, consultList, repList, locAbolished, diffItems };
}

/* ===== 顶部与 6 大分类卡 ===== */
function initTop() {
  const m = DATA.meta || {};
  const provCovered = new Set(DATA.localStandards.map(x => x.province).filter(p => p && p !== '其他/跨省')).size;
  const wlAlerts = DATA.watchlist.filter(x => x.alertLevel === 'danger' || x.alertLevel === 'warning').length;

  document.getElementById('topMeta').innerHTML =
    '<span>上次同步：<b>' + esc(m.generatedAtLocal || m.generatedAt) + '</b></span>' +
    '<span>国家库：<b>' + DATA.national.length + '</b> 条</span>' +
    '<span>征求意见：<b>' + DATA.consultations.length + '</b> 条</span>' +
    '<span>地方标准：<b>' + DATA.localStandards.length + '</b> 条（' + provCovered + '/31省）</span>';

  document.getElementById('cnt-national').textContent = DATA.national.length;
  document.getElementById('cnt-local').textContent = DATA.localStandards.length;
  document.getElementById('cnt-watchlist').textContent = wlAlerts > 0 ? (wlAlerts + ' 预警') : DATA.watchlist.length;
}

function renderCatGrid() {
  const grid = document.getElementById('catGrid');
  grid.innerHTML = '';
  for (const cat of DATA.categories) {
    const cd = getCategoryData(cat.id);
    const palette = CAT_COLORS[cat.id] || { color: '#0f766e', soft: '#e6f4f1' };
    const btn = document.createElement('button');
    btn.className = 'cat-card' + (state.activeCat === cat.id ? ' active' : '');
    btn.style.setProperty('--cat-color', palette.color);
    btn.style.setProperty('--cat-soft', palette.soft);
    btn.innerHTML =
      '<div class="cat-name"><span>' + esc(cat.label) + '</span><span class="cat-dot"></span></div>' +
      '<div class="cat-metrics">' +
        '<div class="row"><span>现行标准</span><b>' + cd.activeList.length + '</b></div>' +
        '<div class="row"><span>征求意见稿</span><b class="' + (cd.consultList.length ? 'num-warn' : '') + '">' + cd.consultList.length + '</b></div>' +
        '<div class="row"><span>废止/替代</span><b class="' + ((cd.repList.length + cd.locAbolished.length) ? 'num-danger' : '') + '">' + (cd.repList.length + cd.locAbolished.length) + '</b></div>' +
      '</div>';
    btn.onclick = () => selectCategory(cat.id);
    grid.appendChild(btn);
  }
}

function selectCategory(catId) {
  state.activeCat = catId;
  state.catActPage = 1;
  state.catConPage = 1;
  state.catDiffPage = 1;
  state.catRepPage = 1;
  state.catLocAbPage = 1;
  renderCatGrid();
  renderActiveCategoryPanel();
}

function switchCatSub(sub) {
  state.catSub = sub;
  document.querySelectorAll('#catSubtabs .subtab-btn').forEach(b => b.classList.toggle('active', b.dataset.sub === sub));
  document.getElementById('cat-sub-active').style.display = sub === 'active' ? 'block' : 'none';
  document.getElementById('cat-sub-consult').style.display = sub === 'consult' ? 'block' : 'none';
  document.getElementById('cat-sub-changes').style.display = sub === 'changes' ? 'block' : 'none';
}

function renderActiveCategoryPanel() {
  const cat = DATA.categories.find(c => c.id === state.activeCat) || DATA.categories[0];
  const cd = getCategoryData(cat.id);
  const palette = CAT_COLORS[cat.id] || { color: '#0f766e' };

  document.getElementById('activeCatTitle').innerHTML =
    '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + palette.color + ';"></span>' +
    esc(cat.label) + '专题';
  document.getElementById('activeCatDesc').textContent = cat.desc;

  document.getElementById('subcnt-active').textContent = cd.activeList.length;
  document.getElementById('subcnt-consult').textContent = cd.consultList.length;
  document.getElementById('subcnt-changes').textContent = cd.repList.length + cd.locAbolished.length;

  renderCatActive();
  renderCatConsult();
  renderCatChanges();
}

/* --- 子面板 A: 现行标准 --- */
function getFilteredCatActive() {
  const cd = getCategoryData(state.activeCat);
  const kw = (document.getElementById('catActSearch').value || '').trim().toLowerCase();
  const scope = document.getElementById('catActScope').value;
  const nature = document.getElementById('catActNature').value;
  const st = document.getElementById('catActStatus').value;
  return cd.activeList.filter(x => {
    if (scope && x.scope !== scope) return false;
    if (nature && x.stdNature !== nature) return false;
    if (st && x.status !== st) return false;
    if (kw && !matchesQuery(kw, x.code + ' ' + x.title + ' ' + x.sourceLabel + ' ' + (x.codes || []).join(' '))) return false;
    return true;
  });
}

function renderAmendmentsAndNotes(x) {
  let html = '';
  if (x.amendments && x.amendments.length) {
    html += '<div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:5px;">' +
      x.amendments.map(a =>
        '<a class="badge badge-warn" style="text-decoration:none;" href="' + esc(a.url) + '" target="_blank" rel="noopener" title="' + esc(a.title) + '">⚠️ 含有效修改单' + (a.implDate ? '(' + esc(a.implDate) + '实施)' : '') + ' ↗</a>'
      ).join('') +
    '</div>';
  }
  if (x.replacedBy && x.status !== '已废止') {
    html += '<div style="margin-top:4px;"><span class="badge badge-info">🔔 将由 ' + esc(x.replacedBy) + '</span></div>';
  } else if (x.abolishNote && x.status !== '已废止') {
    html += '<div style="margin-top:4px;"><span class="badge badge-warn">⏳ ' + esc(x.abolishNote) + '</span></div>';
  }
  return html;
}

function renderCatActive() {
  const list = getFilteredCatActive();
  document.getElementById('catActMeta').textContent = '共 ' + list.length + ' 项现行/即将实施标准';
  const totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
  if (state.catActPage > totalPages) state.catActPage = totalPages;
  const slice = list.slice((state.catActPage - 1) * state.pageSize, state.catActPage * state.pageSize);

  if (!slice.length) {
    document.getElementById('catActTable').innerHTML = '<div class="empty-state">当前条件下暂无匹配的现行标准</div>';
  } else {
    document.getElementById('catActTable').innerHTML =
      '<table><thead><tr><th>标准号</th><th>标准 / 规范名称</th><th>标准性质</th><th>级别与来源</th><th>状态</th><th>实施 / 发布日期</th><th>官方原文</th></tr></thead><tbody>' +
      slice.map(x =>
        '<tr>' +
        '<td>' + codePill(x.code) + '</td>' +
        '<td><b>' + esc(x.title) + '</b>' +
          renderAmendmentsAndNotes(x) +
          (x.replaces && x.replaces.length ? '<div style="margin-top:4px;font-size:12px;color:var(--text-muted);">代替：' + x.replaces.map(c => '<span class="code-pill old" style="font-size:11px;margin-right:4px;">' + esc(c) + '</span>').join('') + '</div>' : '') +
        '</td>' +
        '<td><span class="tag">' + esc(x.stdNature || '-') + '</span></td>' +
        '<td><span class="tag ' + (x.scope === '国家' ? 'nat' : 'loc') + '">' + esc(x.scope + ' · ' + x.sourceLabel) + '</span></td>' +
        '<td>' + statusBadge(x.status) + '</td>' +
        '<td class="date-cell">' + esc(x.dateNote) + '</td>' +
        '<td style="white-space:nowrap;">' +
          '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">原文公告 ↗</a>' +
          (x.announcementUrl && x.announcementUrl !== x.url ? ' <a href="' + esc(x.announcementUrl) + '" target="_blank" rel="noopener" style="margin-left:6px;font-size:12px;color:var(--text-muted);">发布公告 ↗</a>' : '') +
        '</td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('catActPager', state.catActPage, totalPages, p => { state.catActPage = p; renderCatActive(); });
}

function exportCatActiveCsv() {
  const list = getFilteredCatActive();
  downloadCsv(
    state.activeCat + '_现行标准清单.csv',
    ['所属分类', '标准号', '名称', '级别', '来源/省份', '状态', '日期', '官方链接'],
    list.map(x => [state.activeCat, x.code, x.title, x.scope, x.sourceLabel, x.status, x.date, x.url])
  );
}

/* --- 子面板 B: 征求意见稿 --- */
function getFilteredCatConsult() {
  const cd = getCategoryData(state.activeCat);
  const kw = (document.getElementById('catConSearch').value || '').trim().toLowerCase();
  const sec = document.getElementById('catConSection').value;
  return cd.consultList.filter(x => {
    if (sec && x.section !== sec) return false;
    if (kw && !matchesQuery(kw, x.code + ' ' + x.title + ' ' + (x.codes || []).join(' ') + ' ' + (x.docNo || ''))) return false;
    return true;
  });
}

function renderCatConsult() {
  const list = getFilteredCatConsult();
  document.getElementById('catConMeta').textContent = '共 ' + list.length + ' 条征求意见稿（标准号以官方公布为准）';
  const totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
  if (state.catConPage > totalPages) state.catConPage = totalPages;
  const slice = list.slice((state.catConPage - 1) * state.pageSize, state.catConPage * state.pageSize);

  if (!slice.length) {
    document.getElementById('catConTable').innerHTML = '<div class="empty-state">本大类近期暂无公开征求意见稿</div>';
  } else {
    document.getElementById('catConTable').innerHTML =
      '<table><thead><tr><th>标准号（以官方为准）</th><th>征求意见稿标准 / 规范名称</th><th>进展状态</th><th>发布日期</th><th>意见截止</th><th>原文公告</th></tr></thead><tbody>' +
      slice.map(x =>
        '<tr>' +
        '<td>' + codePill(x.code) + '</td>' +
        '<td><b>' + esc(x.title) + '</b></td>' +
        '<td>' + statusBadge(x.status) + '</td>' +
        '<td class="date-cell">' + esc(x.date || '-') + '</td>' +
        '<td class="date-cell">' + esc(x.deadline || '见公告') + '</td>' +
        '<td style="white-space:nowrap;"><a href="' + esc(x.url) + '" target="_blank" rel="noopener" title="' + esc(x.noticeTitle || '') + '">原文公告 ↗</a></td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('catConPager', state.catConPage, totalPages, p => { state.catConPage = p; renderCatConsult(); });
}

function exportCatConsultCsv() {
  const list = getFilteredCatConsult();
  downloadCsv(
    state.activeCat + '_征求意见稿.csv',
    ['所属分类', '标准号(官方为准)', '征求意见稿名称', '栏目', '发布日期', '意见截止', '官方链接'],
    list.map(x => [state.activeCat, x.code, x.title, x.section, x.date, x.deadline, x.url])
  );
}

/* --- 子面板 C: 动态变更与废止代替 --- */
function renderCatChanges() {
  const cd = getCategoryData(state.activeCat);
  const diff = DATA.diff || {};
  const banner = document.getElementById('catDiffBanner');
  let diffList = [];

  if (diff.isFirstRun || cd.diffItems.length === 0) {
    const msg = diff.isFirstRun
      ? '📌 <b>基线快照已建立：</b>下次自动刷新对比发现【' + esc(state.activeCat) + '】有新增或状态变更时，将在此高亮提醒。下方先展示本大类最新发布的动态。'
      : '✅ <b>对比上次同步（' + esc(diff.previousSyncTime) + '）：</b>【' + esc(state.activeCat) + '】本次无新增或状态变更，以下展示本大类最新动态。';
    banner.innerHTML = '<div class="notice-box' + (diff.isFirstRun ? '' : ' diff-ok') + '">' + msg + '</div>';
    document.getElementById('catDiffTitle').textContent = '本类近期最新动态';
    document.getElementById('catDiffSub').textContent = '按发布/实施日期倒序';
    diffList = [
      ...cd.consultList.slice(0, 10).map(x => ({ kind: '征求意见', code: x.code, title: x.title, status: x.status || '征求意见中', date: x.date, url: x.url })),
      ...cd.activeList.slice(0, 15).map(x => ({ kind: x.scope + ' · ' + x.sourceLabel, code: x.code, title: x.title, status: x.status, date: x.date, url: x.url })),
    ].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 20);
  } else {
    banner.innerHTML = '<div class="notice-box diff-ok">🔔 <b>对比上次同步（' + esc(diff.previousSyncTime) + '）：</b>【' + esc(state.activeCat) + '】捕获 <b>' + cd.diffItems.length + '</b> 条新增/状态变更！</div>';
    document.getElementById('catDiffTitle').textContent = '本次刷新新增与状态变更明细';
    document.getElementById('catDiffSub').textContent = '共 ' + cd.diffItems.length + ' 条';
    diffList = cd.diffItems;
  }

  const diffPageSize = 10;
  const diffTotalPages = Math.max(1, Math.ceil(diffList.length / diffPageSize));
  if (state.catDiffPage > diffTotalPages) state.catDiffPage = diffTotalPages;
  renderDiffRows('catDiffTable', diffList.slice((state.catDiffPage - 1) * diffPageSize, state.catDiffPage * diffPageSize));
  renderPager('catDiffPager', state.catDiffPage, diffTotalPages, p => { state.catDiffPage = p; renderCatChanges(); }, diffList.length);

  // 国家废止与替代对照表（带分页 + 滚轮吸顶）
  const repKw = (document.getElementById('catRepSearch').value || '').trim().toLowerCase();
  const reps = cd.repList.filter(r => !repKw || matchesQuery(repKw, r.oldCode + ' ' + r.newCode + ' ' + r.oldName + ' ' + r.newName));
  const repPageSize = 15;
  const repTotalPages = Math.max(1, Math.ceil(reps.length / repPageSize));
  if (state.catRepPage > repTotalPages) state.catRepPage = repTotalPages;
  const repSlice = reps.slice((state.catRepPage - 1) * repPageSize, state.catRepPage * repPageSize);

  if (!repSlice.length) {
    document.getElementById('catRepTable').innerHTML = '<div class="empty-state">本大类近期官方公告中未发现国家标准废止或替代记录</div>';
  } else {
    document.getElementById('catRepTable').innerHTML =
      '<table><thead><tr><th>旧标准号（已废止/被代替）</th><th>替代关系</th><th>新标准号</th><th>标准名称</th><th>生效/废止日期</th><th>官方依据</th></tr></thead><tbody>' +
      repSlice.map(r =>
        '<tr>' +
        '<td>' + codePill(r.oldCode, 'old') + '</td>' +
        '<td><span class="badge badge-danger">' + esc(r.replaceType || '废止/被代替') + '</span></td>' +
        '<td>' + codePill(r.newCode, 'new') + '</td>' +
        '<td>' + esc(r.oldName || r.newName) + '</td>' +
        '<td class="date-cell">' + esc(r.effectiveDate || '-') + '</td>' +
        '<td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">公告/文本 ↗</a></td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('catRepPager', state.catRepPage, repTotalPages, p => { state.catRepPage = p; renderCatChanges(); }, reps.length);

  // 地方标准已废止清单（完整分页，不再截断60条）
  document.getElementById('catLocAbMeta').textContent = '共 ' + cd.locAbolished.length + ' 条地方已废止标准';
  const locAbPageSize = 15;
  const locAbTotalPages = Math.max(1, Math.ceil(cd.locAbolished.length / locAbPageSize));
  if (state.catLocAbPage > locAbTotalPages) state.catLocAbPage = locAbTotalPages;
  const locAbSlice = cd.locAbolished.slice((state.catLocAbPage - 1) * locAbPageSize, state.catLocAbPage * locAbPageSize);

  if (!locAbSlice.length) {
    document.getElementById('catLocAbTable').innerHTML = '<div class="empty-state">本大类暂无收录的地方已废止标准</div>';
  } else {
    document.getElementById('catLocAbTable').innerHTML =
      '<table><thead><tr><th>省份</th><th>地方标准号</th><th>标准名称</th><th>状态</th><th>原发布日期</th><th>详情</th></tr></thead><tbody>' +
      locAbSlice.map(r =>
        '<tr>' +
        '<td><span class="tag loc">' + esc(r.province) + '</span></td>' +
        '<td>' + codePill(r.code, 'old') + '</td>' +
        '<td>' + esc(r.title) + '</td>' +
        '<td>' + statusBadge(r.status) + '</td>' +
        '<td class="date-cell">' + esc(r.issueDate || '-') + '</td>' +
        '<td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">官网详情 ↗</a></td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('catLocAbPager', state.catLocAbPage, locAbTotalPages, p => { state.catLocAbPage = p; renderCatChanges(); }, cd.locAbolished.length);
}

function renderDiffRows(elId, rows) {
  if (!rows.length) {
    document.getElementById(elId).innerHTML = '<div class="empty-state">暂无记录</div>';
    return;
  }
  document.getElementById(elId).innerHTML =
    '<table><thead><tr><th>类型/来源</th><th>标准号</th><th>名称/标题</th><th>状态</th><th>日期</th><th>原文</th></tr></thead><tbody>' +
    rows.map(r =>
      '<tr>' +
      '<td><span class="tag nat">' + esc(r.kind) + '</span></td>' +
      '<td>' + codePill(r.code) + '</td>' +
      '<td>' + esc(r.title) + '</td>' +
      '<td>' + statusBadge(r.status) + '</td>' +
      '<td class="date-cell">' + esc(r.date || '-') + '</td>' +
      '<td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">查看 ↗</a></td>' +
      '</tr>'
    ).join('') +
    '</tbody></table>';
}

function exportCatRepCsv() {
  const cd = getCategoryData(state.activeCat);
  downloadCsv(
    state.activeCat + '_国家标准废止与替代对照表.csv',
    ['所属分类', '旧标准号', '替代类型', '新标准号', '标准名称', '生效/废止日期', '官方链接'],
    cd.repList.map(r => [state.activeCat, r.oldCode, r.replaceType, r.newCode, r.oldName || r.newName, r.effectiveDate, r.url])
  );
}

/* ==================== TAB 2: 国家标准与法规库（按名称或标准号检索） ==================== */
function getFilteredNational() {
  const kw = (document.getElementById('natSearch').value || '').trim().toLowerCase();
  const cat = document.getElementById('natCat').value;
  const nature = document.getElementById('natNature').value;
  const sec = document.getElementById('natSection').value;
  const st = document.getElementById('natStatus').value;
  const hasRep = document.getElementById('natHasReplace').checked;

  return DATA.national.filter(x => {
    if (cat && !(x.fiveCategories || []).includes(cat)) return false;
    if (nature && x.stdNature !== nature) return false;
    if (sec && x.section !== sec) return false;
    if (st && x.status !== st) return false;
    if (hasRep && !(x.replaces && x.replaces.length)) return false;
    if (kw) {
      const hay = (
        (x.code || '') + ' ' +
        (x.codes || []).join(' ') + ' ' +
        x.title + ' ' +
        (x.replaces || []).join(' ') + ' ' +
        (x.docNo || '') + ' ' +
        (x.searchExtra || '')
      ).toLowerCase();
      if (!matchesQuery(kw, hay)) return false;
    }
    return true;
  });
}

function renderNational() {
  const filtered = getFilteredNational();
  document.getElementById('natMeta').textContent = '共检索到 ' + filtered.length + ' 条';
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  if (state.natPage > totalPages) state.natPage = totalPages;
  const slice = filtered.slice((state.natPage - 1) * state.pageSize, state.natPage * state.pageSize);

  if (!slice.length) {
    document.getElementById('natTable').innerHTML = '<div class="empty-state">未检索到匹配的国家标准或法规</div>';
  } else {
    document.getElementById('natTable').innerHTML =
      '<table><thead><tr><th>标准号</th><th>标准 / 法规名称</th><th>标准性质</th><th>所属分类</th><th>状态</th><th>发布/实施日期</th><th>替代/废止旧标准</th><th>原文公告</th></tr></thead><tbody>' +
      slice.map(x =>
        '<tr>' +
        '<td>' + codePill(x.code, x.status === '已废止' ? 'old' : '') + '</td>' +
        '<td><b>' + esc(x.title) + '</b>' + renderAmendmentsAndNotes(x) + '</td>' +
        '<td><span class="tag">' + esc(x.stdNature || x.section) + '</span></td>' +
        '<td>' + renderCatBadges(x.fiveCategories) + '</td>' +
        '<td>' + statusBadge(x.status) + '</td>' +
        '<td class="date-cell">' +
          (x.publishDate ? '发: ' + esc(x.publishDate) + '<br/>' : '') +
          (x.implDate ? '施: ' + esc(x.implDate) : (!x.publishDate ? '-' : '')) +
        '</td>' +
        '<td>' +
          ((x.replaces && x.replaces.length)
            ? x.replaces.map(c => '<span class="code-pill old" style="margin:2px 3px 2px 0;">' + esc(c) + '</span>').join('')
            : (x.replacedBy && x.status === '已废止' ? '<span style="font-size:12px;color:var(--danger);">已被 ' + esc(x.replacedBy) + ' 代替</span>' : '<span style="color:var(--text-light)">-</span>')) +
        '</td>' +
        '<td style="white-space:nowrap;">' +
          '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">原文 ↗</a>' +
          (x.announcementUrl && x.announcementUrl !== x.url ? ' <a href="' + esc(x.announcementUrl) + '" target="_blank" rel="noopener" style="margin-left:6px;font-size:12px;color:var(--text-muted);">公告 ↗</a>' : '') +
        '</td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('natPager', state.natPage, totalPages, p => { state.natPage = p; renderNational(); });
}

function exportNationalCsv() {
  const list = getFilteredNational();
  downloadCsv(
    '国家生态环境标准与法规库.csv',
    ['标准号', '名称', '所属分类', '栏目', '状态', '发布日期', '实施日期', '替代旧标准', '官方链接'],
    list.map(x => [x.code, x.title, (x.fiveCategories || []).join('、'), x.section, x.status, x.publishDate, x.implDate, (x.replaces || []).join('、'), x.url])
  );
}

/* ==================== TAB 3: 全国地方标准（31省） ==================== */
function getProvStats() {
  const stats = {};
  for (const p of DATA.provinces) stats[p.name] = { total: 0, active: 0, upcoming: 0, abolished: 0 };
  for (const s of DATA.localStandards) {
    if (!stats[s.province]) stats[s.province] = { total: 0, active: 0, upcoming: 0, abolished: 0 };
    stats[s.province].total++;
    if (s.status === '已废止') stats[s.province].abolished++;
    else if (s.status === '即将实施') stats[s.province].upcoming++;
    else stats[s.province].active++;
  }
  return stats;
}

function selectProvince(provName) {
  state.selectedProvince = provName;
  state.locPage = 1;
  renderProvinceGrid();
  renderLocal();
}

function renderProvinceGrid() {
  const stats = getProvStats();
  document.getElementById('regionGrid').innerHTML = REGIONS.map(reg => {
    const provs = DATA.provinces.filter(p => p.region === reg);
    const regTotal = provs.reduce((sum, p) => sum + (stats[p.name]?.total || 0), 0);
    return (
      '<div class="region-box">' +
        '<div class="region-title"><span>' + esc(reg) + '地区</span><span>' + regTotal + ' 条</span></div>' +
        '<div class="prov-list">' +
          provs.map(p => {
            const st = stats[p.name] || { total: 0, upcoming: 0, abolished: 0 };
            const activeCls = state.selectedProvince === p.name ? ' active' : '';
            return (
              '<button class="prov-chip' + activeCls + '" onclick="selectProvince(\\'' + esc(p.name) + '\\')">' +
                esc(p.short) + '<span class="cnt">' + st.total + '</span>' +
                (st.upcoming > 0 ? '<span class="dot-upcoming"></span>' : '') +
                (st.abolished > 0 ? '<span class="dot-abolished"></span>' : '') +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }).join('');

  const banner = document.getElementById('provBanner');
  if (!state.selectedProvince) {
    const tot = DATA.localStandards.length;
    const up = DATA.localStandards.filter(x => x.status === '即将实施').length;
    const ab = DATA.localStandards.filter(x => x.status === '已废止').length;
    banner.innerHTML =
      '<div><b>当前范围：全国 31 省/自治区/直辖市</b> &nbsp;｜&nbsp; 共收录 <b>' + tot + '</b> 条（现行 ' + (tot - up - ab) + ' · 即将实施 ' + up + ' · 已废止 ' + ab + '）</div>' +
      '<div style="font-size:12.5px;color:var(--text-muted);">点击任意省份切换该省视图</div>';
  } else {
    const pObj = DATA.provinces.find(x => x.name === state.selectedProvince);
    const st = stats[state.selectedProvince] || { total: 0, active: 0, upcoming: 0, abolished: 0 };
    banner.innerHTML =
      '<div><b style="font-size:15px;">' + esc(state.selectedProvince) + '</b> ' +
        (pObj ? '<span class="code-pill" style="margin-left:6px;">' + esc(pObj.dbPrefix) + '</span>' : '') +
        ' &nbsp;｜&nbsp; 收录 <b>' + st.total + '</b> 条（现行 ' + st.active + ' · 即将实施 ' + st.upcoming + ' · 已废止 ' + st.abolished + '）</div>' +
      '<div style="display:flex;gap:8px;align-items:center;">' +
        (pObj ? '<a class="btn btn-primary" style="display:inline-flex;align-items:center;" href="' + esc(pObj.url) + '" target="_blank" rel="noopener">' + esc(pObj.short) + '生态环境厅官网 ↗</a>' : '') +
        '<button class="btn" onclick="selectProvince(\\'\\')">返回全国</button>' +
      '</div>';
  }
}

function getFilteredLocal() {
  const kw = (document.getElementById('locSearch').value || '').trim().toLowerCase();
  const cat = document.getElementById('locCat').value;
  const st = document.getElementById('locStatus').value;
  const yr = document.getElementById('locYear').value;
  const sortBy = document.getElementById('locSort').value;

  const list = DATA.localStandards.filter(x => {
    if (state.selectedProvince && x.province !== state.selectedProvince) return false;
    if (cat && !(x.fiveCategories || []).includes(cat)) return false;
    if (st && x.status !== st) return false;
    if (yr && !(x.issueDate || '').startsWith(yr)) return false;
    if (kw && !matchesQuery(kw, x.code + ' ' + x.title + ' ' + x.province)) return false;
    return true;
  });

  list.sort((a, b) => {
    if (sortBy === 'impl') return (b.implDate || '').localeCompare(a.implDate || '');
    if (sortBy === 'record') return (b.recordDate || '').localeCompare(a.recordDate || '');
    return (b.issueDate || b.implDate || '').localeCompare(a.issueDate || a.implDate || '');
  });
  return list;
}

function renderLocal() {
  const filtered = getFilteredLocal();
  document.getElementById('locMeta').textContent = '共 ' + filtered.length + ' 条地方标准';
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  if (state.locPage > totalPages) state.locPage = totalPages;
  const slice = filtered.slice((state.locPage - 1) * state.pageSize, state.locPage * state.pageSize);

  if (!slice.length) {
    document.getElementById('locTable').innerHTML = '<div class="empty-state">无匹配的地方标准</div>';
  } else {
    document.getElementById('locTable').innerHTML =
      '<table><thead><tr><th>省/市/区</th><th>地方标准号</th><th>标准名称</th><th>所属分类</th><th>状态</th><th>发布日期</th><th>实施日期</th><th>详情</th></tr></thead><tbody>' +
      slice.map(x =>
        '<tr>' +
        '<td><span class="tag loc" style="cursor:pointer" onclick="selectProvince(\\'' + esc(x.province) + '\\')">' + esc(x.province) + '</span></td>' +
        '<td>' + codePill(x.code, x.status === '已废止' ? 'old' : '') + '</td>' +
        '<td>' + esc(x.title) + '</td>' +
        '<td>' + renderCatBadges(x.fiveCategories) + '</td>' +
        '<td>' + statusBadge(x.status) + '</td>' +
        '<td class="date-cell">' + esc(x.issueDate || '-') + '</td>' +
        '<td class="date-cell">' + esc(x.implDate || '-') + '</td>' +
        '<td><a href="' + esc(x.url) + '" target="_blank" rel="noopener">官网详情 ↗</a></td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('locPager', state.locPage, totalPages, p => { state.locPage = p; renderLocal(); });
}

function exportLocalCsv() {
  const list = getFilteredLocal();
  downloadCsv(
    (state.selectedProvince || '全国31省') + '_地方标准清单.csv',
    ['省份', '标准号', '标准名称', '所属分类', '状态', '发布日期', '实施日期', '备案日期', '官方链接'],
    list.map(x => [x.province, x.code, x.title, (x.fiveCategories || []).join('、'), x.status, x.issueDate, x.implDate, x.recordDate, x.url])
  );
}

function renderMeeFilings() {
  document.getElementById('meeFilingTable').innerHTML =
    '<table><thead><tr><th>发布日期</th><th>生态环境部地方标准备案登记公告</th><th>查看</th></tr></thead><tbody>' +
    (DATA.localFilings || []).map(x =>
      '<tr><td class="date-cell">' + esc(x.date) + '</td><td>' + esc(x.title) + '</td><td><a href="' + esc(x.url) + '" target="_blank" rel="noopener">查看全文 ↗</a></td></tr>'
    ).join('') +
    '</tbody></table>';
}

/* ==================== TAB 4: 核心台账预警 ==================== */
function alertBadge(level, text) {
  if (level === 'danger') return '<span class="badge badge-danger">🚨 ' + esc(text) + '</span>';
  if (level === 'warning') return '<span class="badge badge-warn">⚠️ ' + esc(text) + '</span>';
  if (level === 'info') return '<span class="badge badge-info">🔔 ' + esc(text) + '</span>';
  if (level === 'synced') return '<span class="badge badge-ok">✓ ' + esc(text) + '</span>';
  return '<span class="badge badge-neutral">' + esc(text) + '</span>';
}

function getFilteredWatchlist() {
  const kw = (document.getElementById('wlSearch').value || '').trim().toLowerCase();
  const fc = document.getElementById('wlFiveCat').value;
  const al = document.getElementById('wlAlert').value;
  const prio = { danger: 0, warning: 1, info: 2, synced: 3, normal: 4 };
  return DATA.watchlist
    .filter(x => {
      if (fc && x.fiveCat !== fc) return false;
      if (al && x.alertLevel !== al) return false;
      if (kw && !matchesQuery(kw, x.code + ' ' + x.name + ' ' + (x.fiveCat || '') + ' ' + x.category)) return false;
      return true;
    })
    .sort((a, b) => (prio[a.alertLevel] ?? 9) - (prio[b.alertLevel] ?? 9));
}

function renderWatchlist() {
  const list = getFilteredWatchlist();
  document.getElementById('wlMeta').textContent = '共 ' + list.length + ' 项核心标准';
  const wlPageSize = 15;
  const totalPages = Math.max(1, Math.ceil(list.length / wlPageSize));
  if (state.wlPage > totalPages) state.wlPage = totalPages;
  const slice = list.slice((state.wlPage - 1) * wlPageSize, state.wlPage * wlPageSize);

  if (!slice.length) {
    document.getElementById('wlTable').innerHTML = '<div class="empty-state">无匹配的台账条目</div>';
  } else {
    document.getElementById('wlTable').innerHTML =
      '<table><thead><tr><th>所属大类</th><th>标准号</th><th>法规 / 标准名称</th><th>台账备注</th><th>监测预警</th><th>自动捕获的最新官方动态</th></tr></thead><tbody>' +
      slice.map(w =>
        '<tr>' +
        '<td><span class="tag nat">' + esc(w.fiveCat || w.category) + '</span></td>' +
        '<td>' + codePill(w.code) + '</td>' +
        '<td><b>' + esc(w.name) + '</b></td>' +
        '<td style="color:var(--text-muted);font-size:12.5px;">' + esc(w.statusNote || '-') + '</td>' +
        '<td>' + alertBadge(w.alertLevel, w.alertText) + '</td>' +
        '<td>' +
          ((w.relatedEvents && w.relatedEvents.length)
            ? '<ul class="event-list">' + w.relatedEvents.map(ev => {
                const cls = ev.level === 'danger' ? 'badge-danger' : ev.level === 'warning' ? 'badge-warn' : ev.level === 'info' ? 'badge-info' : 'badge-neutral';
                return '<li><span class="badge ' + cls + '">' + esc(ev.badge) + '</span><span class="date-cell">' + esc(ev.date || '') + '</span><a href="' + esc(ev.url) + '" target="_blank" rel="noopener">' + esc(ev.title) + ' ↗</a></li>';
              }).join('') + '</ul>'
            : '<span style="color:var(--text-light);font-size:12.5px;">近期未发现修订/废止动态</span>') +
        '</td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('wlPager', state.wlPage, totalPages, p => { state.wlPage = p; renderWatchlist(); }, list.length);
}

function exportWatchlistCsv() {
  const list = getFilteredWatchlist();
  downloadCsv(
    '核心关注标准台账预警.csv',
    ['所属大类', '标准号', '名称', '备注', '预警状态', '最新官方动态'],
    list.map(w => [w.fiveCat || w.category, w.code, w.name, w.statusNote, w.alertText, (w.relatedEvents || []).map(e => '[' + e.badge + ' ' + e.date + '] ' + e.title).join(' ; ')])
  );
}

/* ==================== TAB 5: 数据源与更新日志 ==================== */
function renderHistoryLog() {
  const logs = (DATA.historyLog || []).slice().reverse();
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(logs.length / pageSize));
  if (state.logPage > totalPages) state.logPage = totalPages;
  const slice = logs.slice((state.logPage - 1) * pageSize, state.logPage * pageSize);

  const metaEl = document.getElementById('historyLogMeta');
  if (metaEl) metaEl.textContent = '共记录最近 ' + logs.length + ' 次同步（每页 ' + pageSize + ' 条）';

  if (!slice.length) {
    document.getElementById('historyLogTable').innerHTML = '<div class="empty-state">暂无运行日志</div>';
  } else {
    document.getElementById('historyLogTable').innerHTML =
      '<table><thead><tr><th>同步时间</th><th>国家库</th><th>征求意见</th><th>地方标准(31省)</th><th>废止替代</th><th>本次新增</th><th>状态变更</th><th>耗时</th></tr></thead><tbody>' +
      slice.map(h =>
        '<tr><td class="date-cell">' + esc(h.timeLocal) + '</td><td>' + h.nationalCount + '</td><td>' + h.consultCount + '</td><td>' + h.localCount + '</td><td>' + h.replacementCount + '</td><td>' + (h.newTotal > 0 ? '<span class="badge badge-ok">+' + h.newTotal + '</span>' : '0') + '</td><td>' + (h.statusChanged > 0 ? '<span class="badge badge-warn">' + h.statusChanged + '</span>' : '0') + '</td><td class="date-cell">' + ((h.durationMs || 0) / 1000).toFixed(1) + 's</td></tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('historyLogPager', state.logPage, totalPages, p => { state.logPage = p; renderHistoryLog(); }, logs.length);
}

function renderSourcesAndLogs() {
  document.getElementById('sourceHealthTable').innerHTML =
    '<table><thead><tr><th>数据源</th><th>状态</th><th>采集条数</th><th>耗时</th><th>官方源地址</th></tr></thead><tbody>' +
    (DATA.sourceStats || []).map(s =>
      '<tr><td><b>' + esc(s.source) + '</b></td><td>' + (s.ok ? '<span class="badge badge-ok">正常</span>' : '<span class="badge badge-danger">失败: ' + esc(s.error) + '</span>') + '</td><td class="date-cell">' + s.count + '</td><td class="date-cell">' + s.ms + ' ms</td><td><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + ' ↗</a></td></tr>'
    ).join('') +
    '</tbody></table>';

  renderHistoryLog();

  const portals = [
    ['生态环境部 · 生态环境标准总栏目', '国家生态环境标准发布、文本、解读、征求意见总入口', 'https://www.mee.gov.cn/ywgz/fgbz/bz/'],
    ['生态环境部 · 标准发布公告', '新标准发布公告及替代/废止旧标准官方声明', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzfb/'],
    ['生态环境部 · 标准征求意见专栏', '国家生态环境标准征求意见稿与编制说明', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzzqyj/'],
    ['生态环境部 · 综合意见征集', '法规规章、监控标记规则等公开征求意见', 'https://www.mee.gov.cn/hdjl/yjzj/'],
    ['生态环境部 · 环境监测方法与规范文本库', 'HJ 监测分析方法与自动/手工监测规范全文', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/'],
    ['生态环境部 · 大气环境质量标准', '环境空气质量及大气保护标准文本', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/dqhjbh/dqhjzlbz/'],
    ['生态环境部 · 水环境质量标准', '地表水、饮用水水源地等水环境质量标准文本', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/shjbh/shjzlbz/'],
    ['全国地方标准信息服务平台（国标委）', '全国31省地方标准现行/即将实施/废止权威查询', 'https://dbba.sacinfo.org.cn/'],
    ['国家法律法规数据库（全国人大）', '国家法律、行政法规权威文本', 'https://flk.npc.gov.cn/'],
    ['中国环境监测总站', '环境监测技术规范与质控工作动态', 'https://www.cnemc.cn/'],
  ];
  document.getElementById('officialPortalsTable').innerHTML =
    '<table><thead><tr><th>官方平台</th><th>用途说明</th><th>直达网址</th></tr></thead><tbody>' +
    portals.map(p => '<tr><td><b>' + esc(p[0]) + '</b></td><td>' + esc(p[1]) + '</td><td><a href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + esc(p[2]) + ' ↗</a></td></tr>').join('') +
    '</tbody></table>';

  document.getElementById('portalModalBody').innerHTML =
    '<table><thead><tr><th>区域</th><th>省/市/自治区</th><th>标准号前缀</th><th>省级生态环境厅（局）官网</th></tr></thead><tbody>' +
    DATA.provinces.map(p => '<tr><td>' + esc(p.region) + '</td><td><b>' + esc(p.name) + '</b></td><td>' + codePill(p.dbPrefix) + '</td><td><a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.url) + ' ↗</a></td></tr>').join('') +
    '</tbody></table>';
}

/* ===== 分页器与下拉框初始化 ===== */
function renderPager(elId, page, totalPages, onGo, totalCount) {
  const el = document.getElementById(elId);
  if (!el) return;
  const countPrefix = typeof totalCount === 'number' ? '共 <b>' + totalCount + '</b> 条 · ' : '';
  if (totalPages <= 1) { el.innerHTML = '<span>' + countPrefix + '第 1 / 1 页</span>'; return; }
  el.innerHTML =
    '<span>' + countPrefix + '第 <b>' + page + '</b> / ' + totalPages + ' 页</span>' +
    '<div class="pager-btns">' +
      '<button class="btn" ' + (page <= 1 ? 'disabled' : '') + ' id="' + elId + '-first">首页</button>' +
      '<button class="btn" ' + (page <= 1 ? 'disabled' : '') + ' id="' + elId + '-prev">上一页</button>' +
      '<button class="btn" ' + (page >= totalPages ? 'disabled' : '') + ' id="' + elId + '-next">下一页</button>' +
      '<button class="btn" ' + (page >= totalPages ? 'disabled' : '') + ' id="' + elId + '-last">末页</button>' +
    '</div>';
  document.getElementById(elId + '-first').onclick = () => onGo(1);
  document.getElementById(elId + '-prev').onclick = () => onGo(Math.max(1, page - 1));
  document.getElementById(elId + '-next').onclick = () => onGo(Math.min(totalPages, page + 1));
  document.getElementById(elId + '-last').onclick = () => onGo(totalPages);
}

function initDropdowns() {
  for (const id of ['natCat', 'locCat']) {
    const sel = document.getElementById(id);
    for (const c of DATA.categories) {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.label;
      sel.appendChild(opt);
    }
  }
  const natSections = [...new Set(DATA.national.map(x => x.section).filter(Boolean))];
  const natSel = document.getElementById('natSection');
  for (const s of natSections) {
    const opt = document.createElement('option');
    opt.value = s; opt.textContent = s;
    natSel.appendChild(opt);
  }
  const years = [...new Set(DATA.localStandards.map(x => (x.issueDate || '').slice(0, 4)).filter(y => /^20\\d{2}$/.test(y)))].sort().reverse();
  const yrSel = document.getElementById('locYear');
  for (const y of years) {
    const opt = document.createElement('option');
    opt.value = y; opt.textContent = y + '年';
    yrSel.appendChild(opt);
  }
  const wlCats = [...new Set(DATA.watchlist.map(x => x.fiveCat).filter(Boolean))];
  const wlSel = document.getElementById('wlFiveCat');
  for (const c of wlCats) {
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    wlSel.appendChild(opt);
  }
}

/* ===== 启动渲染 ===== */
function startNextUpdateCountdown() {
  const clockEl = document.getElementById('countdownClock');
  const pillEl = document.getElementById('nextUpdateCountdown');
  if (!clockEl) return;
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    // 严格按北京时间 (UTC+8) 计算距离下一个 08:17:00（主触发，08:47 防漏补触发）的剩余时间
    const nowUtcMs = Date.now();
    const bjOffsetMs = 8 * 3600 * 1000;
    const bjNow = new Date(nowUtcMs + bjOffsetMs);
    const y = bjNow.getUTCFullYear();
    const mo = bjNow.getUTCMonth();
    const d = bjNow.getUTCDate();
    const h = bjNow.getUTCHours();
    const mi = bjNow.getUTCMinutes();
    const todayBjStr = y + '-' + pad(mo + 1) + '-' + pad(d);
    const lastSyncStr = String((DATA.meta && DATA.meta.generatedAtLocal) || '').slice(0, 10);

    // 若正处于 08:17~08:20 或 08:47~08:50 且当天尚未完成同步，显示正在更新提示
    if (h === 8 && ((mi >= 17 && mi < 20) || (mi >= 47 && mi < 50)) && lastSyncStr !== todayBjStr) {
      clockEl.textContent = '云端自动同步中…';
      return;
    }

    let targetUtcMs = Date.UTC(y, mo, d, 8, 17, 0) - bjOffsetMs;
    if (nowUtcMs >= targetUtcMs) {
      targetUtcMs += 24 * 3600 * 1000;
    }
    const diffSec = Math.max(0, Math.floor((targetUtcMs - nowUtcMs) / 1000));
    const hh = Math.floor(diffSec / 3600);
    const mm = Math.floor((diffSec % 3600) / 60);
    const ss = diffSec % 60;
    clockEl.textContent = pad(hh) + '时 ' + pad(mm) + '分 ' + pad(ss) + '秒';
    if (pillEl) {
      const targetBj = new Date(targetUtcMs + bjOffsetMs);
      pillEl.title = '下次自动更新预计时间：北京时间 ' +
        targetBj.getUTCFullYear() + '-' + pad(targetBj.getUTCMonth() + 1) + '-' + pad(targetBj.getUTCDate()) +
        ' 08:17（08:47 设防漏补触发）';
    }
  };
  tick();
  setInterval(tick, 1000);
}

initDropdowns();
initTop();
startNextUpdateCountdown();
renderCatGrid();
renderActiveCategoryPanel();
renderNational();
renderProvinceGrid();
renderLocal();
renderMeeFilings();
renderWatchlist();
renderSourcesAndLogs();
</script>
</body>
</html>`;
}
