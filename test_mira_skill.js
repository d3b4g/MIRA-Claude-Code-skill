#!/usr/bin/env node
// MIRA Skill Test Runner — 25 test cases
// Usage: ANTHROPIC_API_KEY=sk-ant-... node test_mira_skill.js

const fs = require("fs");
const path = require("path");

const API_KEY = process.env.ANTHROPIC_API_KEY;
if (!API_KEY) {
  console.error("Error: set ANTHROPIC_API_KEY environment variable first.");
  console.error("  export ANTHROPIC_API_KEY=sk-ant-...");
  process.exit(1);
}

const SKILL = fs.readFileSync(path.join(__dirname, "SKILL.md"), "utf8");

const TESTS = [
  // --- GST ---
  {
    name: "TGST rate post Jul 2025",
    q: "What TGST rate do I charge at my tourist resort for stays in August 2025? Give rate and currency only.",
    correct: "17% USD",
    check: (t) => t.includes("17") && /usd|\$/i.test(t),
  },
  {
    name: "GGST currency",
    q: "I run a retail shop in Male. Do I remit GGST in MVR or USD?",
    correct: "MVR",
    check: (t) => /\bMVR\b/.test(t) && !/GGST.*USD|remit.*USD/i.test(t),
  },
  {
    name: "GST nil return mandatory",
    q: "Our guesthouse had zero bookings this quarter. Must we still file a GST return?",
    correct: "Yes — mandatory",
    check: (t) => /yes|mandatory|must|required/i.test(t),
  },
  {
    name: "GST monthly deadline",
    q: "What is the exact due date for a monthly GST return? Give just the day number.",
    correct: "28th",
    check: (t) => t.includes("28"),
  },
  {
    name: "GST quarterly Q1 deadline",
    q: "When is the GST return due for the Jan–Mar quarter?",
    correct: "28 April",
    check: (t) => t.includes("28") && /april|apr/i.test(t),
  },
  {
    name: "TGST pre Jul 2025 rate",
    q: "What was the TGST rate for tourism stays in January 2025?",
    correct: "16%",
    check: (t) => t.includes("16"),
  },
  {
    name: "GST registration threshold",
    q: "At what annual turnover must a general business register for GST in Maldives?",
    correct: "MVR 1,000,000",
    check: (t) => t.includes("1,000,000") || t.includes("1000000") || t.includes("1 million"),
  },
  {
    name: "Plastic Bag Fee — no separate form",
    q: "Does the Plastic Bag Fee require a separate return to MIRA, or is it declared elsewhere?",
    correct: "Declared inside the GST return",
    check: (t) => /gst return|gst form|gst statement/i.test(t),
  },

  // --- Income Tax ---
  {
    name: "IT annual return deadline",
    q: "When is the annual income tax return (MIRA 604) due for tax year 2024?",
    correct: "30 June 2025",
    check: (t) => /jun/i.test(t) && t.includes("30"),
  },
  {
    name: "IT company tax-free threshold",
    q: "What is the income tax-free threshold for a private limited company in Maldives?",
    correct: "MVR 500,000",
    check: (t) => t.includes("500,000") || t.includes("500000"),
  },
  {
    name: "IT individual tax-free threshold",
    q: "What is the income tax-free threshold for an individual in Maldives per year?",
    correct: "MVR 720,000",
    check: (t) => t.includes("720,000") || t.includes("720000"),
  },
  {
    name: "IT 1st interim deadline",
    q: "When is the 1st interim income tax return (MIRA 603) due for tax year 2025?",
    correct: "31 July 2025",
    check: (t) => t.includes("31") && /july|jul/i.test(t),
  },
  {
    name: "IT 2nd interim deadline",
    q: "When is the 2nd interim income tax return due for tax year 2025?",
    correct: "31 January 2026",
    check: (t) => t.includes("31") && /january|jan/i.test(t),
  },
  {
    name: "BPT vs Income Tax post 2020",
    q: "Filing company tax for year 2022 — is it BPT or Income Tax? Which form?",
    correct: "Income Tax, MIRA 604",
    check: (t) => /income tax/i.test(t) && /604/.test(t),
  },
  {
    name: "IT auditor report threshold",
    q: "At what annual income is an Auditor's Report required with the income tax return?",
    correct: "MVR 10,000,000",
    check: (t) => t.includes("10,000,000") || t.includes("10 million") || t.includes("10000000"),
  },

  // --- EWT ---
  {
    name: "EWT computation base",
    q: "Employee earns MVR 80,000/month gross and contributes MVR 3,000/month to MRPS. What is the EWT base?",
    correct: "MVR 77,000",
    check: (t) => t.includes("77,000") || t.includes("77000"),
  },
  {
    name: "EWT deadline",
    q: "When is the employee withholding tax return and payment due each month?",
    correct: "15th of following month",
    check: (t) => t.includes("15"),
  },

  // --- NWT ---
  {
    name: "NWT deadline",
    q: "We paid a foreign consultant in March. When is MIRA 602 due?",
    correct: "15th April",
    check: (t) => t.includes("15"),
  },
  {
    name: "NWT nil return treaty",
    q: "Payment to a Singapore company is NWT-exempt under a tax treaty. Do we still file MIRA 602?",
    correct: "Yes — still required",
    check: (t) => /yes|still|must|required|mandatory/i.test(t),
  },
  {
    name: "NRC withholding rate",
    q: "We hired a foreign construction company to build in Maldives. What NWT rate applies to their service fees?",
    correct: "5%",
    check: (t) => /\b5%|\b5 percent/i.test(t),
  },
  {
    name: "NWT interest bank exception",
    q: "Do we need to withhold NWT on interest paid to a bank approved by MIRA?",
    correct: "No — exempt",
    check: (t) => /no|not|exempt|exception/i.test(t),
  },
  {
    name: "NWT dividends rate",
    q: "What is the NWT rate on dividends paid to a non-resident?",
    correct: "0%",
    check: (t) => /\b0%|zero|nil|no.*tax|exempt/i.test(t),
  },

  // --- Green Tax ---
  {
    name: "Green Tax rate large resort",
    q: "What is the Green Tax rate per tourist per day at a tourist resort with 200 rooms?",
    correct: "USD 12",
    check: (t) => t.includes("12") && /usd|\$/i.test(t),
  },
  {
    name: "Green Tax rate small guesthouse",
    q: "What is the Green Tax rate at a 30-room guesthouse on an inhabited island?",
    correct: "USD 6",
    check: (t) => t.includes("6") && /usd|\$/i.test(t),
  },
  {
    name: "Green Tax children exemption",
    q: "At what age are children exempt from Green Tax in Maldives?",
    correct: "Under 2 years",
    check: (t) => /\b2\b|two years|age of 2/i.test(t),
  },
];

async function callAPI(question, withSkill) {
  const system = withSkill
    ? `You are a Maldives tax expert. Answer in 1-2 sentences. Be direct and specific.\n\n${SKILL}`
    : `You are a Maldives tax expert. Answer in 1-2 sentences. Be direct and specific.`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "anthropic-version": "2023-06-01",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 200,
      system,
      messages: [{ role: "user", content: question }],
    }),
  });

  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.content?.[0]?.text || "No response";
}

const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const DIM = "\x1b[2m";
const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const YELLOW = "\x1b[33m";

async function run() {
  console.log(`\n${BOLD}MIRA Skill Test Runner — ${TESTS.length} test cases${RESET}`);
  console.log(`${"─".repeat(90)}\n`);

  let withScore = 0;
  let withoutScore = 0;
  const failures = [];

  for (let i = 0; i < TESTS.length; i++) {
    const test = TESTS[i];
    process.stdout.write(`[${String(i + 1).padStart(2)}/${TESTS.length}] ${test.name.padEnd(38)}`);

    const [withAns, withoutAns] = await Promise.all([
      callAPI(test.q, true),
      callAPI(test.q, false),
    ]);

    const withPass = test.check(withAns);
    const withoutPass = test.check(withoutAns);
    if (withPass) withScore++;
    if (withoutPass) withoutScore++;

    const withLabel = withPass ? `${GREEN}PASS${RESET}` : `${RED}FAIL${RESET}`;
    const withoutLabel = withoutPass ? `${GREEN}PASS${RESET}` : `${RED}FAIL${RESET}`;
    console.log(`skill: ${withLabel}  |  base: ${withoutLabel}`);

    if (!withPass || !withoutPass) {
      failures.push({ test, withAns, withoutAns, withPass, withoutPass });
    }
  }

  console.log(`\n${"─".repeat(90)}`);
  console.log(`${BOLD}Results${RESET}`);
  console.log(`  With skill   : ${withScore === TESTS.length ? GREEN : RED}${withScore}/${TESTS.length}${RESET}`);
  console.log(`  Without skill: ${withoutScore === TESTS.length ? GREEN : YELLOW}${withoutScore}/${TESTS.length}${RESET}\n`);

  if (failures.length > 0) {
    console.log(`${BOLD}Failures detail${RESET}`);
    console.log(`${"─".repeat(90)}`);
    for (const f of failures) {
      console.log(`\n${BOLD}${f.test.name}${RESET}`);
      console.log(`  Q        : ${f.test.q}`);
      console.log(`  Expected : ${f.test.correct}`);
      if (!f.withPass)
        console.log(`  ${RED}With skill${RESET}  : ${f.withAns.replace(/\n/g, " ")}`);
      if (!f.withoutPass)
        console.log(`  ${YELLOW}Without${RESET}     : ${f.withoutAns.replace(/\n/g, " ")}`);
    }
  }

  console.log();
}

run().catch((e) => {
  console.error("Fatal error:", e.message);
  process.exit(1);
});
