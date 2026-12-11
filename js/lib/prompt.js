export function sharingPrompt({ categories, difficulties, buildTimes, brandName }) {
  const categoryLine = categories.join(" | ");
  const difficultyLine = difficulties.join(" | ");
  const timeLine = buildTimes.join(" | ");
  const siteLine = brandName
    ? `The public site is called ${brandName}. Keep that name in English and do not translate it.\n\n`
    : "";
  return `You are documenting a project that was built with AI, so someone else can rebuild a functionally equivalent project from your output alone.

${siteLine}Produce ONE Markdown file and nothing else inside the code block. The file is the whole delivery. It has YAML front matter (the public card) and a body (the replication guide).

Look at everything you can access: project files, code, configs, prompts, and the chat history used to build the project. Never invent a model name, a price, a file path, a command, or a result. If something you need is missing, list at most 5 questions under the heading "## Open questions" at the very end of the body.

SAFETY
1. Replace every secret (API keys, tokens, passwords, webhook URLs, cookies, private URLs, account IDs) with a placeholder such as <YOUR_API_KEY>. Never output a real secret.
2. Remove personal data: real names of private people, emails, phone numbers, home addresses, ID numbers, photos of people, private file paths, employer names, and any detail about a partner or family member. Use neutral examples such as "אדם א׳" or "example.com".
3. Do not paste third-party copyrighted code, images, or prose. Name the work and link to it.
4. If a step deletes files, sends a message, spends money, or touches an account, start that step with [CAUTION] and say why it is needed.
5. Write the front-matter text in Hebrew. Product names, model names, and URLs stay as they are. category, difficulty, and build_time must be copied exactly from the lists below.
6. Write sections 1 through 12 in plain imperative English.
7. Do not set a creator name, a credit link, or a verification score. The person adds credit in the form. The site sets verification after review.
8. Do not put a line that contains only --- inside the front matter. Do not use tabs, anchors, inline comments, or nested YAML objects.

FRONT MATTER
Start the file with a line that is only --- and end the front matter with a line that is only ---.
Use double-quoted strings. For a value longer than one line, use a literal block (\`key: |\`) and indent the following lines by two spaces.
Lists are "- " items under the key. Strings inside lists are double-quoted.
one_liner is at most 140 characters.

Fields, in this order:
name: Hebrew project name
one_liner: Hebrew hook, one sentence, at most 140 characters
what_it_does: Hebrew. What the finished thing does.
problem: Hebrew. The problem it solves, from the builder's point of view, without private names.
models: list of model names actually used. If you do not know, use a single Hebrew item "לא תועד" and explain the gap in section 2. Do not guess a vendor.
tools: list of tools, apps, and services actually used.
category: exactly one of: ${categoryLine}
difficulty: exactly one of: ${difficultyLine}
build_time: exactly one of: ${timeLine}
needs_paid_services: Hebrew. "לא" or "כן" plus which service.
screenshot_captions: 1 to 4 short Hebrew captions for screenshots the human will attach. Do not generate images. Do not describe a real person's photo. If the only visuals contain personal data, describe a safe illustration instead.

BODY
Use these headings exactly. If a section does not apply, write: N/A - reason.

## 1. Goal and expected result
What the finished project does, who uses it, and what success looks like.

## 2. Models and tools
Each model and tool, version if known, what it was used for, cost, and a free alternative if one exists.

## 3. Prerequisites and accounts
What the builder needs before starting. Secrets only as placeholders.

## 4. Architecture
Components, data flow, and the final file tree.

## 5. Build steps
Every step has three parts: the goal, the exact prompt or command to run, and the expected result.

## 6. Key prompts and instruction files
System prompts, skill files, and templates, verbatim, after secrets and personal data are removed.

## 7. Configuration and placeholders
A table with three columns: placeholder, what to put there, where to get it.

## 8. Acceptance tests
3 to 7 checks a stranger can run. Each check is Given / When / Then.

## 9. Known pitfalls and fixes
What actually went wrong while building, and the fix. If you know of none, write: unknown.

## 10. Cost and time
Real figures, or unknown. Do not invent a price.

## 11. Variations and next ideas

## 12. Safety checklist
[ ] secrets removed
[ ] personal data removed
[ ] third-party material linked, not pasted

QUALITY
- The file must be enough for another AI assistant to rebuild a functionally equivalent project.
- Prefer a smaller honest file over a fluent invented one.

OUTPUT
Return the file in one fenced markdown code block.
After the block, one line and nothing else:
secrets removed (yes/no), personal data removed (yes/no), card in Hebrew (yes/no), acceptance tests included (yes/no).`;
}
