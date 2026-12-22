const I18N = {
  en: {
    lang: "en",
    title: "llms.txt Working Group",
    description:
      "Community-initiated working group publishing non-binding standards, tooling, and empirical reports for llms.txt across the web.",
    brand: "llms.txt Working Group",
    navSpec: "Specification",
    navValidator: "Validator",
    navReports: "Reports",
    heroTitle: "Clear, non-binding standards for llms.txt",
    heroLead:
      'A community-initiated, community-driven working group publishing consolidated specifications, zero-dependency tooling, and empirical audits to support practical adoption of <code>llms.txt</code> across the web.',
    btnSpec: "Read Working Draft 1.0",
    btnLlms: "Open this site's llms.txt",
    heroNote:
      "Every document published by this organization is strictly informational and non-mandatory. Licensed under CC0 1.0 Universal.",
    tabSource: "llms.txt source",
    tabCheck: "Validator output",
    workHeading: "Core work",
    workSpecTitle: "Format specification",
    workSpecMeta: "Working Draft 1.0",
    workSpecDesc:
      'Synthesizes <code>llmstxt.org</code> v1 and v2/v2.1 (<code>Base URL:</code>, link relations, <code>## Optional</code> compatibility), ecosystem conventions such as <code>llms-full.txt</code> and <code>Accept: text/markdown</code>, and HTTP/security guidance using RFC 2119 keywords.',
    workValTitle: "Reference validator",
    workValMeta: "@llms-txt-wg/validator 0.1.1",
    workValDesc:
      'Zero-dependency TypeScript CLI and library for validating local files or live URLs against <code>core</code>, <code>recommended</code>, and <code>extended</code> conformance levels. Catches HTML fallback responses, missing descriptions, duplicate URLs, and invalid schemes.',
    copyBtn: "Copy",
    copiedBtn: "Copied",
    copyFallback: "Select manually",
    workRepTitle: "Empirical reports",
    workRepMeta: "December 2026 audit",
    workRepDesc:
      "Reproducible audits tracking real-world adoption, media types, file sizes, and common authoring errors across major developer and AI documentation sites. Every report ships with its script and raw JSON output.",
    auditHeading: "December 2026 audit snapshot",
    auditLink: "Read full report",
    auditIntro:
      "Out of 20 well-known developer, documentation, and AI endpoints audited on 2026-12-22, 16 returned HTTP 200 with a non-HTML body. None yet reached extended conformance.",
    legRec: "Recommended 5 (25%)",
    legCore: "Core only 11 (55%)",
    legMiss: "HTTP 404 4 (20%)",
    thObs: "Observation",
    thRes: "Result",
    thDetail: "Sample detail",
    r1Obs: "Content-Type split",
    r1Res: "13 plain / 3 markdown",
    r1Detail: "<code>text/markdown</code> on Stripe, Cursor, and GitHub docs",
    r2Obs: "Missing descriptions",
    r2Res: "10 of 16 live files",
    r2Detail: "Most frequent gap preventing recommended conformance",
    r3Obs: "Missing blockquote summary",
    r3Res: "6 of 16 live files",
    r3Detail: "Omitted immediately after the H1 title",
    r4Obs: "Largest live indexes",
    r4Res: "100 to 160 KB",
    r4Detail: "Anthropic (923 entries), Stripe (485), Supabase (966)",
    footerBrand: "llms.txt Working Group",
  },
  "zh-CN": {
    lang: "zh-CN",
    title: "llms.txt 工作小组",
    description:
      "由社区发起并驱动的开放工作小组，发布非强制性 llms.txt 格式规范、零依赖校验工具与真实站点体检报告。",
    brand: "llms.txt 工作小组",
    navSpec: "规范草案",
    navValidator: "校验工具",
    navReports: "实测报告",
    heroTitle: "清晰且非强制的 llms.txt 标准",
    heroLead:
      '本工作小组由社区成员发起并驱动，发布综合格式规范、零依赖校验工具与实测报告，推动 <code>llms.txt</code> 在互联网上的广泛应用。',
    btnSpec: "阅读规范草案 1.0",
    btnLlms: "查看本站 llms.txt",
    heroNote:
      "本组织发布的全部文档均属参考性质且无强制约束力，采用 CC0 1.0 Universal 协议献入公有领域。",
    tabSource: "llms.txt 源码",
    tabCheck: "校验输出",
    workHeading: "核心工作",
    workSpecTitle: "格式规范",
    workSpecMeta: "工作草案 1.0",
    workSpecDesc:
      '综合参考 <code>llmstxt.org</code> v1 与 v2/v2.1（<code>Base URL:</code>、链接关系、<code>## Optional</code> 兼容）、生态扩展 <code>llms-full.txt</code> 与 <code>Accept: text/markdown</code>，以及基于 RFC 2119 关键词的 HTTP 与安全建议。',
    workValTitle: "参考校验器",
    workValMeta: "@llms-txt-wg/validator 0.1.1",
    workValDesc:
      '零运行时依赖的 TypeScript CLI 与库，支持按 <code>core</code>、<code>recommended</code>、<code>extended</code> 分级校验本地文件与线上 URL，可识别 HTML 假 200、缺描述、重复链接与非法协议。',
    copyBtn: "复制",
    copiedBtn: "已复制",
    copyFallback: "请手动选择",
    workRepTitle: "实测报告",
    workRepMeta: "2026 年 12 月审计",
    workRepDesc:
      "定期追踪主流开发者与 AI 文档站点的采用率、媒体类型、文件体积与常见编写问题，每份报告均附带可复现脚本与原始 JSON 数据。",
    auditHeading: "2026 年 12 月体检快照",
    auditLink: "查看完整报告",
    auditIntro:
      "于 2026-12-22 抽样审计 20 个知名开发者、文档与 AI 站点，其中 16 个返回非 HTML 的 HTTP 200 响应，尚无站点达到 extended 级别。",
    legRec: "Recommended 5 (25%)",
    legCore: "仅 Core 11 (55%)",
    legMiss: "HTTP 404 4 (20%)",
    thObs: "观察项",
    thRes: "统计结果",
    thDetail: "样本说明",
    r1Obs: "Content-Type 分布",
    r1Res: "13 plain / 3 markdown",
    r1Detail: "<code>text/markdown</code> 见于 Stripe、Cursor 与 GitHub 文档",
    r2Obs: "缺少条目描述",
    r2Res: "10 / 16 个在线文件",
    r2Detail: "阻碍达到 recommended 级别的最常见问题",
    r3Obs: "缺少引用摘要",
    r3Res: "6 / 16 个在线文件",
    r3Detail: "H1 标题后未提供 blockquote 概述",
    r4Obs: "体积最大的索引",
    r4Res: "100 至 160 KB",
    r4Detail: "Anthropic（923 条）、Stripe（485 条）、Supabase（966 条）",
    footerBrand: "llms.txt 工作小组",
  },
  ja: {
    lang: "ja",
    title: "llms.txt ワーキンググループ",
    description:
      "コミュニティ発足・主導で llms.txt の非拘束な仕様書、ゼロ依存バリデータ、実証レポートを公開しています。",
    brand: "llms.txt ワーキンググループ",
    navSpec: "仕様書",
    navValidator: "バリデータ",
    navReports: "レポート",
    heroTitle: "明快で非拘束な llms.txt 仕様",
    heroLead:
      'コミュニティメンバーが発足・主導するワーキンググループです。統合仕様書、ゼロ依存ツール、実証監査レポートを公開し、ウェブ全体での <code>llms.txt</code> の普及を推進します。',
    btnSpec: "Draft 1.0 を読む",
    btnLlms: "このサイトの llms.txt",
    heroNote:
      "当組織が公開する文書はすべて参考情報であり強制力はありません。CC0 1.0 Universal で提供されます。",
    tabSource: "llms.txt ソース",
    tabCheck: "検証出力",
    workHeading: "主な取り組み",
    workSpecTitle: "フォーマット仕様",
    workSpecMeta: "Working Draft 1.0",
    workSpecDesc:
      '<code>llmstxt.org</code> v1 および v2/v2.1（<code>Base URL:</code>、リンク関係、<code>## Optional</code> 互換）、<code>llms-full.txt</code> や <code>Accept: text/markdown</code> などのエコシステム慣習、RFC 2119 に基づく HTTP・セキュリティ指針を統合しています。',
    workValTitle: "リファレンス検証ツール",
    workValMeta: "@llms-txt-wg/validator 0.1.1",
    workValDesc:
      'ゼロ依存の TypeScript CLI およびライブラリ。ローカルファイルや公開 URL を <code>core</code> / <code>recommended</code> / <code>extended</code> 基準で検証し、HTML フォールバック、説明文不足、重複 URL、不正スキームを検出します。',
    copyBtn: "コピー",
    copiedBtn: "コピー済み",
    copyFallback: "手動で選択してください",
    workRepTitle: "実証レポート",
    workRepMeta: "2026年12月調査",
    workRepDesc:
      "主要な開発者向け・AI ドキュメントサイトにおける導入状況、メディアタイプ、ファイルサイズ、よくある記述不備を再現可能なスクリプトと生 JSON データ付きで記録しています。",
    auditHeading: "2026年12月 監査スナップショット",
    auditLink: "レポート全文を読む",
    auditIntro:
      "2026-12-22 に有名な開発者・ドキュメント・AI サイト 20 件を調査したところ、16 件が非 HTML の HTTP 200 を返しました。extended 基準に到達したサイトはまだありません。",
    legRec: "Recommended 5 (25%)",
    legCore: "Core のみ 11 (55%)",
    legMiss: "HTTP 404 4 (20%)",
    thObs: "観測項目",
    thRes: "結果",
    thDetail: "詳細",
    r1Obs: "Content-Type の分布",
    r1Res: "13 plain / 3 markdown",
    r1Detail: "<code>text/markdown</code> は Stripe・Cursor・GitHub docs で採用",
    r2Obs: "説明文の欠落",
    r2Res: "16 件中 10 件",
    r2Detail: "recommended 基準達成を妨げる最多の課題",
    r3Obs: "要約引用の欠落",
    r3Res: "16 件中 6 件",
    r3Detail: "H1 見出し直後の blockquote が未記載",
    r4Obs: "最大規模のインデックス",
    r4Res: "100〜160 KB",
    r4Detail: "Anthropic（923件）、Stripe（485件）、Supabase（966件）",
    footerBrand: "llms.txt ワーキンググループ",
  },
};

function detectLanguage() {
  const saved = localStorage.getItem("llms-txt-wg-lang");
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("zh")) return "zh-CN";
  if (nav.startsWith("ja")) return "ja";
  return "en";
}

function applyLanguage(code) {
  const dict = I18N[code] || I18N.en;
  document.documentElement.lang = dict.lang;
  document.title = dict.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", dict.description);

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  }
  for (const el of document.querySelectorAll("[data-i18n-html]")) {
    const key = el.getAttribute("data-i18n-html");
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  }

  for (const btn of document.querySelectorAll(".lang-btn")) {
    const active = btn.getAttribute("data-lang") === code;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
  localStorage.setItem("llms-txt-wg-lang", code);
  window.__currentLangDict = dict;
}

const initial = detectLanguage();
applyLanguage(initial);
for (const btn of document.querySelectorAll(".lang-btn")) {
  btn.addEventListener("click", () => {
    const lang = btn.getAttribute("data-lang");
    if (lang) applyLanguage(lang);
  });
}

const tabs = document.querySelectorAll(".tab");
const panels = {
  "tab-source": document.getElementById("panel-source"),
  "tab-check": document.getElementById("panel-check"),
};

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    for (const t of tabs) {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      panels[t.id].hidden = !active;
    }
  });
}

const copyBtn = document.querySelector("[data-copy-target]");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const el = document.getElementById(copyBtn.getAttribute("data-copy-target"));
    if (!el) return;
    const dict = window.__currentLangDict || I18N.en;
    try {
      await navigator.clipboard.writeText(el.textContent.trim());
      copyBtn.textContent = dict.copiedBtn;
      setTimeout(() => {
        const cur = window.__currentLangDict || I18N.en;
        copyBtn.textContent = cur.copyBtn;
      }, 1600);
    } catch {
      copyBtn.textContent = dict.copyFallback;
    }
  });
}
