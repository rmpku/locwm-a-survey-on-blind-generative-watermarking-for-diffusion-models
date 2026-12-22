const I18N = {
  en: {
    navFigures: "Survey figures",
    navFindings: "Findings",
    navPapers: "Papers",
    navStats: "Stats",
    surveyStatus: "IJCV submission version",
    heroTitle: "<em>LocWM:</em> A Survey on Blind Generative Watermarking <span class=\"survey-title-ending\">for Diffusion Models</span>",
    heroDescription: "LocWM reviews <strong>82 blind generative image watermarking methods</strong> by where they embed the signal and what verification requires.",
    starNote: "If this map helps your research, please <a href=\"https://github.com/rmpku/locwm-a-survey-on-blind-generative-watermarking-for-diffusion-models\" target=\"_blank\" rel=\"noreferrer\">star the project</a> and support our papers",
    explorePapers: "Explore papers",
    exploreFigures: "View survey figures",
    figuresTitle: "Survey framework",
    openFigure: "Open full-size figure",
    taxonomyTitle: "Four embedding families and six hybrids",
    taxonomyCaption: "<strong>49 of 82 methods</strong> write at a single latent position. Six hybrids combine multiple positions.",
    taxonomyAlt: "Four embedding families with initial, intermediate and final latent stages and links to six hybrids.",
    pipelineTitle: "Where the watermark enters the pipeline",
    pipelineCaption: "Follow the signal from <strong>training or sampling</strong> to the rendered image, alongside post-hoc embedding.",
    pipelineAlt: "Training, sampling and decoding interfaces in a diffusion model and the separate post-hoc path.",
    timelineTitle: "From early milestones to diffusion methods",
    timelineCaption: "Core methods are grouped by <strong>first public release</strong> through October 2026.",
    timelineAlt: "Watermarking milestones and core method counts by embedding position and first public release year.",
    experimentTitle: "Payload, recovery, and image diversity",
    experimentCaption: "On SD2.1-base, the payload sweep tracks <strong>bit recovery under noise</strong> and <strong>within-prompt diversity at fixed identity</strong>.",
    experimentAlt: "Three plots track recovery under noise, perceptual diversity, and semantic diversity as payload increases.",
    findingsTitle: "What the experiments found",
    geometryTitle: "Cropping and reconstruction",
    geometryFinding: "<strong>Method rankings can reverse</strong> between cropping and VAE reconstruction.",
    diversityTitle: "Diversity under a fixed identity",
    diversityFinding: "Initial-noise methods differ in how much <strong>within-prompt diversity</strong> they retain.",
    verificationTitle: "Detection and extraction cost",
    verificationFinding: "Report <strong>detection errors and extraction work</strong> together. Inversion and learned extractors have different requirements.",
    expandPapers: "Show all",
    collapsePapers: "Show first 3",
    metricPapers: "Core methods",
    metricPapersNote: "blind generative image watermarking",
    metricCode: "Public code",
    metricRatio: "Code ratio",
    metricRatioNote: "official + third-party + source unspecified",
    papersTitle: "Paper index",
    papersIntro: "The index follows the survey’s 82-method inclusion ledger. The year filter uses first public release.",
    searchLabel: "Search papers",
    searchPlaceholder: "Search title, author, venue...",
    yearLabel: "First release",
    codeLabel: "Code",
    locusLabel: "Watermark locus",
    allYears: "All release years",
    allStatuses: "All statuses",
    allLoci: "All watermark loci",
    tableLegend: "official + third-party + source unspecified = public code",
    thYear: "First release",
    thPaper: "Paper / authors",
    thVenue: "Venue",
    thInstitution: "First institution",
    thCode: "Code",
    emptyState: "No records match this query.",
    statsCaption: "Core methods verified through October 2026.",
    yearChartTitle: "Methods by release year",
    venueChartTitle: "Venues",
    footerText: "Built as a living research index",
    results: "records",
    public: "Public",
    official: "Official",
    thirdParty: "Third-party",
    sourceUnspecified: "Source unspecified",
    unverified: "Pending review",
    noneFound: "No code",
    papers: "papers"
  },
  zh: {
    navFigures: "综述图表",
    navFindings: "实验发现",
    navPapers: "论文",
    navStats: "统计",
    surveyStatus: "IJCV 投稿版本",
    heroTitle: "<em>LocWM：</em>扩散模型盲生成式水印综述",
    heroDescription: "LocWM 从水印嵌入位置和验证所需资源出发，梳理了 <strong>82 种盲生成式图像水印方法</strong>。",
    starNote: "如果这个文献库对您的研究有帮助，欢迎 <a href=\"https://github.com/rmpku/locwm-a-survey-on-blind-generative-watermarking-for-diffusion-models\" target=\"_blank\" rel=\"noreferrer\">Star 我们的项目</a>，也欢迎关注我们的论文",
    explorePapers: "浏览论文",
    exploreFigures: "查看综述图表",
    figuresTitle: "综述框架",
    openFigure: "查看高清图",
    taxonomyTitle: "四类嵌入位置与六种混合方法",
    taxonomyCaption: "82 种方法中，<strong>49 种</strong>仅在一个潜空间位置嵌入水印。六种混合方法结合了多个嵌入位置。",
    taxonomyAlt: "四类水印嵌入位置，展示初始、中间和最终潜变量阶段及六种混合方法的关联。",
    pipelineTitle: "水印从哪里进入生成流程",
    pipelineCaption: "沿<strong>训练或采样</strong>流程追踪水印到生成图像的传递路径，并对照后处理嵌入路径。",
    pipelineAlt: "扩散模型的训练、采样与解码接口，以及单独的后处理水印路径。",
    timelineTitle: "从早期工作到扩散模型水印",
    timelineCaption: "按<strong>首次公开年份</strong>统计核心方法，文献核验截至 2026 年 10 月。",
    timelineAlt: "水印发展里程碑，以及按嵌入位置和首次公开年份统计的核心方法。",
    experimentTitle: "水印容量、恢复与图像多样性",
    experimentCaption: "在 SD2.1-base 上比较不同容量下的<strong>噪声下比特恢复率</strong>和<strong>固定水印身份时同一提示词下的图像多样性</strong>。",
    experimentAlt: "三张曲线图展示随水印容量变化的噪声下恢复表现、感知多样性和语义多样性。",
    findingsTitle: "主要实验发现",
    geometryTitle: "裁剪与重建",
    geometryFinding: "裁剪和 VAE 重建可能使<strong>方法的相对表现发生反转</strong>。",
    diversityTitle: "固定身份下的图像多样性",
    diversityFinding: "不同初始噪声方法保留的<strong>同一提示词下的图像多样性</strong>有明显差异。",
    verificationTitle: "检测与提取开销",
    verificationFinding: "同时报告<strong>检测错误和提取开销</strong>。反演和学习式提取器需要不同的资源。",
    expandPapers: "展开全部",
    collapsePapers: "折叠到前 3 篇",
    metricPapers: "核心方法",
    metricPapersNote: "盲生成式图像水印",
    metricCode: "公开代码",
    metricRatio: "代码比例",
    metricRatioNote: "官方 + 第三方 + 来源未说明",
    papersTitle: "论文索引",
    papersIntro: "索引采用综述的 82 项核心方法清单，年份筛选以首次公开年份为准。",
    searchLabel: "搜索论文",
    searchPlaceholder: "搜索标题、作者、venue...",
    yearLabel: "首次公开",
    codeLabel: "代码",
    locusLabel: "水印位置",
    allYears: "全部公开年份",
    allStatuses: "全部状态",
    allLoci: "全部水印位置",
    tableLegend: "官方 + 第三方 + 来源未说明 = 公开代码",
    thYear: "首次公开",
    thPaper: "论文 / 作者",
    thVenue: "发表 venue",
    thInstitution: "第一单位",
    thCode: "代码",
    emptyState: "没有符合条件的记录。",
    statsCaption: "核心方法的文献核验截至 2026 年 10 月。",
    yearChartTitle: "按首次公开年份统计",
    venueChartTitle: "主要 venue",
    footerText: "持续更新的研究索引",
    results: "条记录",
    public: "公开",
    official: "官方",
    thirdParty: "第三方",
    sourceUnspecified: "来源未说明",
    unverified: "待核验",
    noneFound: "无代码",
    papers: "篇论文"
  }
};

const locusLabels = {
  Dataset: { en: "Training data", zh: "训练数据" },
  Latent_zT: { en: "Initial noise", zh: "初始噪声" },
  Latent_zmid: { en: "Intermediate latent", zh: "中间潜变量" },
  Latent_z0: { en: "Final latent", zh: "最终潜变量" },
  Latent_unknown: { en: "Latent (stage unspecified)", zh: "潜空间（阶段未明确）" },
  Denoiser: { en: "Denoising network", zh: "去噪网络" },
  VAE: { en: "Image decoder", zh: "图像解码器" },
  Hybrid: { en: "Hybrid", zh: "混合位置" }
};

const state = { lang: "en", query: "", year: "all", code: "all", locus: "all", expanded: true };
let papers = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function t(key) { return I18N[state.lang][key] || I18N.en[key] || key; }

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character]));
}

function formatNumber(value) { return new Intl.NumberFormat(state.lang === "zh" ? "zh-CN" : "en-US").format(value); }
function percentage(value) { return `${(value * 100).toFixed(1)}%`; }

function metricCount(value) {
  const unit = state.lang === "zh" ? "篇" : "papers";
  return `${formatNumber(value)}<span class="metric-unit">${unit}</span>`;
}

function codeLabel(status) {
  return { official: t("official"), third_party: t("thirdParty"), source_unspecified: t("sourceUnspecified"), unverified: t("unverified"), none_found: t("noneFound") }[status] || t("unverified");
}

function codeClass(status) {
  return { official: "status-official", third_party: "status-third-party", source_unspecified: "status-source-unspecified", none_found: "status-none" }[status] || "status-unverified";
}

function countryLabel(country) {
  if (!country || country === "Unverified") return t("unverified");
  const names = {
    CN: state.lang === "zh" ? "中国" : "China",
    US: state.lang === "zh" ? "美国" : "USA",
    SG: state.lang === "zh" ? "新加坡" : "Singapore",
    AU: state.lang === "zh" ? "澳大利亚" : "Australia",
    KR: state.lang === "zh" ? "韩国" : "South Korea",
    DE: state.lang === "zh" ? "德国" : "Germany",
    FR: state.lang === "zh" ? "法国" : "France",
    IE: state.lang === "zh" ? "爱尔兰" : "Ireland",
    CA: state.lang === "zh" ? "加拿大" : "Canada",
    IL: state.lang === "zh" ? "以色列" : "Israel",
    TW: state.lang === "zh" ? "中国台湾" : "Taiwan",
    HK: state.lang === "zh" ? "中国香港" : "Hong Kong",
    MO: state.lang === "zh" ? "中国澳门" : "Macau",
    AE: state.lang === "zh" ? "阿联酋" : "UAE",
    RU: state.lang === "zh" ? "俄罗斯" : "Russia"
  };
  return names[country] || country;
}

function compactVenue(venue) {
  return venue
    .replace(/^Proceedings of the /, "")
    .replace(/^The [A-Za-z]+th International Conference on /, "ICLR / ")
    .replace(/\s*\([^)]*\)$/, "")
    .replace(/International Conference on /, "IC ")
    .replace(/Advances in Neural Information Processing Systems/, "NeurIPS")
    .replace(/Proceedings of the IEEE\/CVF /, "IEEE/CVF ")
    .trim();
}

function safeHref(value) {
  return /^https?:\/\//i.test(value || "") ? value : "";
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  $$('[data-i18n]').forEach((element) => { element.innerHTML = t(element.dataset.i18n); });
  $$('[data-i18n-alt]').forEach((image) => { image.alt = t(image.dataset.i18nAlt); });
  document.title = $("#surveyTitle").textContent;
  $("#languageLabel").textContent = state.lang === "en" ? "中文" : "EN";
  $("#languageToggle").setAttribute("aria-label", state.lang === "en" ? "Switch to Chinese" : "切换到英文");
  $("#searchInput").placeholder = t("searchPlaceholder");
  populateFilters();
  renderAll();
}

function locusLabel(locus) {
  return locusLabels[locus]?.[state.lang] || locus;
}

function makeOption(value, label, selected) {
  return `<option value="${escapeHTML(value)}"${selected ? " selected" : ""}>${escapeHTML(label)}</option>`;
}

function populateFilters() {
  const years = [...new Set(papers.map((paper) => paper.year).filter(Boolean))].sort((a, b) => b - a);
  const availableLoci = new Set(papers.map((paper) => paper.locus));
  const loci = Object.keys(locusLabels).filter((locus) => availableLoci.has(locus));
  const statuses = ["official", "third_party", "source_unspecified", "none_found"];
  $("#yearFilter").innerHTML = makeOption("all", t("allYears"), state.year === "all") + years.map((year) => makeOption(year, year, String(state.year) === String(year))).join("");
  $("#codeFilter").innerHTML = makeOption("all", t("allStatuses"), state.code === "all") + makeOption("public", `${t("public")} code`, state.code === "public") + statuses.map((status) => makeOption(status, codeLabel(status), state.code === status)).join("");
  $("#locusFilter").innerHTML = makeOption("all", t("allLoci"), state.locus === "all") + loci.map((locus) => makeOption(locus, locusLabel(locus), state.locus === locus)).join("");
}

function filteredPapers() {
  const query = state.query.trim().toLowerCase();
  return papers
    .filter((paper) => paper.inCore)
    .filter((paper) => !query || [paper.method, paper.title, paper.authors.join(" "), paper.venue, paper.firstInstitution, paper.firstCountry].join(" ").toLowerCase().includes(query))
    .filter((paper) => state.year === "all" || String(paper.year) === String(state.year))
    .filter((paper) => state.code === "all" || (state.code === "public" ? ["official", "third_party", "source_unspecified"].includes(paper.codeStatus) : paper.codeStatus === state.code))
    .filter((paper) => state.locus === "all" || paper.locus === state.locus)
    .sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));
}

function renderPapers() {
  const results = filteredPapers();
  const visibleResults = state.expanded ? results : results.slice(0, 3);
  $("#resultCount").textContent = `${formatNumber(results.length)} ${t("results")}`;
  $("#papersBody").innerHTML = visibleResults.map((paper) => {
    const paperHref = safeHref(paper.paperLink || paper.paperSearchLink);
    const paperMarker = paper.paperLink ? "↗" : "⌕";
    const title = paperHref ? `<a href="${paperHref}" target="_blank" rel="noreferrer">${escapeHTML(paper.title)} ${paperMarker}</a>` : escapeHTML(paper.title);
    const authors = paper.authors.length > 2 ? `${paper.authors.slice(0, 2).join(", ")} +${paper.authors.length - 2}` : paper.authors.join(", ");
    const codeHref = safeHref(paper.codeLink);
    return `<tr>
      <td class="year-cell">${escapeHTML(paper.year || "—")}</td>
      <td><div class="paper-title">${title}</div><div class="paper-authors">${escapeHTML(authors)}</div><div class="paper-tags"><span class="paper-tag">${escapeHTML(locusLabel(paper.locus))}</span></div></td>
      <td class="venue-cell" title="${escapeHTML(paper.venue)}">${escapeHTML(compactVenue(paper.venue))}${paper.publicationYear !== paper.year ? ` <span class="paper-authors">(${paper.publicationYear})</span>` : ""}</td>
      <td class="unit-cell">${escapeHTML(paper.firstInstitution === "Unverified" ? t("unverified") : paper.firstInstitution)}<span class="country-label">${escapeHTML(countryLabel(paper.firstCountry))}</span></td>
      <td class="code-cell"><span class="status-pill ${codeClass(paper.codeStatus)}">${escapeHTML(codeLabel(paper.codeStatus))}</span>${codeHref ? `<a class="code-link" href="${codeHref}" target="_blank" rel="noreferrer"><span>repo</span><span class="code-link-arrow" aria-hidden="true">↗</span></a>` : ""}</td>
    </tr>`;
  }).join("");
  $("#emptyState").hidden = results.length !== 0;
  $("#tableActions").hidden = results.length <= 3;
  $("#expandToggle").setAttribute("aria-expanded", String(state.expanded));
  const expandLabel = state.expanded ? t("collapsePapers") : `${t("expandPapers")} ${formatNumber(results.length)} ${t("papers")}`;
  $("#expandToggle").innerHTML = `<span class="expand-rule" aria-hidden="true"></span><span class="expand-label">${expandLabel}</span><span class="expand-icon" aria-hidden="true">⌄</span><span class="expand-rule" aria-hidden="true"></span>`;
}

function entriesBy(items, key) {
  const map = new Map();
  items.forEach((item) => map.set(key(item), (map.get(key(item)) || 0) + 1));
  return [...map.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
}

function renderYearChart(core) {
  const entries = entriesBy(core, (paper) => paper.year).sort((a, b) => a[0] - b[0]);
  const max = Math.max(...entries.map((entry) => entry[1]), 1);
  $("#yearChart").innerHTML = entries.map(([year, count]) => `<div class="bar-item"><span class="bar-fill" style="height:${Math.max(4, count / max * 100)}%"><span class="bar-value">${count}</span></span><span class="bar-label">${year}</span></div>`).join("");
}

function renderVenueList(core) {
  const entries = entriesBy(core, (paper) => compactVenue(paper.venue)).slice(0, 6);
  $("#venueList").innerHTML = entries.map(([venue, count]) => `<div class="venue-card"><strong title="${escapeHTML(venue)}">${escapeHTML(venue)}</strong><span>${count} ${t("papers")}</span></div>`).join("");
}

function renderStats() {
  const core = papers.filter((paper) => paper.inCore);
  const publicCode = core.filter((paper) => ["official", "third_party", "source_unspecified"].includes(paper.codeStatus));
  $("#metricPapers").innerHTML = metricCount(core.length);
  $("#metricCode").innerHTML = metricCount(publicCode.length);
  $("#metricCodeNote").textContent = `${core.filter((paper) => paper.codeStatus === "official").length} ${t("official")} · ${core.filter((paper) => paper.codeStatus === "third_party").length} ${t("thirdParty")} · ${core.filter((paper) => paper.codeStatus === "source_unspecified").length} ${t("sourceUnspecified")}`;
  $("#metricRatio").textContent = percentage(publicCode.length / Math.max(core.length, 1));
  renderYearChart(core);
  renderVenueList(core);
}

function renderAll() { renderPapers(); renderStats(); }

function bind() {
  $("#languageToggle").addEventListener("click", () => { state.lang = state.lang === "en" ? "zh" : "en"; applyLanguage(); });
  $("#searchInput").addEventListener("input", (event) => { state.query = event.target.value; renderPapers(); });
  [["#yearFilter", "year"], ["#codeFilter", "code"], ["#locusFilter", "locus"]].forEach(([selector, key]) => $(selector).addEventListener("change", (event) => { state[key] = event.target.value; renderPapers(); }));
  $("#expandToggle").addEventListener("click", () => { state.expanded = !state.expanded; renderPapers(); });
}

async function init() {
  bind();
  try {
    const response = await fetch("data/papers.json?v=ijcv-v4");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    papers = await response.json();
    applyLanguage();
  } catch (error) {
    $("#papersBody").innerHTML = `<tr><td colspan="5" class="empty-state">Data load failed: ${escapeHTML(error.message)}</td></tr>`;
  }
}

init();
