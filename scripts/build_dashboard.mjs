/**
 * 生成完全独立、离线可浏览的单文件静态 HTML 看板
 * 无任何外部 CDN 依赖，数据直接内嵌，打开即用，可直接发给同事查阅
 */
export function buildDashboardHtml(payload) {
  // 安全转义 </script> 避免破坏 HTML 内联脚本
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="污染源环境监测法律法规、国家生态环境标准、征求意见稿、废止替代与全国31省地方标准自动追踪看板" />
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%230f766e'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-size='34' fill='white'>🌿</text></svg>" />
<title>污染源环境监测法律法规与标准规范监控看板</title>
<style>
  :root {
    --bg: #f3f6f5;
    --surface: #ffffff;
    --surface-soft: #f8faf9;
    --border: #dde5e2;
    --border-strong: #c4d1cc;
    --text: #152420;
    --text-muted: #526660;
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
    margin: 0;
    padding: 0;
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    font-size: 14px;
    line-height: 1.5;
  }
  a { color: var(--primary); text-decoration: none; }
  a:hover { text-decoration: underline; }

  /* 顶部栏 */
  .topbar {
    background: linear-gradient(135deg, #0b2924 0%, #11443c 55%, #145b51 100%);
    color: #fff;
    padding: 18px 24px;
    box-shadow: 0 2px 10px rgba(11, 41, 36, 0.18);
  }
  .topbar-inner {
    max-width: 1480px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }
  .brand h1 {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.3px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .brand-badge {
    font-size: 11px;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.28);
    padding: 2px 8px;
    border-radius: 999px;
    color: #d1fae5;
  }
  .brand-sub {
    margin-top: 4px;
    font-size: 12.5px;
    color: rgba(255, 255, 255, 0.78);
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
  }
  .top-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .btn-top {
    background: rgba(255, 255, 255, 0.13);
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.25);
    padding: 7px 13px;
    border-radius: 7px;
    font-size: 13px;
    cursor: pointer;
    font-family: inherit;
    transition: background 0.15s;
  }
  .btn-top:hover { background: rgba(255, 255, 255, 0.22); }

  /* 主容器 */
  .container {
    max-width: 1480px;
    margin: 0 auto;
    padding: 18px 24px 48px;
  }

  /* KPI 统计卡片 */
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 18px;
  }
  @media (max-width: 1200px) { .kpi-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 680px) { .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .kpi-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 14px 16px;
    box-shadow: var(--shadow);
    cursor: pointer;
    transition: transform 0.12s, border-color 0.15s, box-shadow 0.15s;
    position: relative;
    overflow: hidden;
  }
  .kpi-card::before {
    content: "";
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 4px;
    background: var(--kpi-color, var(--primary));
  }
  .kpi-card:hover {
    transform: translateY(-2px);
    border-color: var(--kpi-color, var(--primary));
    box-shadow: 0 4px 12px rgba(15, 41, 34, 0.09);
  }
  .kpi-label { font-size: 12.5px; color: var(--text-muted); font-weight: 500; }
  .kpi-value { font-size: 26px; font-weight: 700; margin: 4px 0 2px; color: var(--text); font-variant-numeric: tabular-nums; }
  .kpi-sub { font-size: 11.5px; color: var(--text-light); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* 导航 Tabs */
  .tabs-bar {
    display: flex;
    gap: 6px;
    border-bottom: 2px solid var(--border);
    margin-bottom: 16px;
    overflow-x: auto;
    padding-bottom: 0;
  }
  .tab-btn {
    border: none;
    background: transparent;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-muted);
    cursor: pointer;
    border-bottom: 3px solid transparent;
    margin-bottom: -2px;
    white-space: nowrap;
    font-family: inherit;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: color 0.15s, border-color 0.15s;
  }
  .tab-btn:hover { color: var(--primary); }
  .tab-btn.active {
    color: var(--primary);
    border-bottom-color: var(--primary);
    background: rgba(15, 118, 110, 0.04);
    border-radius: 6px 6px 0 0;
  }
  .tab-count {
    font-size: 11.5px;
    font-weight: 600;
    background: #e7eeec;
    color: var(--text-muted);
    padding: 1px 7px;
    border-radius: 999px;
  }
  .tab-btn.active .tab-count {
    background: var(--primary-soft);
    color: var(--primary);
  }

  .tab-panel { display: none; }
  .tab-panel.active { display: block; }

  /* 通用卡片与筛选栏 */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    margin-bottom: 16px;
    overflow: hidden;
  }
  .card-header {
    padding: 13px 18px;
    border-bottom: 1px solid var(--border);
    background: var(--surface-soft);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .card-title {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .card-body { padding: 16px 18px; }
  .card-body.no-pad { padding: 0; }

  .filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    padding: 12px 18px;
    background: #fafcfb;
    border-bottom: 1px solid var(--border);
  }
  .input, .select {
    height: 34px;
    padding: 0 10px;
    border: 1px solid var(--border-strong);
    border-radius: 6px;
    background: #fff;
    color: var(--text);
    font-size: 13px;
    font-family: inherit;
    outline: none;
  }
  .input:focus, .select:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(15, 118, 110, 0.14);
  }
  .input.search { min-width: 240px; flex: 1; max-width: 360px; }
  .check-label {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    color: var(--text-muted);
    cursor: pointer;
    user-select: none;
  }
  .btn {
    height: 34px;
    padding: 0 12px;
    border: 1px solid var(--border-strong);
    border-radius: 6px;
    background: #fff;
    color: var(--text);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    font-family: inherit;
  }
  .btn:hover { background: var(--surface-soft); border-color: var(--primary); color: var(--primary); }
  .btn-primary {
    background: var(--primary);
    color: #fff;
    border-color: var(--primary);
  }
  .btn-primary:hover { background: var(--primary-hover); color: #fff; }
  .result-meta {
    margin-left: auto;
    font-size: 12.5px;
    color: var(--text-muted);
  }

  /* 表格 */
  .table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
  @media (max-width: 768px) {
    .topbar { padding: 14px 14px; }
    .brand h1 { font-size: 16.5px; flex-wrap: wrap; }
    .container { padding: 12px 12px 36px; }
    .kpi-value { font-size: 22px; }
    .filter-bar { padding: 10px 12px; gap: 8px; }
    .input.search { min-width: 100%; max-width: none; }
    .select { flex: 1; min-width: 120px; }
    .result-meta { width: 100%; margin-left: 0; }
    .card-header { padding: 11px 14px; }
    .card-body { padding: 12px 14px; }
    th, td { padding: 8px 9px; font-size: 12.5px; }
    .region-grid { grid-template-columns: 1fr; }
    .tab-btn { padding: 9px 11px; font-size: 13px; }
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13.5px;
  }
  th {
    text-align: left;
    padding: 10px 12px;
    background: #f1f5f4;
    color: var(--text-muted);
    font-weight: 600;
    font-size: 12.5px;
    border-bottom: 1px solid var(--border);
    white-space: nowrap;
  }
  td {
    padding: 10px 12px;
    border-bottom: 1px solid #edf2f0;
    vertical-align: top;
  }
  tbody tr:hover { background: #f7fbfa; }
  .code-pill {
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    background: #edf3f2;
    color: #164e63;
    padding: 2px 7px;
    border-radius: 5px;
    display: inline-block;
    white-space: nowrap;
  }
  .code-pill.old {
    background: var(--danger-bg);
    color: var(--danger);
    text-decoration: line-through;
  }
  .code-pill.new {
    background: var(--success-bg);
    color: var(--success);
  }
  .date-cell {
    font-family: var(--mono);
    font-size: 12.5px;
    color: var(--text-muted);
    white-space: nowrap;
  }

  /* 状态徽章 & 领域标签 */
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }
  .badge-ok { background: var(--success-bg); color: var(--success); }
  .badge-info { background: var(--accent-soft); color: var(--accent); }
  .badge-warn { background: var(--warning-bg); color: var(--warning); }
  .badge-danger { background: var(--danger-bg); color: var(--danger); }
  .badge-neutral { background: #e8eeec; color: var(--text-muted); }

  .tag {
    display: inline-block;
    font-size: 11.5px;
    padding: 1px 6px;
    border-radius: 4px;
    background: #eff5f4;
    color: #2f554e;
    border: 1px solid #d7e5e1;
    margin: 2px 4px 2px 0;
    white-space: nowrap;
  }
  .tag.core {
    background: #e6f4f1;
    color: #0f766e;
    border-color: #99f6e4;
    font-weight: 600;
  }

  /* 分页 */
  .pager {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 18px;
    border-top: 1px solid var(--border);
    background: var(--surface-soft);
    font-size: 13px;
    color: var(--text-muted);
    flex-wrap: wrap;
    gap: 10px;
  }
  .pager-btns { display: flex; gap: 6px; align-items: center; }

  /* 地方标准：31省七大区矩阵 */
  .region-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
    gap: 10px;
  }
  .region-box {
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 10px 12px;
    background: #fbfdfc;
  }
  .region-title {
    font-size: 12px;
    font-weight: 700;
    color: var(--text-muted);
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
  }
  .prov-list { display: flex; flex-wrap: wrap; gap: 6px; }
  .prov-chip {
    border: 1px solid var(--border-strong);
    background: #fff;
    border-radius: 6px;
    padding: 4px 9px;
    font-size: 12.5px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: inherit;
    color: var(--text);
    transition: all 0.12s;
  }
  .prov-chip:hover { border-color: var(--primary); color: var(--primary); }
  .prov-chip.active {
    background: var(--primary);
    color: #fff;
    border-color: var(--primary);
  }
  .prov-chip .cnt {
    font-size: 11px;
    font-family: var(--mono);
    background: #edf2f0;
    color: var(--text-muted);
    padding: 0 5px;
    border-radius: 999px;
  }
  .prov-chip.active .cnt {
    background: rgba(255, 255, 255, 0.22);
    color: #fff;
  }
  .dot-upcoming {
    width: 6px; height: 6px; border-radius: 50%; background: var(--accent); display: inline-block;
  }
  .dot-abolished {
    width: 6px; height: 6px; border-radius: 50%; background: var(--danger); display: inline-block;
  }

  .prov-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    padding: 12px 16px;
    background: var(--primary-soft);
    border: 1px solid #b5dfd7;
    border-radius: 8px;
    margin-top: 12px;
  }

  /* 提示框与空状态 */
  .notice-box {
    padding: 12px 16px;
    border-radius: 8px;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    color: #1e3a8a;
    font-size: 13px;
    margin-bottom: 14px;
  }
  .notice-box.diff-ok {
    background: #f0fdf4;
    border-color: #bbf7d0;
    color: #14532d;
  }
  .empty-state {
    padding: 36px 20px;
    text-align: center;
    color: var(--text-light);
  }

  /* 台账事件列表 */
  .event-list { list-style: none; margin: 0; padding: 0; }
  .event-list li {
    margin-bottom: 5px;
    font-size: 12.5px;
    display: flex;
    align-items: baseline;
    gap: 6px;
    flex-wrap: wrap;
  }
  .event-list li:last-child { margin-bottom: 0; }

  /* 弹窗 */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.48);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 999;
    padding: 16px;
  }
  .modal-backdrop.open { display: flex; }
  .modal {
    background: #fff;
    border-radius: 12px;
    max-width: 640px;
    width: 100%;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    overflow: hidden;
  }
  .modal-head {
    padding: 14px 18px;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 700;
  }
  .modal-body { padding: 16px 18px; font-size: 13.5px; line-height: 1.7; }
  .modal-body code {
    font-family: var(--mono);
    background: #f1f5f4;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 12.5px;
  }
</style>
</head>
<body>

<header class="topbar">
  <div class="topbar-inner">
    <div class="brand">
      <h1>
        污染源环境监测 · 法规标准监控看板
        <span class="brand-badge">每日自动更新 · 全国31省覆盖</span>
      </h1>
      <div class="brand-sub" id="topMeta">正在加载数据...</div>
    </div>
    <div class="top-actions">
      <button class="btn-top" onclick="openHelpModal()">更新说明与使用帮助</button>
      <button class="btn-top" onclick="switchTab('sources')">官方网址与更新日志</button>
    </div>
  </div>
</header>

<main class="container">
  <!-- KPI 概览卡片 -->
  <section class="kpi-grid" id="kpiGrid"></section>

  <!-- 主导航 Tabs -->
  <nav class="tabs-bar" id="tabsBar">
    <button class="tab-btn active" data-tab="diff" onclick="switchTab('diff')">
      动态变更与废止替代 <span class="tab-count" id="cnt-diff">0</span>
    </button>
    <button class="tab-btn" data-tab="consult" onclick="switchTab('consult')">
      征求意见稿追踪 <span class="tab-count" id="cnt-consult">0</span>
    </button>
    <button class="tab-btn" data-tab="national" onclick="switchTab('national')">
      国家标准与法规库 <span class="tab-count" id="cnt-national">0</span>
    </button>
    <button class="tab-btn" data-tab="local" onclick="switchTab('local')">
      全国地方标准专区（31省） <span class="tab-count" id="cnt-local">0</span>
    </button>
    <button class="tab-btn" data-tab="watchlist" onclick="switchTab('watchlist')">
      核心标准台账预警 <span class="tab-count" id="cnt-watchlist">0</span>
    </button>
    <button class="tab-btn" data-tab="sources" onclick="switchTab('sources')">
      数据源与更新日志
    </button>
  </nav>

  <!-- TAB 1: 动态变更与废止替代 -->
  <section class="tab-panel active" id="panel-diff">
    <div id="diffBanner"></div>

    <div class="card" id="diffNewCard">
      <div class="card-header">
        <h2 class="card-title" id="diffNewTitle">本次刷新新增与状态变化</h2>
        <span style="font-size:12.5px;color:var(--text-muted);" id="diffNewSub"></span>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap" id="diffNewTable"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">国家标准废止与新旧替代对照表</h2>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <input class="input" id="repSearch" placeholder="搜索旧标准号 / 新标准号 / 名称..." oninput="renderReplacements()" />
          <button class="btn" onclick="exportReplacementsCsv()">导出对照表 CSV</button>
        </div>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap" id="repTable"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">全国地方标准「已废止」速览（前 25 条）</h2>
        <button class="btn" onclick="jumpToLocalAbolished()">前往地方标准专区查看全部已废止 →</button>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap" id="localAbolishedPreview"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: 征求意见稿追踪 -->
  <section class="tab-panel" id="panel-consult">
    <div class="card">
      <div class="filter-bar">
        <input class="input search" id="conSearch" placeholder="搜索征求意见稿名称、标准号..." oninput="state.conPage=1;renderConsult()" />
        <select class="select" id="conSection" onchange="state.conPage=1;renderConsult()">
          <option value="">全部征集栏目</option>
          <option value="标准征求意见">标准征求意见</option>
          <option value="综合意见征集">综合意见征集</option>
        </select>
        <select class="select" id="conTag" onchange="state.conPage=1;renderConsult()">
          <option value="">全部监测要素</option>
        </select>
        <label class="check-label">
          <input type="checkbox" id="conCoreOnly" onchange="state.conPage=1;renderConsult()" />
          仅看污染源/监测核心相关
        </label>
        <span class="result-meta" id="conMeta"></span>
      </div>
      <div class="table-wrap" id="conTable"></div>
      <div class="pager" id="conPager"></div>
    </div>
  </section>

  <!-- TAB 3: 国家标准与法规库 -->
  <section class="tab-panel" id="panel-national">
    <div class="card">
      <div class="filter-bar">
        <input class="input search" id="natSearch" placeholder="搜索标准号(如 HJ 212、GB 4287)、名称..." oninput="state.natPage=1;renderNational()" />
        <select class="select" id="natSection" onchange="state.natPage=1;renderNational()">
          <option value="">全部栏目</option>
        </select>
        <select class="select" id="natStatus" onchange="state.natPage=1;renderNational()">
          <option value="">全部状态</option>
          <option value="即将实施">即将实施</option>
          <option value="现行">现行</option>
        </select>
        <select class="select" id="natTag" onchange="state.natPage=1;renderNational()">
          <option value="">全部要素</option>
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

  <!-- TAB 4: 全国地方标准专区（独立模块） -->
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
          <button class="btn" id="btnAllProv" onclick="selectProvince('')">查看全国（全部31省）</button>
          <button class="btn" onclick="toggleProvPortalModal()">31省生态环境厅官网速查</button>
        </div>
      </div>
      <div class="card-body">
        <div class="region-grid" id="regionGrid"></div>
        <div class="prov-banner" id="provBanner"></div>
      </div>
    </div>

    <div class="card">
      <div class="filter-bar">
        <input class="input search" id="locSearch" placeholder="搜索地方标准号(如 DB44、DB11)、名称..." oninput="state.locPage=1;renderLocal()" />
        <select class="select" id="locStatus" onchange="state.locPage=1;renderLocal()">
          <option value="">全部状态</option>
          <option value="现行">现行</option>
          <option value="即将实施">即将实施</option>
          <option value="已废止">已废止</option>
        </select>
        <select class="select" id="locTag" onchange="state.locPage=1;renderLocal()">
          <option value="">全部要素</option>
        </select>
        <select class="select" id="locYear" onchange="state.locPage=1;renderLocal()">
          <option value="">全部发布年份</option>
        </select>
        <select class="select" id="locSort" onchange="state.locPage=1;renderLocal()">
          <option value="issue">按发布日期倒序</option>
          <option value="impl">按实施日期倒序</option>
          <option value="record">按备案日期倒序</option>
        </select>
        <button class="btn" onclick="exportLocalCsv()">导出当前列表 CSV</button>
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
        <div class="table-wrap" id="meeFilingTable"></div>
      </div>
    </div>
  </section>

  <!-- TAB 5: 核心标准台账预警 -->
  <section class="tab-panel" id="panel-watchlist">
    <div class="notice-box">
      本台账读取自项目目录下的 <code>config/watchlist.json</code>，每次运行更新脚本会自动对照最新国家发布公告、标准修改单、废止替代清单和征求意见稿，实时标出修订或废止预警。你可以直接编辑该 JSON 文件增删你单位重点关注的标准。
    </div>
    <div class="card">
      <div class="filter-bar">
        <input class="input search" id="wlSearch" placeholder="搜索标准号、名称、类别..." oninput="renderWatchlist()" />
        <select class="select" id="wlAlert" onchange="renderWatchlist()">
          <option value="">全部预警状态</option>
          <option value="danger">已废止/被替代</option>
          <option value="warning">有修订征求意见/修改单</option>
          <option value="info">新版本即将实施</option>
          <option value="synced">已匹配官方现行记录</option>
          <option value="normal">暂无变更预警</option>
        </select>
        <select class="select" id="wlCategory" onchange="renderWatchlist()">
          <option value="">全部业务分类</option>
        </select>
        <button class="btn" onclick="exportWatchlistCsv()">导出台账 CSV</button>
        <span class="result-meta" id="wlMeta"></span>
      </div>
      <div class="table-wrap" id="wlTable"></div>
    </div>
  </section>

  <!-- TAB 6: 数据源与更新日志 -->
  <section class="tab-panel" id="panel-sources">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">本次数据抓取源健康状态</h2>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap" id="sourceHealthTable"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">历史更新运行日志</h2>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap" id="historyLogTable"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">污染源环境监测官方权威发布与查询入口汇总</h2>
      </div>
      <div class="card-body no-pad">
        <div class="table-wrap" id="officialPortalsTable"></div>
      </div>
    </div>
  </section>
</main>

<!-- 帮助弹窗 -->
<div class="modal-backdrop" id="helpModal" onclick="if(event.target===this)closeModal('helpModal')">
  <div class="modal">
    <div class="modal-head">
      <span>关于数据自动更新与使用说明</span>
      <button class="btn" onclick="closeModal('helpModal')" style="height:28px;">关闭</button>
    </div>
    <div class="modal-body">
      <p><b>1. 每日自动更新（在线版）</b><br/>
      本看板托管于 GitHub Pages，后台通过 GitHub Actions 每天北京时间 <b>08:30</b> 自动联网抓取生态环境部与全国 31 省地方标准最新数据并重新发布，电脑和手机直接打开网址即可看到最新结果。</p>
      <p><b>2. 管理员手动触发立即刷新</b><br/>
      管理员可在 GitHub 仓库的 <b>Actions → 更新污染源标准规范看板 → Run workflow</b> 一键立即刷新；或在本地电脑双击运行 <code>本地更新并推送在线看板.bat</code>，约 20 秒同步上线。</p>
      <p><b>3. 变更对比（Diff）与台账预警</b><br/>
      系统会自动与上一次快照比对，标出<b>新增发布、新征求意见稿、废止/被替代标准</b>；同时支持点击任意列表右上角按钮导出 CSV 表格用于日常台账管理。</p>
      <p><b>4. 自定义重点关注台账</b><br/>
      修改仓库中的 <code>config/watchlist.json</code> 并提交后，看板会自动重新构建并更新重点标准预警。</p>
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

const state = {
  tab: 'diff',
  conPage: 1,
  natPage: 1,
  locPage: 1,
  pageSize: 25,
  selectedProvince: '',
};

const TAG_LIST = ['在线/自动监测', '自行监测/排污许可', '废气/大气', '废水/水质', '土壤/地下水', '固废/危废', '噪声/辐射', '法律法规', '综合/其他'];
const REGIONS = ['华北', '东北', '华东', '华中', '华南', '西南', '西北'];

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function statusBadge(status) {
  if (status === '已废止') return '<span class="badge badge-danger">已废止</span>';
  if (status === '即将实施') return '<span class="badge badge-info">即将实施</span>';
  if (status === '征求意见中') return '<span class="badge badge-warn">征求意见中</span>';
  if (status === '现行') return '<span class="badge badge-ok">现行</span>';
  return '<span class="badge badge-neutral">' + esc(status || '-') + '</span>';
}

function renderTags(tags) {
  return (tags || []).map(t => {
    const cls = (t === '在线/自动监测' || t === '自行监测/排污许可') ? 'tag core' : 'tag';
    return '<span class="' + cls + '">' + esc(t) + '</span>';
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

function jumpToLocalAbolished() {
  state.selectedProvince = '';
  document.getElementById('locStatus').value = '已废止';
  state.locPage = 1;
  renderProvinceGrid();
  renderLocal();
  switchTab('local');
}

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

/* ===== 顶部与 KPI 渲染 ===== */
function initTopAndKpi() {
  const m = DATA.meta || {};
  const diff = DATA.diff || {};
  const natUpcoming = DATA.national.filter(x => x.status === '即将实施').length;
  const locUpcoming = DATA.localStandards.filter(x => x.status === '即将实施').length;
  const locAbolished = DATA.localStandards.filter(x => x.status === '已废止').length;
  const wlAlerts = DATA.watchlist.filter(x => x.alertLevel === 'danger' || x.alertLevel === 'warning').length;
  const provCovered = new Set(DATA.localStandards.map(x => x.province).filter(p => p && p !== '其他/跨省')).size;

  const recent90Cutoff = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
  const recent90Count =
    DATA.national.filter(x => (x.publishDate || x.implDate || '') >= recent90Cutoff).length +
    DATA.consultations.filter(x => (x.date || '') >= recent90Cutoff).length +
    DATA.localStandards.filter(x => (x.issueDate || '') >= recent90Cutoff).length;

  document.getElementById('topMeta').innerHTML =
    '<span>上次同步：<b>' + esc(m.generatedAtLocal || m.generatedAt) + '</b></span>' +
    '<span>总收录：<b>' + (DATA.national.length + DATA.consultations.length + DATA.localStandards.length) + '</b> 条</span>' +
    '<span>地方标准已覆盖：<b>' + provCovered + ' / 31</b> 省市区</span>' +
    '<span>耗时：' + ((m.durationMs || 0) / 1000).toFixed(1) + 's</span>';

  const diffNumber = diff.isFirstRun ? recent90Count : (diff.summary?.totalNew || 0) + (diff.summary?.statusChanged || 0);
  const diffLabel = diff.isFirstRun ? '近90天最新动态' : '本次刷新新增/变更';
  const diffSub = diff.isFirstRun
    ? '首次建库基线，下次刷新启用Diff'
    : ('新增 ' + (diff.summary?.totalNew || 0) + ' · 状态变更 ' + (diff.summary?.statusChanged || 0));

  const kpis = [
    {
      label: diffLabel,
      value: diffNumber,
      sub: diffSub,
      color: '#0f766e',
      click: () => switchTab('diff'),
    },
    {
      label: '征求意见稿追踪',
      value: DATA.consultations.length,
      sub: '核心污染源相关 ' + DATA.consultations.filter(x => x.isPollutionCore).length + ' 条',
      color: '#d97706',
      click: () => switchTab('consult'),
    },
    {
      label: '即将实施标准',
      value: natUpcoming + locUpcoming,
      sub: '国家 ' + natUpcoming + ' 项 · 地方 ' + locUpcoming + ' 项',
      color: '#0284c7',
      click: () => { document.getElementById('natStatus').value = '即将实施'; state.natPage = 1; renderNational(); switchTab('national'); },
    },
    {
      label: '已识别废止 / 替代',
      value: DATA.replacements.length + locAbolished,
      sub: '国家替代 ' + DATA.replacements.length + ' · 地方废止 ' + locAbolished,
      color: '#dc2626',
      click: () => switchTab('diff'),
    },
    {
      label: '核心台账预警',
      value: wlAlerts,
      sub: '共盯防 ' + DATA.watchlist.length + ' 项核心法规标准',
      color: '#ea580c',
      click: () => switchTab('watchlist'),
    },
    {
      label: '全国地方标准',
      value: DATA.localStandards.length,
      sub: '已覆盖 ' + provCovered + ' 个省/自治区/直辖市',
      color: '#059669',
      click: () => switchTab('local'),
    },
  ];

  const grid = document.getElementById('kpiGrid');
  grid.innerHTML = '';
  for (const k of kpis) {
    const el = document.createElement('div');
    el.className = 'kpi-card';
    el.style.setProperty('--kpi-color', k.color);
    el.innerHTML =
      '<div class="kpi-label">' + esc(k.label) + '</div>' +
      '<div class="kpi-value">' + k.value + '</div>' +
      '<div class="kpi-sub">' + esc(k.sub) + '</div>';
    el.onclick = k.click;
    grid.appendChild(el);
  }

  document.getElementById('cnt-diff').textContent = DATA.replacements.length;
  document.getElementById('cnt-consult').textContent = DATA.consultations.length;
  document.getElementById('cnt-national').textContent = DATA.national.length;
  document.getElementById('cnt-local').textContent = DATA.localStandards.length;
  document.getElementById('cnt-watchlist').textContent = wlAlerts > 0 ? (wlAlerts + ' 预警') : DATA.watchlist.length;
}

/* ===== TAB 1: Diff & 废止替代 ===== */
function renderDiffTab() {
  const diff = DATA.diff || {};
  const banner = document.getElementById('diffBanner');
  if (diff.isFirstRun) {
    banner.innerHTML =
      '<div class="notice-box">📌 <b>首次采集基线已建立：</b>当前已保存全量本地快照（<code>data/latest.json</code>）。以后每次双击 <code>一键更新并打开看板.bat</code> 时，系统会自动对比新旧快照，在本区域第一时间高亮标出<b>新增发布的标准、新增征求意见稿、状态由现行变为废止</b>的条目。下方先为你展示近期最新发布的国家与地方动态。</div>';
    document.getElementById('diffNewTitle').textContent = '近期最新动态速览（最近发布前 20 条）';
    document.getElementById('diffNewSub').textContent = '含国家公告、征求意见稿与全国地方标准';
    const recent = [
      ...DATA.consultations.slice(0, 8).map(x => ({ scope: '征求意见', code: (x.codes || [])[0] || '-', title: x.title, date: x.date, status: '征求意见中', url: x.url })),
      ...DATA.national.filter(x => x.section === '国家标准发布公告').slice(0, 8).map(x => ({ scope: '国家发布', code: x.code || '-', title: x.title, date: x.publishDate || x.implDate, status: x.status, url: x.url })),
      ...DATA.localStandards.slice(0, 8).map(x => ({ scope: '地方·' + x.province, code: x.code, title: x.title, date: x.issueDate || x.implDate, status: x.status, url: x.url })),
    ].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 20);
    renderSimpleDiffTable(recent);
  } else {
    const totalChanges = (diff.summary?.totalNew || 0) + (diff.summary?.statusChanged || 0);
    if (totalChanges === 0) {
      banner.innerHTML =
        '<div class="notice-box diff-ok">✅ <b>对比上次同步（' + esc(diff.previousSyncTime) + '）：</b>暂无新增标准或状态变化，所有监控源均已保持最新。</div>';
      document.getElementById('diffNewTable').innerHTML = '<div class="empty-state">相比上次快照无新增或状态变动。</div>';
    } else {
      banner.innerHTML =
        '<div class="notice-box diff-ok">🔔 <b>对比上次同步（' + esc(diff.previousSyncTime) + '）：</b>共捕获 <b>' + (diff.summary?.totalNew || 0) + '</b> 条新增、<b>' + (diff.summary?.statusChanged || 0) + '</b> 条状态变更、<b>' + (diff.summary?.newlyAbolished || 0) + '</b> 条新增废止/替代！</div>';
      const rows = [
        ...(diff.statusChanges || []).map(x => ({ scope: '状态变更 · ' + x.scope, code: x.code || '-', title: x.title + '（' + x.oldStatus + ' → ' + x.newStatus + '）', date: DATA.meta.generatedAt.slice(0, 10), status: x.newStatus, url: x.url })),
        ...(diff.newConsultations || []).map(x => ({ scope: '新增征求意见', code: (x.codes || [])[0] || '-', title: x.title, date: x.date, status: '征求意见中', url: x.url })),
        ...(diff.newNational || []).map(x => ({ scope: '新增国家标准/法规', code: x.code || '-', title: x.title, date: x.publishDate || x.implDate, status: x.status, url: x.url })),
        ...(diff.newLocal || []).map(x => ({ scope: '新增地方·' + x.province, code: x.code, title: x.title, date: x.issueDate || x.implDate, status: x.status, url: x.url })),
      ];
      renderSimpleDiffTable(rows);
    }
  }
  renderReplacements();
  renderLocalAbolishedPreview();
}

function renderSimpleDiffTable(rows) {
  if (!rows.length) {
    document.getElementById('diffNewTable').innerHTML = '<div class="empty-state">暂无记录</div>';
    return;
  }
  document.getElementById('diffNewTable').innerHTML =
    '<table><thead><tr><th>类型/来源</th><th>标准号</th><th>名称/标题</th><th>状态</th><th>日期</th><th>原文</th></tr></thead><tbody>' +
    rows.map(r =>
      '<tr>' +
      '<td><span class="tag core">' + esc(r.scope) + '</span></td>' +
      '<td>' + (r.code && r.code !== '-' ? '<span class="code-pill">' + esc(r.code) + '</span>' : '<span style="color:var(--text-light)">-</span>') + '</td>' +
      '<td>' + esc(r.title) + '</td>' +
      '<td>' + statusBadge(r.status) + '</td>' +
      '<td class="date-cell">' + esc(r.date || '-') + '</td>' +
      '<td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">查看 ↗</a></td>' +
      '</tr>'
    ).join('') +
    '</tbody></table>';
}

function getFilteredReplacements() {
  const kw = (document.getElementById('repSearch').value || '').trim().toLowerCase();
  return DATA.replacements.filter(r => {
    if (!kw) return true;
    return (r.oldCode + ' ' + r.newCode + ' ' + r.oldName + ' ' + r.newName + ' ' + r.sourceTitle).toLowerCase().includes(kw);
  });
}

function renderReplacements() {
  const list = getFilteredReplacements();
  if (!list.length) {
    document.getElementById('repTable').innerHTML = '<div class="empty-state">未匹配到废止或替代记录</div>';
    return;
  }
  document.getElementById('repTable').innerHTML =
    '<table><thead><tr><th>旧标准号（已废止/被代替）</th><th>替代关系</th><th>新标准号</th><th>标准名称</th><th>生效/废止日期</th><th>官方依据</th></tr></thead><tbody>' +
    list.map(r =>
      '<tr>' +
      '<td><span class="code-pill old">' + esc(r.oldCode) + '</span></td>' +
      '<td><span class="badge badge-danger">' + esc(r.replaceType || '废止/被代替') + '</span></td>' +
      '<td><span class="code-pill new">' + esc(r.newCode) + '</span></td>' +
      '<td>' + esc(r.oldName || r.newName) + '</td>' +
      '<td class="date-cell">' + esc(r.effectiveDate || '-') + '</td>' +
      '<td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">公告/文本 ↗</a></td>' +
      '</tr>'
    ).join('') +
    '</tbody></table>';
}

function exportReplacementsCsv() {
  const list = getFilteredReplacements();
  downloadCsv(
    '国家标准废止与替代对照表.csv',
    ['旧标准号', '替代类型', '新标准号', '标准名称', '生效/废止日期', '官方链接'],
    list.map(r => [r.oldCode, r.replaceType, r.newCode, r.oldName || r.newName, r.effectiveDate, r.url])
  );
}

function renderLocalAbolishedPreview() {
  const list = DATA.localStandards.filter(x => x.status === '已废止').slice(0, 25);
  if (!list.length) {
    document.getElementById('localAbolishedPreview').innerHTML = '<div class="empty-state">暂未收录地方已废止标准</div>';
    return;
  }
  document.getElementById('localAbolishedPreview').innerHTML =
    '<table><thead><tr><th>省份</th><th>地方标准号</th><th>标准名称</th><th>状态</th><th>原发布日期</th><th>详情</th></tr></thead><tbody>' +
    list.map(r =>
      '<tr>' +
      '<td><span class="tag">' + esc(r.province) + '</span></td>' +
      '<td><span class="code-pill old">' + esc(r.code) + '</span></td>' +
      '<td>' + esc(r.title) + '</td>' +
      '<td>' + statusBadge(r.status) + '</td>' +
      '<td class="date-cell">' + esc(r.issueDate || '-') + '</td>' +
      '<td><a href="' + esc(r.url) + '" target="_blank" rel="noopener">官方详情 ↗</a></td>' +
      '</tr>'
    ).join('') +
    '</tbody></table>';
}

/* ===== TAB 2: 征求意见稿 ===== */
function renderConsult() {
  const kw = (document.getElementById('conSearch').value || '').trim().toLowerCase();
  const sec = document.getElementById('conSection').value;
  const tag = document.getElementById('conTag').value;
  const coreOnly = document.getElementById('conCoreOnly').checked;

  const filtered = DATA.consultations.filter(x => {
    if (sec && x.section !== sec) return false;
    if (tag && !(x.tags || []).includes(tag)) return false;
    if (coreOnly && !x.isPollutionCore) return false;
    if (kw && !(x.title + ' ' + (x.codes || []).join(' ')).toLowerCase().includes(kw)) return false;
    return true;
  });

  document.getElementById('conMeta').textContent = '共 ' + filtered.length + ' 条征求意见稿';
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  if (state.conPage > totalPages) state.conPage = totalPages;
  const slice = filtered.slice((state.conPage - 1) * state.pageSize, state.conPage * state.pageSize);

  if (!slice.length) {
    document.getElementById('conTable').innerHTML = '<div class="empty-state">无匹配的征求意见稿</div>';
  } else {
    document.getElementById('conTable').innerHTML =
      '<table><thead><tr><th>发布日期</th><th>栏目</th><th>征求意见稿标题</th><th>涉及要素</th><th>状态</th><th>原文</th></tr></thead><tbody>' +
      slice.map(x =>
        '<tr>' +
        '<td class="date-cell">' + esc(x.date) + '</td>' +
        '<td><span class="tag">' + esc(x.section) + '</span></td>' +
        '<td>' +
          (x.isPollutionCore ? '<span class="badge badge-warn" style="margin-right:6px;">污染源核心</span>' : '') +
          '<b>' + esc(x.title) + '</b>' +
          ((x.codes && x.codes.length) ? '<div style="margin-top:4px;">' + x.codes.map(c => '<span class="code-pill">' + esc(c) + '</span>').join(' ') + '</div>' : '') +
        '</td>' +
        '<td>' + renderTags(x.tags) + '</td>' +
        '<td>' + statusBadge(x.status) + '</td>' +
        '<td><a href="' + esc(x.url) + '" target="_blank" rel="noopener">查看原文 ↗</a></td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('conPager', state.conPage, totalPages, p => { state.conPage = p; renderConsult(); });
}

/* ===== TAB 3: 国家标准与法规库 ===== */
function getFilteredNational() {
  const kw = (document.getElementById('natSearch').value || '').trim().toLowerCase();
  const sec = document.getElementById('natSection').value;
  const st = document.getElementById('natStatus').value;
  const tag = document.getElementById('natTag').value;
  const hasRep = document.getElementById('natHasReplace').checked;

  return DATA.national.filter(x => {
    if (sec && x.section !== sec) return false;
    if (st && x.status !== st) return false;
    if (tag && !(x.tags || []).includes(tag)) return false;
    if (hasRep && !(x.replaces && x.replaces.length)) return false;
    if (kw && !(x.title + ' ' + (x.code || '') + ' ' + (x.replaces || []).join(' ') + ' ' + (x.docNo || '')).toLowerCase().includes(kw)) return false;
    return true;
  });
}

function renderNational() {
  const filtered = getFilteredNational();
  document.getElementById('natMeta').textContent = '共 ' + filtered.length + ' 条';
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  if (state.natPage > totalPages) state.natPage = totalPages;
  const slice = filtered.slice((state.natPage - 1) * state.pageSize, state.natPage * state.pageSize);

  if (!slice.length) {
    document.getElementById('natTable').innerHTML = '<div class="empty-state">无匹配的国家标准或法规</div>';
  } else {
    document.getElementById('natTable').innerHTML =
      '<table><thead><tr><th>栏目</th><th>标准号 / 文号</th><th>名称</th><th>状态</th><th>发布/实施日期</th><th>替代/废止旧标准</th><th>要素</th><th>原文</th></tr></thead><tbody>' +
      slice.map(x =>
        '<tr>' +
        '<td><span class="tag">' + esc(x.section) + '</span></td>' +
        '<td>' + (x.code ? '<span class="code-pill">' + esc(x.code) + '</span>' : (x.docNo ? '<span class="code-pill">' + esc(x.docNo) + '</span>' : '-')) + '</td>' +
        '<td>' + esc(x.title) + '</td>' +
        '<td>' + statusBadge(x.status) + '</td>' +
        '<td class="date-cell">' +
          (x.publishDate ? '发: ' + esc(x.publishDate) + '<br/>' : '') +
          (x.implDate ? '施: ' + esc(x.implDate) : (!x.publishDate ? '-' : '')) +
        '</td>' +
        '<td>' +
          ((x.replaces && x.replaces.length)
            ? x.replaces.map(c => '<span class="code-pill old" style="margin:2px 3px 2px 0;">' + esc(c) + '</span>').join('')
            : '<span style="color:var(--text-light)">-</span>') +
        '</td>' +
        '<td>' + renderTags(x.tags) + '</td>' +
        '<td><a href="' + esc(x.url) + '" target="_blank" rel="noopener">查看 ↗</a></td>' +
        '</tr>'
      ).join('') +
      '</tbody></table>';
  }
  renderPager('natPager', state.natPage, totalPages, p => { state.natPage = p; renderNational(); });
}

function exportNationalCsv() {
  const list = getFilteredNational();
  downloadCsv(
    '国家生态环境标准与法规清单.csv',
    ['栏目', '标准号', '名称', '状态', '发布日期', '实施日期', '替代旧标准', '要素', '链接'],
    list.map(x => [x.section, x.code, x.title, x.status, x.publishDate, x.implDate, (x.replaces || []).join('、'), (x.tags || []).join('、'), x.url])
  );
}

/* ===== TAB 4: 全国地方标准专区（独立模块） ===== */
function getProvStats() {
  const stats = {};
  for (const p of DATA.provinces) {
    stats[p.name] = { total: 0, active: 0, upcoming: 0, abolished: 0 };
  }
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
  const grid = document.getElementById('regionGrid');
  grid.innerHTML = REGIONS.map(reg => {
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
              '<button class="prov-chip' + activeCls + '" onclick="selectProvince(\\'' + esc(p.name) + '\\')" title="' + esc(p.name + ' (' + p.dbPrefix + ')：现行' + st.active + ' / 即将实施' + st.upcoming + ' / 已废止' + st.abolished) + '">' +
                esc(p.short) +
                '<span class="cnt">' + st.total + '</span>' +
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
      '<div><b>当前范围：全国 31 省/自治区/直辖市</b> &nbsp;｜&nbsp; 共收录 <b>' + tot + '</b> 条污染源监测及排放地方标准（现行 ' + (tot - up - ab) + ' · 即将实施 ' + up + ' · 已废止 ' + ab + '）</div>' +
      '<div style="font-size:12.5px;color:var(--text-muted);">点击上方任意省份芯片即可切换至该省专属视图</div>';
  } else {
    const pObj = DATA.provinces.find(x => x.name === state.selectedProvince);
    const st = stats[state.selectedProvince] || { total: 0, active: 0, upcoming: 0, abolished: 0 };
    banner.innerHTML =
      '<div>' +
        '<b style="font-size:15px;">' + esc(state.selectedProvince) + '</b> ' +
        (pObj ? '<span class="code-pill" style="margin-left:6px;">' + esc(pObj.dbPrefix) + '</span>' : '') +
        ' &nbsp;｜&nbsp; 收录 <b>' + st.total + '</b> 条（现行 <b>' + st.active + '</b> · 即将实施 <b style="color:var(--accent)">' + st.upcoming + '</b> · 已废止 <b style="color:var(--danger)">' + st.abolished + '</b>）' +
      '</div>' +
      '<div style="display:flex;gap:10px;align-items:center;">' +
        (pObj ? '<a class="btn btn-primary" style="display:inline-flex;align-items:center;" href="' + esc(pObj.url) + '" target="_blank" rel="noopener">访问' + esc(pObj.short) + '生态环境厅(局)官网 ↗</a>' : '') +
        '<button class="btn" onclick="selectProvince(\\'\\')">返回全国</button>' +
      '</div>';
  }
}

function getFilteredLocal() {
  const kw = (document.getElementById('locSearch').value || '').trim().toLowerCase();
  const st = document.getElementById('locStatus').value;
  const tag = document.getElementById('locTag').value;
  const yr = document.getElementById('locYear').value;
  const sortBy = document.getElementById('locSort').value;

  const list = DATA.localStandards.filter(x => {
    if (state.selectedProvince && x.province !== state.selectedProvince) return false;
    if (st && x.status !== st) return false;
    if (tag && !(x.tags || []).includes(tag)) return false;
    if (yr && !(x.issueDate || '').startsWith(yr)) return false;
    if (kw && !(x.code + ' ' + x.title + ' ' + x.province + ' ' + (x.chargeDept || '')).toLowerCase().includes(kw)) return false;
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
  document.getElementById('locMeta').textContent = '筛选命中 ' + filtered.length + ' 条地方标准';
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  if (state.locPage > totalPages) state.locPage = totalPages;
  const slice = filtered.slice((state.locPage - 1) * state.pageSize, state.locPage * state.pageSize);

  if (!slice.length) {
    document.getElementById('locTable').innerHTML = '<div class="empty-state">当前条件下无匹配的地方标准</div>';
  } else {
    document.getElementById('locTable').innerHTML =
      '<table><thead><tr><th>省/市/区</th><th>地方标准号</th><th>标准名称</th><th>状态</th><th>要素</th><th>发布日期</th><th>实施日期</th><th>备案日期</th><th>详情</th></tr></thead><tbody>' +
      slice.map(x =>
        '<tr>' +
        '<td><span class="tag" style="cursor:pointer" onclick="selectProvince(\\'' + esc(x.province) + '\\')">' + esc(x.province) + '</span></td>' +
        '<td><span class="code-pill' + (x.status === '已废止' ? ' old' : '') + '">' + esc(x.code) + '</span></td>' +
        '<td>' + esc(x.title) + '</td>' +
        '<td>' + statusBadge(x.status) + '</td>' +
        '<td>' + renderTags(x.tags) + '</td>' +
        '<td class="date-cell">' + esc(x.issueDate || '-') + '</td>' +
        '<td class="date-cell">' + esc(x.implDate || '-') + '</td>' +
        '<td class="date-cell">' + esc(x.recordDate || '-') + '</td>' +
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
    (state.selectedProvince || '全国31省') + '_污染源地方标准清单.csv',
    ['省份', '标准号', '标准名称', '状态', '要素', '发布日期', '实施日期', '备案日期', '备案号', '官方链接'],
    list.map(x => [x.province, x.code, x.title, x.status, (x.tags || []).join('、'), x.issueDate, x.implDate, x.recordDate, x.recordNo, x.url])
  );
}

function renderMeeFilings() {
  const list = DATA.localFilings || [];
  document.getElementById('meeFilingTable').innerHTML =
    '<table><thead><tr><th>发布日期</th><th>生态环境部地方标准备案登记公告</th><th>查看</th></tr></thead><tbody>' +
    list.map(x =>
      '<tr><td class="date-cell">' + esc(x.date) + '</td><td>' + esc(x.title) + '</td><td><a href="' + esc(x.url) + '" target="_blank" rel="noopener">查看全文 ↗</a></td></tr>'
    ).join('') +
    '</tbody></table>';
}

/* ===== TAB 5: 核心标准台账预警 ===== */
function alertBadge(level, text) {
  if (level === 'danger') return '<span class="badge badge-danger">🚨 ' + esc(text) + '</span>';
  if (level === 'warning') return '<span class="badge badge-warn">⚠️ ' + esc(text) + '</span>';
  if (level === 'info') return '<span class="badge badge-info">🔔 ' + esc(text) + '</span>';
  if (level === 'synced') return '<span class="badge badge-ok">✓ ' + esc(text) + '</span>';
  return '<span class="badge badge-neutral">' + esc(text) + '</span>';
}

function getFilteredWatchlist() {
  const kw = (document.getElementById('wlSearch').value || '').trim().toLowerCase();
  const al = document.getElementById('wlAlert').value;
  const cat = document.getElementById('wlCategory').value;
  const prio = { danger: 0, warning: 1, info: 2, synced: 3, normal: 4 };
  return DATA.watchlist
    .filter(x => {
      if (al && x.alertLevel !== al) return false;
      if (cat && x.category !== cat) return false;
      if (kw && !(x.code + ' ' + x.name + ' ' + x.category + ' ' + (x.statusNote || '')).toLowerCase().includes(kw)) return false;
      return true;
    })
    .sort((a, b) => (prio[a.alertLevel] ?? 9) - (prio[b.alertLevel] ?? 9));
}

function renderWatchlist() {
  const list = getFilteredWatchlist();
  document.getElementById('wlMeta').textContent = '共 ' + list.length + ' 项核心法规标准';
  if (!list.length) {
    document.getElementById('wlTable').innerHTML = '<div class="empty-state">无匹配的台账条目</div>';
    return;
  }
  document.getElementById('wlTable').innerHTML =
    '<table><thead><tr><th>业务分类</th><th>关注标准号</th><th>法规/标准名称</th><th>台账备注</th><th>监测预警状态</th><th>自动捕获的最新官方动态</th></tr></thead><tbody>' +
    list.map(w =>
      '<tr>' +
      '<td><span class="tag core">' + esc(w.category) + '</span></td>' +
      '<td><span class="code-pill">' + esc(w.code) + '</span></td>' +
      '<td><b>' + esc(w.name) + '</b></td>' +
      '<td style="color:var(--text-muted);font-size:12.5px;">' + esc(w.statusNote || '-') + '</td>' +
      '<td>' + alertBadge(w.alertLevel, w.alertText) + '</td>' +
      '<td>' +
        ((w.relatedEvents && w.relatedEvents.length)
          ? '<ul class="event-list">' + w.relatedEvents.map(ev => {
              const cls = ev.level === 'danger' ? 'badge-danger' : ev.level === 'warning' ? 'badge-warn' : ev.level === 'info' ? 'badge-info' : 'badge-neutral';
              return '<li><span class="badge ' + cls + '">' + esc(ev.badge) + '</span><span class="date-cell">' + esc(ev.date || '') + '</span><a href="' + esc(ev.url) + '" target="_blank" rel="noopener">' + esc(ev.title) + ' ↗</a></li>';
            }).join('') + '</ul>'
          : '<span style="color:var(--text-light);font-size:12.5px;">近期官方公告中未发现修订/废止动态</span>') +
      '</td>' +
      '</tr>'
    ).join('') +
    '</tbody></table>';
}

function exportWatchlistCsv() {
  const list = getFilteredWatchlist();
  downloadCsv(
    '污染源监测核心关注台账预警.csv',
    ['分类', '标准号', '名称', '备注', '预警状态', '最近匹配动态'],
    list.map(w => [w.category, w.code, w.name, w.statusNote, w.alertText, (w.relatedEvents || []).map(e => '[' + e.badge + ' ' + e.date + '] ' + e.title).join(' ; ')])
  );
}

/* ===== TAB 6: 数据源与更新日志 ===== */
function renderSourcesAndLogs() {
  document.getElementById('sourceHealthTable').innerHTML =
    '<table><thead><tr><th>数据源</th><th>状态</th><th>采集条数</th><th>耗时</th><th>官方源地址</th></tr></thead><tbody>' +
    (DATA.sourceStats || []).map(s =>
      '<tr>' +
      '<td><b>' + esc(s.source) + '</b></td>' +
      '<td>' + (s.ok ? '<span class="badge badge-ok">正常</span>' : '<span class="badge badge-danger">失败: ' + esc(s.error) + '</span>') + '</td>' +
      '<td class="date-cell">' + s.count + '</td>' +
      '<td class="date-cell">' + s.ms + ' ms</td>' +
      '<td><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + ' ↗</a></td>' +
      '</tr>'
    ).join('') +
    '</tbody></table>';

  document.getElementById('historyLogTable').innerHTML =
    '<table><thead><tr><th>同步时间</th><th>国家标准/法规</th><th>征求意见稿</th><th>地方标准(31省)</th><th>废止替代关系</th><th>本次新增</th><th>状态变更</th><th>耗时</th></tr></thead><tbody>' +
    (DATA.historyLog || []).slice().reverse().map(h =>
      '<tr>' +
      '<td class="date-cell">' + esc(h.timeLocal) + '</td>' +
      '<td>' + h.nationalCount + '</td>' +
      '<td>' + h.consultCount + '</td>' +
      '<td>' + h.localCount + '</td>' +
      '<td>' + h.replacementCount + '</td>' +
      '<td>' + (h.newTotal > 0 ? '<span class="badge badge-ok">+' + h.newTotal + '</span>' : '0') + '</td>' +
      '<td>' + (h.statusChanged > 0 ? '<span class="badge badge-warn">' + h.statusChanged + '</span>' : '0') + '</td>' +
      '<td class="date-cell">' + ((h.durationMs || 0) / 1000).toFixed(1) + 's</td>' +
      '</tr>'
    ).join('') +
    '</tbody></table>';

  const portals = [
    ['生态环境部 · 生态环境标准总栏目', '国家生态环境标准发布、文本、解读、征求意见总入口', 'https://www.mee.gov.cn/ywgz/fgbz/bz/'],
    ['生态环境部 · 标准发布公告', '新标准发布公告及替代/废止旧标准官方声明', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzfb/'],
    ['生态环境部 · 标准征求意见专栏', '国家生态环境标准征求意见稿与编制说明', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzzqyj/'],
    ['生态环境部 · 综合意见征集', '法规规章、政策文件及监控标记规则等征求意见', 'https://www.mee.gov.cn/hdjl/yjzj/'],
    ['生态环境部 · 环境监测方法与规范文本库', 'HJ 监测分析方法与自动/手工监测规范全文下载', 'https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/'],
    ['生态环境部 · 地方标准备案汇总', '各省生态环境标准年度备案登记信息汇总', 'https://www.mee.gov.cn/ywgz/fgbz/bz/dfhjbhbzba/'],
    ['全国地方标准信息服务平台（国标委）', '全国31省市自治区地方标准现行/即将实施/废止权威查询', 'https://dbba.sacinfo.org.cn/'],
    ['全国标准信息公共服务平台', '国标、行标、地标综合检索及状态核验', 'https://std.samr.gov.cn/'],
    ['国家法律法规数据库（全国人大）', '国家法律、行政法规权威文本', 'https://flk.npc.gov.cn/'],
    ['中国环境监测总站', '环境监测技术规范与质控工作动态', 'https://www.cnemc.cn/'],
  ];
  document.getElementById('officialPortalsTable').innerHTML =
    '<table><thead><tr><th>官方平台</th><th>用途说明</th><th>直达网址</th></tr></thead><tbody>' +
    portals.map(p =>
      '<tr><td><b>' + esc(p[0]) + '</b></td><td>' + esc(p[1]) + '</td><td><a href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + esc(p[2]) + ' ↗</a></td></tr>'
    ).join('') +
    '</tbody></table>';

  document.getElementById('portalModalBody').innerHTML =
    '<table><thead><tr><th>区域</th><th>省/市/自治区</th><th>标准号前缀</th><th>省级生态环境厅（局）官网</th></tr></thead><tbody>' +
    DATA.provinces.map(p =>
      '<tr><td>' + esc(p.region) + '</td><td><b>' + esc(p.name) + '</b></td><td><span class="code-pill">' + esc(p.dbPrefix) + '</span></td><td><a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.url) + ' ↗</a></td></tr>'
    ).join('') +
    '</tbody></table>';
}

/* ===== 分页器 ===== */
function renderPager(elId, page, totalPages, onGo) {
  const el = document.getElementById(elId);
  if (totalPages <= 1) { el.innerHTML = '<span>第 1 / 1 页</span>'; return; }
  el.innerHTML =
    '<span>第 <b>' + page + '</b> / ' + totalPages + ' 页</span>' +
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

/* ===== 初始化下拉选项 ===== */
function initDropdowns() {
  for (const id of ['conTag', 'natTag', 'locTag']) {
    const sel = document.getElementById(id);
    for (const t of TAG_LIST) {
      const opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t;
      sel.appendChild(opt);
    }
  }
  const natSections = [...new Set(DATA.national.map(x => x.section).filter(Boolean))];
  const natSel = document.getElementById('natSection');
  for (const s of natSections) {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    natSel.appendChild(opt);
  }
  const years = [...new Set(DATA.localStandards.map(x => (x.issueDate || '').slice(0, 4)).filter(y => /^20\\d{2}$/.test(y)))].sort().reverse();
  const yrSel = document.getElementById('locYear');
  for (const y of years) {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y + '年';
    yrSel.appendChild(opt);
  }
  const wlCats = [...new Set(DATA.watchlist.map(x => x.category).filter(Boolean))];
  const wlSel = document.getElementById('wlCategory');
  for (const c of wlCats) {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    wlSel.appendChild(opt);
  }
}

/* ===== 启动渲染 ===== */
initDropdowns();
initTopAndKpi();
renderDiffTab();
renderConsult();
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
