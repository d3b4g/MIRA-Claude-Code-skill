---
name: MIRA Tax Authority (Maldives)
version: 2.0.0
description: Accurate MIRA tax knowledge — GST rates, deadlines, withholding rules, form numbers, and penalties. Eliminates hallucinated rates and outdated BPT logic.
author: Umar Moosa Fikry
verified: 2026-04-11
sources:
  - https://www.mira.gov.mv
  - Income Tax Act (Law No. 25/2019)
  - GST Act (Law No. 10/2011, 7th amendment)
  - rcolawyers.com/guides/5-maldives-income-tax
  - legal500.com/guides/chapter/maldives-tax
tags:
  - maldives
  - mira
  - tax
  - gst
  - income-tax
  - claude-code
---

# Claude Code Skill — MIRA (Maldives Inland Revenue Authority)

This skill gives Claude accurate, verified knowledge of Maldives tax obligations
so it never hallucinates rates, deadlines, form numbers, or filing rules.

---

## Tax Types at a Glance

| Tax | Acronym | Currency | Who pays |
|-----|---------|----------|----------|
| General Goods & Services Tax | GGST | MVR | Non-tourism businesses |
| Tourism Goods & Services Tax | TGST | USD | Tourism-sector businesses |
| Income Tax (corporate/individual) | IT | MVR or USD | Companies, partnerships, individuals |
| Employee Withholding Tax | EWT | MVR | Employers (deducted from salary) |
| Non-Resident Withholding Tax | NWT | MVR or USD | Payers making payments to non-residents |
| Capital Gains Withholding Tax | CGWT | MVR or USD | Payers on qualifying asset disposals by non-residents |
| Green Tax | GRT | USD | Tourist establishments, per tourist per day |
| Airport Taxes & Fees | ATF | USD | Airlines / airport operators |
| Bank Profit Tax | BPT | MVR | Banks only (25% of taxable profit) |
| Plastic Bag Fee | PBF | MVR | GST-registered businesses (declared in GST return) |

---

## GST — Goods and Services Tax

### Rates (verified April 2026)
- **GGST (General sector):** 8% — paid in **MVR**
- **TGST (Tourism sector):** 17% — paid in **USD**
  - History: 16% from 1 Jan 2023 to 30 Jun 2025 → **17% from 1 Jul 2025** (7th amendment to GST Act)

### Who must register for GST?
- Any business whose taxable supplies exceed **MVR 1,000,000 in any 12-month period**
- Tourism-sector businesses: regardless of turnover

### Taxable period
- **Monthly:** average taxable sales ≥ MVR 1,000,000/month
- **Quarterly:** average taxable sales < MVR 1,000,000/month
  - Calendar quarters: Jan–Mar, Apr–Jun, Jul–Sep, Oct–Dec
  - Quarterly deadlines: 28 Apr, 28 Jul, 28 Oct, 28 Jan

### Filing deadline
- **28th of the month** following the end of the taxable period
- If the 28th falls on a public holiday, deadline moves to the **next working day**
- A nil return is **mandatory** even if no business was conducted

### Forms
- GGST return: **MIRA 205** (v.23.2, for taxable periods from 1 Apr 2023)
- TGST return: **MIRA 206**

### Online filing thresholds
- GGST: mandatory online via MIRAconnect if annual turnover ≥ **MVR 2,500,000**
- GGST: counter filing allowed if annual income ≤ **MVR 5,000,000**
- TGST: **always** mandatory online via MIRAconnect

### Payment thresholds
- GGST: online payment mandatory if annual income ≥ **MVR 20,000,000**
- TGST: online via MIRAconnect or MRTGS

### Time of supply rule
Time of supply = **earlier of**: date invoice issued OR date payment received.
Critical for rate transitions: TGST at 16% applies if time of supply was before 00:00 on 1 Jul 2025.

### Price display rule
Prices **must** be inclusive of GST. Ex-GST prices allowed only if instructions to calculate final price are clearly shown.

### Input tax claim window
Input tax must be claimed within **12 months** of the end of the taxable period in which it could have first been claimed (Tax Ruling, effective 1 Feb 2024).

### Plastic Bag Fee (declared in GST return)
- Rate: **MVR 2 per plastic bag** provided at point of sale
- Effective: 18 April 2023
- Declared and paid **within the GST return** — no separate form
- Paid in **MVR**
- Applies to all GST-registered businesses

### GST deregistration
Form **MIRA 106** — allowed if ceased taxable activities, or supplies < MVR 500,000 in last 12 months or estimated next 12 months.

---

## Income Tax (Corporate & Individual)

Commenced: **1 January 2020** (Income Tax Act, Law No. 25/2019). Replaced BPT for non-banks.

### Corporate rate
- **15%** on taxable profit exceeding **MVR 500,000** (tax-free threshold)
- Groups of companies: MVR 500,000 threshold is **shared across the group**
- Losses carried forward: up to **5 years** (no group-level loss offsetting)
- Online mandatory if annual income ≥ **MVR 10,000,000**
- Counter filing allowed if annual income < MVR 10,000,000

### Auditor's Report requirement
Required when submitting MIRA 604 if annual income ≥ **MVR 10,000,000**.

### Individual income tax brackets (annual)
| Annual taxable income | Rate |
|-----------------------|------|
| Up to MVR 720,000 | 0% (tax-free threshold) |
| MVR 720,001 – MVR 1,200,000 | 5.5% |
| MVR 1,200,001 – MVR 1,800,000 | 8% |
| MVR 1,800,001 – MVR 3,000,000 | 12% |
| Above MVR 3,000,000 | 15% |

### Residency rules
- **Resident:** citizen, or present > 183 days and married to a Maldivian — taxed on worldwide income
- **Temporary resident:** foreign national, present ≥ 183 days, not married to a Maldivian — Maldives-sourced income only
- **Non-resident:** neither — subject to NWT; no EWT obligation on payer

### Interim returns (MIRA 603)
Companies must file **two interim returns** per tax year:
- **1st interim:** due **31 July** of the tax year
- **2nd interim:** due **31 January** of the following year
- Each interim payment = half of the total tax payable for the **previous tax year**
- First year in business: each interim = half of **estimated** tax for that year
- Form: **MIRA 603**

### Annual income tax return (MIRA 604)
- Form: **MIRA 604** (v.25.1, from tax year 2024 onwards)
- Deadline: **30 June** of the following year
- Tax year 2024 return due: 30 June 2025

### Functional currency rule (from 2nd Interim 2024 onwards)
- Functional currency = MVR → return and financial statements in MVR
- Functional currency ≠ MVR → return and financial statements in USD

### Record retention
All accounting records must be kept for a **minimum of 5 years** from the end of the taxable period.

---

## Employee Withholding Tax (EWT)

### When to withhold
Monthly, from employees whose remuneration subject to EWT exceeds **MVR 60,000/month**.

### EWT base — critical calculation
EWT base = **gross remuneration MINUS employee's MRPS contribution**
- Includes: salaries, wages, allowances, all cash and non-cash benefits
- Excludes: employer's MRPS contribution

### Monthly withholding brackets
Same as individual income tax brackets above (applied to annualised remuneration).

### Multi-employer rule
Employee with multiple employers must elect **one employer** (using **MIRA 916**) to apply the tax-free threshold. All other employers withhold at **flat 8%** on total monthly remuneration (or applicable bracket if monthly > MVR 150,000).

### EWT return + payment deadline
**15th of the month** following the month of payroll.

### Annual employer reconciliation
File by **30 June** of the following year.

---

## Non-Resident Withholding Tax (NWT)

Obligation is on the **Maldivian payer**, not the non-resident.

### NWT rates by income type
| Income type | Rate |
|-------------|------|
| Dividends | 0% |
| Interest (excl. MIRA-approved bank/NBFI interest) | 10% |
| Royalties | 10% |
| Management / technical / consultancy fees | 10% |
| Rent (immovable property in Maldives) | 10% |
| Performance / entertainment income | 10% |
| Non-resident contractor (NRC) services performed in Maldives | **5%** |

> **NRC rate is 5%, not 10%.** Contractors providing services physically in the Maldives are taxed at 5% on the service component performed in Maldives only. Material/supply components are not subject to NWT under MIRA's current interpretation.

> **Interest exception:** Interest paid to a bank or NBFI **approved by MIRA** is NOT subject to NWT.

> **State offices:** Not required to deduct NWT, but the non-resident's income is still within scope of the Income Tax Act.

### NWT return + payment deadline
**15th of the month** following the month in which the payment to the non-resident was made.

### Treaty-exempt payments
Even if a payment is NWT-exempt under a tax treaty, **MIRA 602 must still be filed** (with zero payment). Failure to file is a penalty offence.

### Filing and payment channels
- NWT returns (MIRA 602): **only online** via MIRAconnect
- Payment: MIRAconnect or MRTGS
- MVR-functional-currency payers: prepare return in MVR, may pay in MVR or USD
- Non-MVR-functional-currency payers: prepare return and pay in USD

---

## Capital Gains Withholding Tax (CGWT)

Applies to income derived by **non-residents** from:
- Disposal of immovable property in the Maldives
- Disposal of shares/interests in a company where > 50% of value relates to Maldivian immovable property (at any point in past 365 days)
- Disposal of shares/interests in a **resident** company, partnership, or trust
- Disposal of options/rights over any of the above
- Disposal of intellectual/intangible property used or registered in the Maldives

### Rate: **10%** on the gross payment

### CGWT deadline
Due on the **earlier of**: the date the withholding agent becomes owner of the asset OR the date payment is made.

### Currency
- MVR functional currency → return in MVR, payment in MVR or USD
- Non-MVR functional currency → return and payment in USD

---

## Green Tax (GRT)

### Rates (from 1 January 2025)
| Establishment type | Rate |
|-------------------|------|
| Tourist resorts, integrated resorts, tourist hotels, resort hotels, hotels > 50 rooms, hotels on uninhabited islands, tourist vessels, guesthouses on uninhabited islands, guesthouses > 50 rooms | **USD 12 per tourist per day** |
| Hotels and tourist guesthouses on **inhabited islands** with **≤ 50 registered rooms** | **USD 6 per tourist per day** |

### Exemptions (from 1 January 2025)
- Children **under 2 years of age at check-in**
- Maldivian nationals
- Crew members on foreign tourist vessels (crew visa, not tourist visa)

### "Per day" — 24-hour block rule
Green Tax is per **24-hour block** from check-in, NOT per calendar night.
- If a guest stays less than 12 hours in a 24-hour block, no Green Tax for that block
- The **12-hour rule** determines which month's return a block falls into during transitions

### Filing and payment
- Filed via **Information Sheet** upload to MIRAconnect (auto-fills the return)
- Deadline: **28th of the month** following the month of stay
- Frequency: **monthly**, mandatory
- Currency: **USD**
- Payment: Mastercard Business Debit Card, BML Islamic Mastercard, or MRTGS
- Filing: **only online** via MIRAconnect
- No separate Green Tax form — Information Sheet upload triggers the return

### Registration
Tourist establishments are **automatically registered** for Green Tax when their operating license is issued.

---

## Airport Taxes & Fees (ATF)

### Rates
| Tax/Fee | Foreign passenger | Maldivian passenger |
|---------|-------------------|---------------------|
| Airport Service Charge (ASC) | USD 25 | USD 12 |
| Airport Development Fee (ADF) — Velana International Airport only | USD 25 | USD 12 |

### Exemptions (ASC)
Diplomatic immunity, transit passengers, children under 2.

### Exemptions (ADF)
Diplomatic immunity only.

### Filing and payment
- Form: **MIRA 530** (Airport Taxes and Fees Return)
- Deadline: **28th of the month** following the month of departure
- Frequency: monthly
- Currency: **USD**
- Payment: Mastercard Business Debit Card, BML Islamic Mastercard, foreign remittance, or MRTGS
- Filing: **only online** via MIRAconnect
- Obligation: **airlines and airport operators** (not tourists, not travel agents)

---

## Bank Profit Tax (BPT)

- Rate: **25%** of taxable profit
- Banks are **exempt** from general Income Tax
- Filed via MIRAconnect

---

## Penalties

### Late payment
- **0.05% per day** of outstanding tax
- Capped at the **higher of**: twice the outstanding amount OR **MVR 250,000**

### Late filing
- **MVR 50 per day** of delay
- Capped at **twice the amount of tax** payable for the period

### Record-keeping failure
| Business size | Penalty per notice |
|---------------|--------------------|
| Micro | MVR 2,500 |
| Small | MVR 5,000 |
| Medium | MVR 10,000 |
| Large | MVR 25,000 |

### Holiday extension rule
When any deadline falls on a public holiday or weekend, it shifts to the **next working day**.

---

## Filing Deadlines — Complete Reference

| Return / payment | Deadline |
|-----------------|----------|
| GST monthly return | 28th of following month |
| GST quarterly (Q1 Jan–Mar) | 28 April |
| GST quarterly (Q2 Apr–Jun) | 28 July |
| GST quarterly (Q3 Jul–Sep) | 28 October |
| GST quarterly (Q4 Oct–Dec) | 28 January |
| Green Tax return + payment | 28th of following month |
| Airport Taxes & Fees (MIRA 530) | 28th of following month |
| EWT return + payment | 15th of following month |
| NWT return (MIRA 602) + payment | 15th of following month |
| Income Tax 1st interim (MIRA 603) | 31 July (of the tax year) |
| Income Tax 2nd interim (MIRA 603) | 31 January (of following year) |
| Income Tax annual return (MIRA 604) | 30 June (of following year) |
| EWT annual employer reconciliation | 30 June (of following year) |

---

## MIRAconnect

URL: https://www.mira.gov.mv → MIRAconnect

### Always mandatory online (no counter option)
- All NWT returns (MIRA 602)
- All TGST returns (MIRA 206)
- All Green Tax returns
- All ATF returns (MIRA 530)
- All interim returns (MIRA 603)
- GGST if annual turnover ≥ MVR 2,500,000
- Income Tax (MIRA 604) if annual income ≥ MVR 10,000,000

### Payment methods
BML Mastercard Business Debit Card, BML Islamic Mastercard Business Debit Card, FaisaPay, Dhiraagu Pay, Ooredoo M-Faisaa, MRTGS

### VaaruPay
For: Company fees, Zakat al-mal, violation charges, and other non-tax MIRA fees only.
**Not** for GST, Income Tax, NWT, Green Tax, or ATF.

---

## Dispute Resolution

1. File objection with MIRA within **30 days** of assessment
2. MIRA responds within **120 days**
3. Appeal to Tax Appeal Tribunal within **60 days** of MIRA objection review
4. High Court appeal — concludes within **180 days**
5. Supreme Court — final appeal, concludes within **180 days**

---

## Double Tax Agreements

Maldives has signed DTAs with UAE, Bangladesh, Malaysia, and Hong Kong (not yet in force as of 2025). Under DTAs, certain NWT rates may be reduced or exempt. Even under a DTA exemption, **MIRA 602 must still be filed**.

---

## Common Mistakes Claude Must Never Make

1. **TGST rate** — **17%** from 1 Jul 2025. Was 16%. Never use 15%.
2. **GGST currency** — always **MVR**. TGST always **USD**. Never mix.
3. **GST nil return** — **mandatory**, never optional.
4. **GST deadline** — **28th**, not 30th or end of month.
5. **NWT / EWT deadline** — **15th**, not 28th.
6. **NWT nil return under treaty** — MIRA 602 **still required**, zero payment.
7. **NRC rate** — **5%**, not 10%.
8. **Interest NWT exception** — interest to MIRA-approved banks/NBFIs is **not subject to NWT**.
9. **Income Tax annual deadline** — **30 June**, not 31 January.
10. **Interim deadlines** — 1st interim **31 July**, 2nd interim **31 January**.
11. **EWT base** — deduct **MRPS employee contribution** before applying brackets.
12. **BPT post-2019** — BPT **repealed 1 Jan 2020**. Use Income Tax and MIRA 604.
13. **Company vs individual threshold** — company **MVR 500,000**; individual **MVR 720,000/year**.
14. **Green Tax per night** — per **24-hour block**, not per calendar night.
15. **Green Tax children** — children under **2 years** exempt (not under 12 or under 18).
16. **Plastic Bag Fee form** — declared **inside the GST return**, no separate form.
17. **ATF filer** — **airlines and airport operators**, not tourists or travel agents.
18. **CGWT deadline** — **earlier of** ownership transfer OR payment date.

---

## Forms Reference

| Form | Purpose |
|------|---------|
| MIRA 106 | GST deregistration |
| MIRA 205 (v.23.2) | GGST return |
| MIRA 206 | TGST return |
| MIRA 530 | Airport Taxes and Fees return |
| MIRA 602 | NWT return |
| MIRA 603 | Income Tax interim return |
| MIRA 604 (v.25.1) | Income Tax annual return |
| MIRA 916 | Employee election for tax-free threshold (multi-employer) |

---

## Key Laws

| Law | Subject |
|-----|---------|
| Law No. 10/2011 (GST Act, as amended) | Goods and Services Tax |
| Law No. 25/2019 (Income Tax Act) | Income Tax (commenced 1 Jan 2020) |
| Tax Administration Act | MIRA powers, penalties, appeals |
| Airport Taxes and Fees Act (2016) | ASC and ADF |
| Waste Management Act (Law No. 24/2022) | Plastic Bag Fee |
| Maldives Tourism Act (as amended) | Green Tax framework |

---

*Last verified: April 2026. Sources: mira.gov.mv, Income Tax Act 25/2019, rcolawyers.com, legal500.com, CTL Strategies. Always cross-check at mira.gov.mv before filing.*
