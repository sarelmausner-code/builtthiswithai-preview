import { linkFields } from "./vocab.js";

export function publicCredit(card) {
  const mode = card.credit_mode || "pending";
  if (mode === "anonymous") {
    return { mode, label: "יוצר אנונימי", links: [] };
  }
  if (mode === "pending") {
    return { mode, label: "ממתין לאישור הקרדיט", links: [] };
  }
  const links = [];
  for (const field of linkFields) {
    const raw = String(card[field.key] || "").trim();
    if (!raw) continue;
    if (field.key === "link_email") {
      links.push({ type: "email", label: "אימייל", href: `mailto:${raw}`, text: raw });
    } else {
      links.push({ type: field.key.replace("link_", ""), label: field.label, href: raw, text: field.label });
    }
  }
  const name = String(card.creator_name || "").trim();
  return { mode, label: name || "קרדיט לא צוין", links };
}

export function statusLabel(card) {
  if (card.verification_status === "נבדק" && Number.isFinite(card.verification_score)) {
    return `נבדק · ${card.verification_score}`;
  }
  return card.verification_status || "לא נבדק";
}
