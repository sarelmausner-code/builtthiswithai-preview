export const categories = [
  "פרודוקטיביות",
  "בית ומשפחה",
  "כסף",
  "יצירה ומדיה",
  "לימודים",
  "עבודה ועסק",
  "כיף ומשחקים",
  "אוטומציה",
  "אחר",
];

export const difficulties = ["קל", "בינוני", "מתקדם"];

export const buildTimes = ["עד שעה", "כמה שעות", "יום ויותר"];

export const verificationStatuses = ["נבדק", "נבדק חלקית", "לא נבדק"];

export const creditModes = [
  {
    id: "anonymous",
    label: "אנונימי",
    hint: "בכרטיס יופיע «יוצר אנונימי», בלי שם ובלי קישורים",
  },
  {
    id: "display_name",
    label: "שם תצוגה או כינוי",
    hint: "כל שם שתבחרו להציג",
  },
  {
    id: "full_name",
    label: "שם מלא",
    hint: "השם המלא שיופיע בכרטיס",
  },
];

export const editorCreditModes = ["pending"];

export const linkFields = [
  { key: "link_website", label: "אתר", placeholder: "https://example.com" },
  { key: "link_x", label: "X", placeholder: "https://x.com/name" },
  { key: "link_instagram", label: "אינסטגרם", placeholder: "https://instagram.com/name" },
  { key: "link_github", label: "GitHub", placeholder: "https://github.com/name" },
  { key: "link_email", label: "אימייל", placeholder: "name@example.com" },
];

export const knownKeys = [
  "name",
  "one_liner",
  "what_it_does",
  "problem",
  "models",
  "tools",
  "models_detail",
  "category",
  "difficulty",
  "build_time",
  "needs_paid_services",
  "screenshot_captions",
  "screenshot_files",
  "screenshot_labels",
  "credit_mode",
  "creator_name",
  "link_website",
  "link_x",
  "link_instagram",
  "link_github",
  "link_email",
  "verification_status",
  "verification_score",
  "verification_note",
  "draft",
  "placeholder_note",
  "source_url",
  "source_home",
  "facts_checked_on",
  "order",
  "prompt_file",
  "page_body",
  "demo",
];
