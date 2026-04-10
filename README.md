# Claude Code Skill — MIRA Tax Authority (Maldives)

A Claude Code skill for working with Maldives tax obligations under the Maldives Inland Revenue Authority (MIRA).

When installed, Claude Code automatically knows the correct GST rates, filing deadlines, form numbers, withholding tax rules, penalty calculations, and the many quirks that trip up developers and accountants building tax-related systems for the Maldives.

---

## What This Skill Covers

- **GST** — GGST (8%, MVR) vs TGST (17%, USD), taxable periods, nil return rules, online filing thresholds
- **TGST rate history** — 16% until 30 Jun 2025, 17% from 1 Jul 2025 (7th amendment); time-of-supply cutoff logic
- **Income Tax** — individual brackets, corporate rate, tax-free thresholds, functional currency rules
- **Employee Withholding Tax (EWT)** — MRPS deduction before computing, multi-employer election (MIRA 916), monthly deadlines
- **Non-Resident Withholding Tax (NWT)** — rates by income type, nil return requirement even under treaty exemptions, USD vs MVR rules
- **Green Tax** — USD 6 or USD 12 per tourist per day depending on establishment type (updated Jan 2024)
- **Filing deadlines** — GST 28th, NWT/EWT 15th, annual IT return 30 June (not 31 Jan)
- **Penalties** — late payment (0.05%/day), late filing (MVR 50/day), record-keeping fines by business size
- **Forms** — MIRA 205, 206, 602, 604, 916, 106 with correct version numbers
- **MIRAconnect vs VaaruPay** — what goes where, mandatory online filing thresholds
- **BPT repeal** — Business Profit Tax ended 1 Jan 2020; do not apply BPT rules to post-2020 scenarios

---

## Why This Skill Exists

Without it, Claude guesses — and gets critical details wrong:

| Test Case | With Skill | Without Skill |
|-----------|-----------|---------------|
| TGST rate post-Jul 2025 | ✅ 17% | ❌ 16% (stale training data) |
| GGST currency | ✅ MVR | ❌ USD (confused with TGST) |
| GST nil return requirement | ✅ Mandatory | ❌ "Optional if no activity" |
| GST filing deadline | ✅ 28th | ❌ 30th / end of month |
| NWT deadline | ✅ 15th | ❌ 28th (confused with GST) |
| NWT nil return under treaty | ✅ Still required | ❌ "Not needed if exempt" |
| Income Tax annual deadline | ✅ 30 June | ❌ 31 January |
| EWT computation base | ✅ After MRPS deduction | ❌ On gross salary |
| BPT vs Income Tax | ✅ BPT repealed 2020 | ❌ Applies BPT rules |
| **Overall (10 cases)** | **10/10 (100%)** | **1/10 (10%)** |

---

## Installation

```bash
git clone https://github.com/d3b4g/MIRA-Claude-Code-skill ~/.claude/skills/mira
```

Then add to your project's `CLAUDE.md` (or `~/.claude/CLAUDE.md` for global access):

```
@~/.claude/skills/mira/SKILL.md
```

## Updating

```bash
git -C ~/.claude/skills/mira pull
```

---

## Example Prompts This Skill Helps With

- *"Build a GST return calculator for a tourism guesthouse in Male'"*
- *"We pay a Singapore consultancy USD 5,000/month — what are our NWT obligations?"*
- *"Generate a payroll system that deducts employee withholding tax correctly"*
- *"What forms do we file for a company with both tourism and general sector income?"*
- *"Calculate the penalty for a GST return filed 45 days late with MVR 80,000 tax due"*
- *"We need to migrate our accounting system from BPT to Income Tax — what changed?"*

---

## Tested Against

- MIRA official website (mira.gov.mv) — April 2026
- GST Act (Law No. 10/2011) and its amendments through the 7th amendment
- Income Tax Act (Law No. 25/2019)
- Tax Administration Act
- Works with any stack — Node.js, Python, Laravel, Django, spreadsheets

---

## Contributing

Found something new or changed? Open a PR. Most useful additions:

- New form versions published by MIRA
- Rate or threshold changes
- New tax types or levies
- Deadline extensions MIRA announces (they occasionally push deadlines for public holidays)
- MIRAconnect UI/API behaviour

---

## About

MIRA (Maldives Inland Revenue Authority) tax knowledge skill for Claude Code.
Eliminates hallucinated rates, wrong deadlines, and outdated BPT logic.

### Topics
`maldives` `claude-code` `claude-skills` `mira` `tax` `gst` `income-tax`
