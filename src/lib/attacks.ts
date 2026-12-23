export type Verdict =
  | { kind: "attack"; name: string; explanation: string }
  | { kind: "empty" }
  | { kind: "normal" };

type Rule = { name: string; test: RegExp; explanation: string };

// Order matters: the most specific patterns come first.
// Input is only ever matched as text. It is never executed, stored or sent.
const rules: Rule[] = [
  {
    name: "Script injection (XSS)",
    test: /<\s*\/?\s*[a-z!][^>]*>?|javascript\s*:|\bon(?:error|load|click|mouseover|focus)\s*=/i,
    explanation:
      "It tries to run the attacker's code in other visitors' browsers, and a well-built app stops it by showing whatever people type as plain text.",
  },
  {
    name: "NoSQL injection",
    test: /["'{[\s]\s*\$(?:ne|gt|gte|lt|lte|in|nin|regex|where|exists|or)\b/i,
    explanation:
      "It swaps the password for a rule that is always true, and a well-built app stops it by accepting only plain text in a login field.",
  },
  {
    name: "Path traversal",
    test: /(?:\.\.|%2e%2e)(?:[\\/]|%2f|%5c)|\/etc\/(?:passwd|shadow)/i,
    explanation:
      "It tries to climb out of the website's folder to read private files, and a well-built app stops it by never using typed text as a file path.",
  },
  {
    name: "Template injection",
    test: /\{\{.*\}\}|\$\{.*\}|<%.*%>/,
    explanation:
      "It tries to make the server run a formula hidden in the text, and a well-built app stops it by keeping typed text out of its page templates.",
  },
  {
    name: "SQL injection",
    test: /['"`]\s*(?:or|and)\b|\b(?:or|and)\b\s+['"]?\w+['"]?\s*=\s*['"]?\w+|\bunion\b[\s\S]*\bselect\b|;\s*(?:drop|delete|insert|update|alter)\b|['"`]\s*(?:--|#|;)|--\s*$/i,
    explanation:
      "It tries to rewrite the login check so it is always true, and a well-built app stops it by sending what you type to the database as data, never as a command.",
  },
  {
    name: "Command injection",
    test: /(?:;|\|\|?|&&|`|\$\()\s*(?:ls|cat|rm|curl|wget|whoami|id|ping|bash|sh|nc|powershell|cmd)\b/i,
    explanation:
      "It tries to run a command on the server itself, and a well-built app stops it by never passing typed text to the system's command line.",
  },
];

/** The longest answer, used to reserve space for the result. */
export const longest = rules.reduce((a, b) =>
  b.explanation.length > a.explanation.length ? b : a,
);

export function inspect(values: string[]): Verdict {
  if (values.every((value) => value.trim() === "")) return { kind: "empty" };
  for (const rule of rules) {
    if (values.some((value) => rule.test.test(value))) {
      return { kind: "attack", name: rule.name, explanation: rule.explanation };
    }
  }
  if (values.some((value) => value.length > 200)) {
    return {
      kind: "attack",
      name: "Oversized input",
      explanation:
        "It tries to slow the server down with far more text than a login needs, and a well-built app stops it by setting a length limit.",
    };
  }
  return { kind: "normal" };
}

export const examples = [
  { label: "Skip the password", payload: "' OR 1=1 --" },
  { label: "Run a script", payload: "<script>alert(1)</script>" },
  { label: "Read a file", payload: "../../etc/passwd" },
];
