// English dictionary — the canonical key set. ne.ts must mirror these keys.
// {placeholder} tokens are interpolated by t().
export const en = {
  "app.name": "Nepal Tax Calculator",
  "app.sub": "Income tax · Inland Revenue Department slabs",
  "hero.h1": "Your salary, taxed slab by slab",
  "hero.desc":
    "Estimate your Nepal income tax liability against the latest Inland Revenue Department slabs — with deductions, CIT optimization, and a year-on-year budget comparison.",
  "hero.fyPrefix": "Fiscal year",

  "form.title": "Income details",
  "form.step": "Amounts in NPR",
  "f.fy": "Fiscal year",
  "f.fyHint": "Tax slabs differ by year",
  "f.salary": "Salary",
  "f.salaryHintMonthly": "Monthly gross, before deductions",
  "f.salaryHintYearly": "Yearly gross, before deductions",
  "f.period": "Income period",
  "f.periodHint": "How this figure is reported",
  "f.monthly": "Monthly",
  "f.yearly": "Yearly",
  "f.filing": "Filing status",
  "f.filingHint": "Couples get a higher first slab",
  "f.individual": "Individual",
  "f.couple": "Couple (joint)",
  "f.ssf": "Social Security Fund (SSF)",
  "f.ssfHint": "Waives the 1% social security tax",
  "f.ssfLabel": "I contribute to SSF",
  "f.basic": "Basic salary",
  "f.basicHint": "SSF = 11% you + 20% company of this",
  "f.cit": "Citizen Investment Trust (CIT)",
  "f.citHint":
    "Deductible up to ⅓ of income, capped at NPR 300,000 (NPR 500,000 with SSF)",
  "f.citLabel": "I contribute to CIT",
  "f.useMax": "Use max",
  "f.insMed": "Insurance and medical",
  "f.insMedHint": "Optional, each one lowers your tax",
  "f.life": "Life insurance premium",
  "f.lifeHint": "Annual premium — deductible up to NPR 40,000",
  "f.health": "Health insurance premium",
  "f.healthHint": "Annual premium — deductible up to NPR 20,000",
  "f.medical": "Medical expenses",
  "f.medicalHint": "Medical tax credit — 15%, up to NPR 1,500",
  "f.calcNote":
    "Figures use the selected fiscal year's tax slabs. Fill in your details and calculate.",
  "f.calcBtn": "Calculate tax",

  cur: "NPR",
  "ssf.enrolled": "Enrolled",
  "ssf.notEnrolled": "Not enrolled",
  "cit.yes": "Yes",
  "cit.no": "No",

  "r.title": "Tax summary",
  "r.meta": "Per year unless noted",
  "r.totalTax": "Total tax payable",
  "r.effective": "effective",
  "r.onIncome": "on income of {amt}",
  "r.netAnnual": "Net annual income",
  "r.afterTax": "After all taxes",
  "r.netMonthly": "Net monthly income",
  "r.perMonth": "Take-home per month",
  "r.breakdown": "Tax breakdown",
  "r.incomeTax": "Income tax",
  "r.ssfTax": "Social security tax",
  "r.medCredit": "Medical tax credit",

  "cmp.title": "Budget comparison",
  "cmp.net": "Net annual income",
  "cmp.rate": "Effective tax rate",
  "cmp.selected": "Selected",
  "cmp.same": "Your tax is the same under both FY 2082-83 and FY 2083-84.",
  "cmp.less":
    "Under FY 2083-84 you pay {amt} less ({pct}% lower) than under FY 2082-83.",
  "cmp.more":
    "Under FY 2083-84 you pay {amt} more ({pct}% higher) than under FY 2082-83.",

  "opt.title": "Saving tax with the Citizen Investment Trust",
  "opt.recommended": "Recommended",
  "opt.noBenefit": "Little benefit at this income",
  "opt.applied": "Applied",
  "opt.dash": "—",
  "opt.potential": "Tax you could save",
  "opt.yourSaving": "Tax you save",
  "opt.item": "Item",
  "opt.perYear": "Per year",
  "opt.perMonth": "Per month",
  "opt.recContrib": "Recommended contribution",
  "opt.ssfYouPay": "SSF · you pay (11%)",
  "opt.ssfCompanyPays": "SSF · company pays (20%)",
  "opt.deposit": "CIT deposit",
  "opt.citTopup": "CIT top-up",
  "opt.taxable": "Taxable income after CIT",
  "opt.without": "Tax without CIT",
  "opt.with": "Tax with CIT",
  "opt.take": "Take-home",
  "opt.enterSalary":
    "Enter your salary and calculate to see your CIT tax-saving opportunity.",
  "opt.lowBenefit":
    "At your current income there is little or no income tax to offset, so a CIT contribution offers minimal tax benefit right now.",
  "opt.recoText":
    "Deposit {amt} a year ({amtm} a month) to the Citizen Investment Trust (CIT) to lower your taxable income to {taxable} and save about {save} in tax. Turn on CIT above to apply it.",
  "opt.appliedRoom":
    "You're depositing {dep} a year ({depm} a month) and saving {save} in tax. Deposit the full {max} to save up to {maxsave} — an extra {extra}.",
  "opt.appliedMax":
    "You're depositing the maximum {dep} a year ({depm} a month) and saving {save} in tax. This deposit stays your money — it's invested in the fund for your future.",
  "opt.note":
    "<strong>How the deduction limit works:</strong> Deductions for approved retirement funds — CIT, SSF, and provident/gratuity funds — are combined. The deductible amount is the lowest of one-third of assessable income, your actual contribution, or <strong>NPR 300,000</strong> per year. Social Security Fund (SSF) participants get a higher ceiling of <strong>NPR 500,000</strong>. These two ceilings cannot be stacked.",

  "led.title": "Slab by slab",
  "led.print": "Print or save PDF",
  "led.rate": "Rate",
  "led.slab": "Slab",
  "led.amount": "Taxable amount",
  "led.tax": "Tax",
  "led.total": "Total tax payable",
  "led.credit": "Credit",

  "slab.0": "First slab",
  "slab.1": "Second slab",
  "slab.2": "Third slab",
  "slab.3": "Fourth slab",
  "slab.4": "Fifth slab",
  "slab.5": "Sixth slab",

  "str.title": "Your income by tax bracket",
  "str.meta": "By marginal rate",
  "str.note":
    "Each column is the part of your income taxed at that rate. Your top bracket is marked.",
  "str.gauge": "Effective tax rate",

  "ins.title": "Before you file",
  "ins.meta": "Deductions and credits",
  "ins.reco": "For your income",
  "ins.recoDefault":
    "Calculate your tax to see a recommendation tailored to your income bracket and circumstances.",
  "ins.col1": "Deductions and credits",
  "ins.col2": "Planning",

  "tip.1t": "Social Security Fund",
  "tip.1b":
    "Enrolling in the SSF waives the 1% social security tax applied to the first slab of your income.",
  "tip.2t": "Life insurance premiums",
  "tip.2b":
    "Deduct your annual life insurance premium, up to NPR 40,000. Couples who are both employed may combine their premiums up to the limit. The policy must be from a resident Nepali insurer.",
  "tip.3t": "Health insurance premiums",
  "tip.3b":
    "Deduct your annual health insurance premium, up to NPR 20,000, for a policy from a resident Nepali insurer.",
  "tip.4t": "Medical tax credit",
  "tip.4b":
    "Resident individuals can claim a credit against tax of the lowest of NPR 1,500, 15% of actual medical expenses, or your tax liability.",
  "tip.5t": "Pension income",
  "tip.5b":
    "An additional 25% deduction applies to the first slab for pension income.",
  "tip.6t": "Remote work allowance",
  "tip.6b":
    "Claim up to NPR 50,000 where employment is performed in designated remote areas.",
  "tip.7t": "File jointly as a couple",
  "tip.7b":
    "For FY 2082-83, couples get a 0% slab of NPR 600,000 — NPR 100,000 higher than the individual filer.",
  "tip.8t": "Approved retirement schemes",
  "tip.8b":
    "Contributions to recognized retirement funds (such as CIT) receive favorable tax treatment under the Act.",
  "tip.9t": "Income splitting",
  "tip.9b":
    "Where lawful, distribute earnings across family members to lower the marginal rate borne by any one person.",

  "faq.title": "Common questions",
  "faq.q1": "What are the income tax slabs for FY 2083-84?",
  "faq.a1":
    "For FY 2083-84, the first NPR 10,00,000 is taxed at 1% (social security tax only), then 10%, 20%, 27%, and 29% on the highest band. The exemption ceiling was raised to NPR 10 lakh and the top rate cut to 29%.",
  "faq.q2": "What are the income tax slabs for FY 2082-83?",
  "faq.a2":
    "For individuals, the first NPR 5,00,000 is taxed at 1% (social security tax only), the next NPR 2,00,000 at 10%, the next NPR 3,00,000 at 20%, the next NPR 10,00,000 at 30%, the next NPR 20,00,000 at 36%, and anything above at 39%. Couples filing jointly get a first slab of NPR 6,00,000.",
  "faq.q3": "How can I reduce my tax liability in Nepal?",
  "faq.a3":
    "Enrol in the Social Security Fund to waive the 1% social security tax; deduct life insurance premiums (up to NPR 40,000) and health insurance premiums (up to NPR 20,000); claim the medical tax credit; contribute to the Citizen Investment Trust or other approved retirement funds; and, for FY 2082-83, file jointly as a couple where it helps.",
  "faq.q4": "What is the Social Security Fund (SSF)?",
  "faq.a4":
    "The SSF is a government-run social security scheme. Employees contribute 11% of basic salary and employers 20%. Participating waives the 1% social security tax on the first slab and provides medical, accident, disability, and retirement benefits.",
  "faq.q5": "Is the tax different for individuals and couples?",
  "faq.a5":
    "For FY 2082-83, couples filing jointly get a higher first slab (NPR 6,00,000 vs 5,00,000) and slightly different upper bands. For FY 2083-84, the published structure does not distinguish couples, so this calculator applies the same slabs to both.",
  "faq.thIncome": "Annual taxable income (NPR)",
  "faq.thRate": "Tax rate",

  "footer.data": "Data based on Nepal tax rates for FY 2082–83 and 2083–84.",
  "footer.disclaimer":
    "This calculator is for informational purposes only. Always consult a qualified tax professional before filing.",
  "footer.by": "Developed by",

  "cih.title": "Cash in hand",
  "cih.meta": "Monthly and yearly",
  "cih.gross": "Gross salary",
  "cih.ssf": "SSF contribution (11% you + 20% company)",
  "cih.cit": "CIT contribution",
  "cih.tax": "Total tax",
  "cih.final": "Cash in hand",

  "prec.noTax":
    "Your income is within the tax-free first slab (up to {first}), so you owe no income tax. No tax-saving steps are needed — focus on growing your earnings.",
  "prec.ssf":
    "Enrol in the Social Security Fund (SSF) to waive the 1% social security tax — about {amt} a year.",
  "prec.ssfBasic":
    "Add your basic salary above so we can include your SSF contribution (11% you + 20% employer).",
  "prec.citStart":
    "Contribute up to {amt} a year to the Citizen Investment Trust (CIT) to save about {save} in tax.",
  "prec.citRoom":
    "Deposit {amt} more to the CIT to save about {save} more in tax.",
  "prec.life":
    "Claim up to {amt} more of life insurance premium to lower your taxable income.",
  "prec.health": "Claim up to {amt} more of health insurance premium.",
  "prec.medical":
    "Claim the medical tax credit — up to NPR 1,500 (15% of your medical expenses).",
  "prec.couple":
    "For FY 2082-83, filing jointly as a couple raises your tax-free slab to NPR 600,000.",
  "prec.pro":
    "At this income level, consider comprehensive planning with a tax professional.",
  "prec.allGood":
    "You've already applied the major deductions available — your tax looks well optimised.",
} as const;

export type I18nKey = keyof typeof en;
