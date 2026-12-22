import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const source = readFileSync(0, "utf8");
const outputPath = process.argv[2] || "data/papers.json";
const codeReview = JSON.parse(readFileSync(new URL("../data/code-review.json", import.meta.url), "utf8"));
let previousPapers = [];
try {
  previousPapers = JSON.parse(readFileSync(outputPath, "utf8"));
} catch {
  previousPapers = [];
}
const previousById = new Map(previousPapers.map((paper) => [paper.id, paper]));

const methods = JSON.parse(readFileSync(new URL("../data/survey-methods.json", import.meta.url), "utf8"));

const OVERRIDES = {
  Wen2023: {
    firstInstitution: "University of Maryland",
    firstCountry: "US",
    codeStatus: "official",
    codeLink: "https://github.com/YuxinWenRick/tree-ring-watermark"
  },
  Fernandez2023: {
    codeStatus: "official",
    codeLink: "https://github.com/facebookresearch/stable_signature"
  },
  Yang2024: {
    firstInstitution: "University of Science and Technology of China",
    firstCountry: "CN",
    codeStatus: "official",
    codeLink: "https://github.com/bsmhmmlf/Gaussian-Shading"
  },
  recipe2024: {
    codeStatus: "official",
    codeLink: "https://github.com/yunqing-me/WatermarkDM"
  },
  ringid2024: {
    firstInstitution: "National University of Singapore",
    firstCountry: "SG",
    codeStatus: "official",
    codeLink: "https://github.com/showlab/RingID"
  },
  videomark2024: {
    codeStatus: "official",
    codeLink: "https://github.com/KYRIE-LI11/VideoMark"
  },
  latentwatermark2024: {
    codeStatus: "official",
    codeLink: "https://github.com/RichardSunnyMeng/LatentWatermark"
  },
  sigmark2024: {
    codeStatus: "official",
    codeLink: "https://github.com/JeremyZhao1998/SIGMark-release"
  },
  robin2024: {
    codeStatus: "third_party",
    codeLink: "https://github.com/THU-BPM/MarkDiffusion"
  },
  sfw2024: {
    codeStatus: "third_party",
    codeLink: "https://github.com/THU-BPM/MarkDiffusion"
  },
  seal2024: {
    codeStatus: "third_party",
    codeLink: "https://github.com/THU-BPM/MarkDiffusion"
  },
  videoshield2024: {
    codeStatus: "third_party",
    codeLink: "https://github.com/THU-BPM/MarkDiffusion"
  },
  gaussmarker2024: {
    codeStatus: "third_party",
    codeLink: "https://github.com/THU-BPM/MarkDiffusion"
  }
};

const AFFILIATIONS = JSON.parse(readFileSync(new URL("../data/affiliations.json", import.meta.url), "utf8"));

function clean(value = "") {
  return value
    .replace(/\\([{}%&_#$])/g, "$1")
    .replace(/[{}]/g, "")
    .replace(/\\textasciitilde/g, "~")
    .replace(/\\&/g, "&")
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\s+/g, " ")
    .replace(/,$/, "")
    .trim();
}

function field(body, name) {
  const line = body.split(/\r?\n/).find((item) =>
    new RegExp(`^\\s*${name}\\s*=`, "i").test(item)
  );
  if (!line) return "";
  return clean(line.replace(new RegExp(`^\\s*${name}\\s*=\\s*`, "i"), ""));
}

function parseAuthors(value) {
  return clean(value)
    .split(/\s+and\s+/i)
    .map((author) => author.trim())
    .filter(Boolean);
}

function linkFor(entry) {
  const arxiv = field(entry.body, "eprint");
  const doi = field(entry.body, "doi");
  const url = field(entry.body, "url");
  if (arxiv) return `https://arxiv.org/abs/${arxiv}`;
  if (doi) return `https://doi.org/${doi}`;
  if (url) return url;
  return "";
}

const entries = [];
const pattern = /^@([^\{]+)\{([^,]+),([\s\S]*?)^\}\s*$/gm;
for (const match of source.matchAll(pattern)) {
  const type = match[1].trim();
  const key = match[2].trim();
  const body = match[3];
  entries.push({ type, key, body });
}

const byKey = new Map(entries.map((entry) => [entry.key, entry]));
const missing = methods.filter(({ bibKey }) => !byKey.has(bibKey));
if (missing.length) {
  throw new Error(`Missing BibTeX keys: ${missing.map(({ bibKey }) => bibKey).join(", ")}`);
}

const papers = methods
  .map(({ bibKey: key, method, firstPublicDate, publicationYear, venue, locus, releaseSource }) => {
    const entry = byKey.get(key);
    const title = field(entry.body, "title");
    const authors = parseAuthors(field(entry.body, "author"));
    const override = { ...(AFFILIATIONS[key.toLowerCase()] || {}), ...(OVERRIDES[key] || {}) };
    const reviewedCode = codeReview.records[key.toLowerCase()] || {};
    const previous = previousById.get(key.toLowerCase()) || {};
    return {
      id: key.toLowerCase(),
      bibKey: key,
      title,
      authors,
      firstAuthor: authors[0] || "",
      method,
      year: Number(firstPublicDate.slice(0, 4)),
      publicationYear,
      venue,
      paperLink: linkFor(entry) || releaseSource,
      paperSearchLink: `https://arxiv.org/search/?query=${encodeURIComponent(title)}&searchtype=title&abstracts=show&order=-announced_date_first&size=50`,
      firstInstitution: override.firstInstitution || "Unverified",
      firstCountry: override.firstCountry || "Unverified",
      codeStatus: reviewedCode.codeStatus ?? override.codeStatus ?? "unverified",
      codeLink: reviewedCode.codeLink ?? override.codeLink ?? "",
      modality: "image",
      locus,
      inCore: true,
      source: "LocWM V4 inclusion ledger and bibliography",
      lastVerified: reviewedCode.codeStatus ? codeReview.reviewedAt : (override.codeStatus || override.firstInstitution ? "2026-08-07" : null),
      scholarCitations: previous.scholarCitations ?? null,
      scholarCitationsUpdatedAt: previous.scholarCitationsUpdatedAt ?? null,
      scholarCitationsStatus: previous.scholarCitationsStatus ?? "not_checked",
      scholarCitationsLink: previous.scholarCitationsLink ?? ""
    };
  })
  .sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));

mkdirSync(outputPath.split("/").slice(0, -1).join("/") || ".", { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(papers, null, 2)}\n`);
console.log(`Wrote ${papers.length} core papers to ${outputPath}`);
