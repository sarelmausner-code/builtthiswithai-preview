import { publicCredit } from "./credit.js";
import { knownKeys, categories, difficulties, buildTimes, verificationStatuses, linkFields } from "./vocab.js";

const SECRET_PATTERNS = [
  { id: "provider-key", re: /\bsk-[A-Za-z0-9]{8,}/ },
  { id: "aws", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: "private-key", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { id: "slack", re: /\bxox[baprs]-[A-Za-z0-9-]{10,}/ },
  { id: "github", re: /\b(?:ghp_|github_pat_|gho_|ghu_|ghs_)[A-Za-z0-9_]{10,}/ },
  { id: "bearer", re: /\bBearer\s+[A-Za-z0-9\-._~+/]{16,}/ },
  { id: "assignment", re: /\b(?:api[_-]?key|secret|token|password)\b\s*[:=]\s*["']?[A-Za-z0-9_\-]{12,}/i },
];

export function findSecrets(text) {
  const hits = [];
  const source = String(text || "");
  for (const pattern of SECRET_PATTERNS) {
    if (pattern.re.test(source)) hits.push(pattern.id);
  }
  return hits;
}

export function splitList(value) {
  return String(value || "")
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function asList(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (value == null || value === "") return [];
  return [String(value).trim()].filter(Boolean);
}

function asText(value) {
  return String(value ?? "").trim();
}

export function normalizeProject(data, { slug, body = "", raw = "" } = {}) {
  const score = data.verification_score;
  return {
    slug,
    body,
    raw,
    name: asText(data.name),
    one_liner: asText(data.one_liner),
    what_it_does: asText(data.what_it_does),
    problem: asText(data.problem),
    models: asList(data.models),
    tools: asList(data.tools),
    models_detail: asText(data.models_detail),
    category: asText(data.category),
    difficulty: asText(data.difficulty),
    build_time: asText(data.build_time),
    needs_paid_services: asText(data.needs_paid_services),
    screenshot_captions: asList(data.screenshot_captions),
    screenshot_files: asList(data.screenshot_files),
    screenshot_labels: asList(data.screenshot_labels),
    credit_mode: asText(data.credit_mode) || "pending",
    creator_name: asText(data.creator_name),
    link_website: asText(data.link_website),
    link_x: asText(data.link_x),
    link_instagram: asText(data.link_instagram),
    link_github: asText(data.link_github),
    link_email: asText(data.link_email),
    verification_status: asText(data.verification_status) || "לא נבדק",
    verification_score: score == null || score === "" ? null : Number(score),
    verification_note: asText(data.verification_note),
    draft: data.draft === true,
    placeholder_note: asText(data.placeholder_note),
    source_url: asText(data.source_url),
    source_home: asText(data.source_home),
    facts_checked_on: asText(data.facts_checked_on),
    order: Number(data.order ?? 999),
    prompt_file: asText(data.prompt_file),
    page_body: asText(data.page_body),
    demo: asText(data.demo),
  };
}

export function unknownKeys(data) {
  return Object.keys(data).filter((key) => !knownKeys.includes(key));
}

function yamlQuote(value) {
  return JSON.stringify(String(value));
}

function yamlBlock(key, value) {
  const lines = String(value).replace(/\s+$/, "").split("\n");
  return `${key}: |\n${lines.map((line) => `  ${line}`).join("\n")}`;
}

function yamlList(key, items) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length) return `${key}: []`;
  return `${key}:\n${list.map((item) => `  - ${yamlQuote(item)}`).join("\n")}`;
}

export function serializeProject(card, body) {
  const lines = [
    `name: ${yamlQuote(card.name)}`,
    `one_liner: ${yamlQuote(card.one_liner)}`,
  ];
  lines.push(card.what_it_does.includes("\n") ? yamlBlock("what_it_does", card.what_it_does) : `what_it_does: ${yamlQuote(card.what_it_does)}`);
  lines.push(card.problem.includes("\n") ? yamlBlock("problem", card.problem) : `problem: ${yamlQuote(card.problem)}`);
  lines.push(yamlList("models", card.models));
  lines.push(yamlList("tools", card.tools));
  if (card.models_detail) lines.push(`models_detail: ${yamlQuote(card.models_detail)}`);
  lines.push(`category: ${yamlQuote(card.category)}`);
  lines.push(`difficulty: ${yamlQuote(card.difficulty)}`);
  lines.push(`build_time: ${yamlQuote(card.build_time)}`);
  lines.push(`needs_paid_services: ${yamlQuote(card.needs_paid_services)}`);
  lines.push(yamlList("screenshot_captions", card.screenshot_captions));
  if (card.credit_mode) lines.push(`credit_mode: ${yamlQuote(card.credit_mode)}`);
  if (card.credit_mode === "display_name" || card.credit_mode === "full_name") {
    lines.push(`creator_name: ${yamlQuote(card.creator_name || "")}`);
    for (const field of linkFields) {
      if (card[field.key]) lines.push(`${field.key}: ${yamlQuote(card[field.key])}`);
    }
  }
  lines.push(`verification_status: "לא נבדק"`);
  const front = lines.join("\n");
  const prose = String(body || "").replace(/^\n+/, "").replace(/\s+$/, "");
  return `---\n${front}\n---\n\n${prose}\n`;
}

export function normalizeHttpUrl(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return raw;
  return `https://${raw}`;
}

function validHttp(url) {
  try {
    const normalized = normalizeHttpUrl(url);
    const parsed = new URL(normalized);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
    return parsed.hostname.includes(".") && !/\s/.test(normalized);
  } catch {
    return false;
  }
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateSubmission({ card, body, screenshots, consent }) {
  const errors = [];
  const oneLiner = String(card.one_liner || "");
  const creatorName = String(card.creator_name || "");
  if (!card.name) errors.push("חסר שם לפרויקט");
  if (!oneLiner.trim()) errors.push("חסר משפט פתיחה");
  if ([...oneLiner].length > 140) errors.push("משפט הפתיחה ארוך מ-140 תווים");
  if (!card.what_it_does) errors.push("חסר תיאור של מה הפרויקט עושה");
  if (!card.problem) errors.push("חסר תיאור הבעיה");
  if (!card.models.length) errors.push("חסר לפחות מודל אחד");
  if (!card.tools.length) errors.push("חסר לפחות כלי אחד");
  if (!categories.includes(card.category)) errors.push("צריך לבחור קטגוריה מהרשימה");
  if (!difficulties.includes(card.difficulty)) errors.push("צריך לבחור רמת קושי");
  if (!buildTimes.includes(card.build_time)) errors.push("צריך לבחור זמן בנייה");
  if (!card.needs_paid_services) errors.push("חסר אם נדרש שירות בתשלום");
  if (!String(body || "").trim()) errors.push("חסר גוף קובץ הפרומפט");
  if (!["anonymous", "display_name", "full_name"].includes(card.credit_mode)) {
    errors.push("צריך לבחור איך להופיע בקרדיט");
  }
  if ((card.credit_mode === "display_name" || card.credit_mode === "full_name") && !creatorName.trim()) {
    errors.push("חסר השם שיופיע בכרטיס");
  }
  if (card.credit_mode !== "anonymous") {
    for (const field of linkFields) {
      const value = String(card[field.key] || "").trim();
      if (!value || !card[`${field.key}_show`]) continue;
      if (field.key === "link_email" && !validEmail(value)) errors.push("האימייל לא נראה תקין");
      if (field.key !== "link_email" && !validHttp(value)) errors.push(`הקישור בשדה ${field.label} צריך להיות כתובת מלאה`);
    }
  }
  if (!screenshots.length) errors.push("צריך לפחות צילום מסך אחד");
  if (screenshots.length > 4) errors.push("אפשר לצרף עד 4 צילומי מסך");
  if (!consent.ownership || !consent.publication || !consent.noSecrets) {
    errors.push("צריך לאשר את שלוש ההצהרות");
  }
  const secrets = findSecrets(`${serializeProject(card, body)}\n${card.what_it_does}\n${card.problem}`);
  if (secrets.length) errors.push("נראה שנשאר סוד בקובץ. החליפו אותו ב־<YOUR_API_KEY> לפני האישור");
  return errors;
}

export function publishedCard(card, screenshots) {
  const next = {
    ...card,
    screenshot_captions: screenshots.map((shot) => shot.caption || ""),
    verification_status: "לא נבדק",
    verification_score: null,
  };
  if (next.credit_mode === "anonymous") {
    next.creator_name = "";
    for (const field of linkFields) next[field.key] = "";
  } else {
    for (const field of linkFields) {
      if (!next[`${field.key}_show`]) {
        next[field.key] = "";
      } else if (field.key !== "link_email" && next[field.key]) {
        next[field.key] = normalizeHttpUrl(next[field.key]);
      }
    }
  }
  return next;
}

export function buildPayload({ brand, card, body, screenshots, consent }) {
  const clean = publishedCard(card, screenshots);
  const credit = publicCredit(clean);
  return {
    type: "project-submission",
    version: 1,
    brand,
    created_at: new Date().toISOString(),
    card: {
      name: clean.name,
      one_liner: clean.one_liner,
      what_it_does: clean.what_it_does,
      problem: clean.problem,
      models: clean.models,
      tools: clean.tools,
      category: clean.category,
      difficulty: clean.difficulty,
      build_time: clean.build_time,
      needs_paid_services: clean.needs_paid_services,
      screenshot_captions: clean.screenshot_captions,
      credit_mode: clean.credit_mode,
      creator_label: credit.label,
      public_links: credit.links.map((link) => ({ label: link.label, href: link.href })),
      verification_status: "לא נבדק",
    },
    screenshots: screenshots.map((shot) => ({
      filename: shot.filename,
      type: shot.type,
      bytes: shot.bytes,
      caption: shot.caption,
    })),
    consent: {
      ownership: Boolean(consent.ownership),
      publication: Boolean(consent.publication),
      no_secrets: Boolean(consent.noSecrets),
    },
    replication_markdown: serializeProject(clean, body),
    delivery_note: "צילומי המסך נשמרים באחסון הפרטי של הצוות ונבדקים לפני פרסום.",
  };
}

export function seedErrors(project) {
  const errors = [];
  if (!project.name) errors.push(`${project.slug}: missing name`);
  if (!project.one_liner || [...project.one_liner].length > 140) errors.push(`${project.slug}: one_liner`);
  if (!project.what_it_does || !project.problem) errors.push(`${project.slug}: missing story`);
  if (!categories.includes(project.category)) errors.push(`${project.slug}: category`);
  if (!difficulties.includes(project.difficulty)) errors.push(`${project.slug}: difficulty`);
  if (!buildTimes.includes(project.build_time)) errors.push(`${project.slug}: build_time`);
  if (!verificationStatuses.includes(project.verification_status)) errors.push(`${project.slug}: status`);
  if (!["anonymous", "display_name", "full_name", "pending"].includes(project.credit_mode)) {
    errors.push(`${project.slug}: credit`);
  }
  if (project.credit_mode === "pending" && (project.creator_name || linkFields.some((field) => project[field.key]))) {
    errors.push(`${project.slug}: pending credit must stay empty`);
  }
  if ((project.credit_mode === "full_name" || project.credit_mode === "display_name") && !project.creator_name) {
    errors.push(`${project.slug}: missing creator`);
  }
  if (project.verification_status !== "נבדק" && project.verification_score != null) {
    errors.push(`${project.slug}: score without verified status`);
  }
  if (!project.draft && !project.prompt_file && !/## 8\. Acceptance tests/.test(project.body)) errors.push(`${project.slug}: missing tests`);
  if (project.draft && !/draft placeholder/.test(project.body)) errors.push(`${project.slug}: draft marker`);
  if (findSecrets(project.raw).length) errors.push(`${project.slug}: secret pattern`);
  return errors;
}
