export class ParseError extends Error {
  constructor(message) {
    super(message);
    this.name = "ParseError";
  }
}

export function extractDocument(input) {
  const text = String(input).replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const open = /```(?:markdown|md|yaml|yml)?[^\n]*\n([\s\S]*)/i.exec(text);
  if (open) {
    const rest = open[1].replace(/^\n/, "");
    if (rest.trimStart().startsWith("---")) {
      const closeIdx = rest.lastIndexOf("\n```");
      if (closeIdx !== -1) return rest.slice(0, closeIdx).trimEnd() + "\n";
    }
  }
  const fence = /```(?:markdown|md|yaml|yml)?[^\n]*\n([\s\S]*?)```/gi;
  let match;
  while ((match = fence.exec(text))) {
    const inner = match[1].replace(/^\n/, "");
    if (inner.trimStart().startsWith("---")) return inner;
  }
  return text;
}

function parseScalar(raw) {
  const value = String(raw).trim();
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null" || value === "~" || value === "") return value === "" ? "" : null;
  if (/^-?\d+$/.test(value)) return Number(value);
  if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
    try {
      return JSON.parse(value);
    } catch {
      throw new ParseError("מחרוזת במירכאות לא תקינה");
    }
  }
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value;
}

export function parseYamlSubset(yaml) {
  const lines = String(yaml).replace(/\r\n/g, "\n").split("\n");
  const data = {};
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim() || /^\s*#/.test(line)) {
      index += 1;
      continue;
    }
    if (/^\s/.test(line)) {
      throw new ParseError("הזחה לא צפויה ב־front matter");
    }
    const match = /^([A-Za-z0-9_]+)\s*:\s*(.*)$/.exec(line);
    if (!match) throw new ParseError("שורה לא מובנת ב־front matter");
    const key = match[1];
    const rest = match[2].trim();

    if (rest === "|" || rest === "|-") {
      index += 1;
      const block = [];
      while (index < lines.length) {
        const current = lines[index];
        if (current.trim() === "") {
          let look = index + 1;
          while (look < lines.length && lines[look].trim() === "") look += 1;
          if (look < lines.length && lines[look].startsWith("  ")) {
            block.push("");
            index += 1;
            continue;
          }
          break;
        }
        if (!current.startsWith("  ")) break;
        block.push(current.slice(2));
        index += 1;
      }
      data[key] = block.join("\n").trim();
      continue;
    }

    if (rest === "") {
      const items = [];
      let cursor = index + 1;
      if (cursor < lines.length && /^\s*-\s+/.test(lines[cursor])) {
        while (cursor < lines.length && /^\s*-\s+/.test(lines[cursor])) {
          items.push(parseScalar(lines[cursor].replace(/^\s*-\s+/, "")));
          cursor += 1;
        }
        data[key] = items;
        index = cursor;
        continue;
      }
      data[key] = "";
      index += 1;
      continue;
    }

    data[key] = parseScalar(rest);
    index += 1;
  }

  return data;
}

export function parseProjectFile(input) {
  const documentText = extractDocument(input).replace(/\r\n/g, "\n").trim();
  const lines = documentText.split("\n");
  if (lines[0].trim() !== "---") {
    throw new ParseError("הקובץ צריך להתחיל בשורת ---");
  }
  let close = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim() === "---") {
      close = i;
      break;
    }
  }
  if (close === -1) throw new ParseError("חסר סוגר --- לחלק העליון של הקובץ");
  const data = parseYamlSubset(lines.slice(1, close).join("\n"));
  const body = lines.slice(close + 1).join("\n").replace(/^\n/, "");
  return { data, body, document: documentText.endsWith("\n") ? documentText : `${documentText}\n` };
}
