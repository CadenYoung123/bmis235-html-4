/* =====================================================================
   flashcards-data.js
   ---------------------------------------------------------------------
   30 cards from my class lecture slides (Ch 8, 9, 10, 11): the key terms,
   rules, formulas and key dates most tied to adjusting entries, temporary
   accounts and net income. "s" is the slide number, so each card can be
   checked against the slide it came from.
   ===================================================================== */

const CARDS = [
/* ---------- Chapter 8: Receivables, Bad Debt Expense, Interest Revenue ---------- */
{ ch: 8, s: 5, f: "Net realizable value (NRV)", b: "The value Accounts Receivable (a current asset) must be reported at: the amount expected to be collected. A/R, net = A/R, gross − Allowance for Doubtful Accounts." },
{ ch: 8, s: 9, f: "Allowance method", b: "Required by GAAP for material receivables. The allowance is estimated, and bad debt expense recorded, when the receivable is initially recorded (same period as the sale)." },
{ ch: 8, s: 10, f: "Writing off an account under the allowance method", b: "Write-offs are taken against the allowance (Dr Allowance, Cr A/R), and NO new bad debt expense is recorded." },
{ ch: 8, s: 11, f: "Allowance for Doubtful Accounts (AFDA)", b: "A contra-asset account with a normal CREDIT balance. Accounts Receivable is reported net of it." },
{ ch: 8, s: 12, f: "Percent of credit sales (e.g., 1% of credit sales)", b: "Income statement approach: bad debt expense is calculated directly from sales." },
{ ch: 8, s: 12, f: "Percent of receivables / aging (e.g., 5% of gross receivables)", b: "Balance sheet approach: the ending allowance balance is determined first; expense is the amount needed to adjust AFDA to that balance." },
{ ch: 8, s: 27, f: "Accrued interest revenue", b: "Interest revenue is recorded whether cash is received or not. If no cash is received, record Interest Receivable (Dr Interest Receivable, Cr Interest Revenue)." },
{ ch: 8, s: 28, f: "Receivables turnover ratio", b: "Net Sales Revenue ÷ Average Net Receivables. It shows how many times the selling-and-collecting process repeats in a period. Higher = faster collection." },

/* ---------- Chapter 9: Long-Lived Tangible and Intangible Assets ---------- */
{ ch: 9, s: 6, f: "Acquisition cost (cost principle)", b: "Purchase price + all reasonable and necessary expenditures to prepare the asset for its intended use: taxes, shipping/delivery, installation, testing, lawyers' fees, real estate/transaction fees, architects' fees, construction costs, etc." },
{ ch: 9, s: 10, f: "Ordinary repairs and maintenance", b: "Relatively small, recurring expenditures that maintain normal operating condition; don't increase productivity or extend life. Treatment: EXPENSE." },
{ ch: 9, s: 10, f: "Extraordinary repairs, replacements, and additions", b: "Relatively large, infrequent expenditures (major overhauls, replacing major components); may extend useful life or increase productivity/efficiency. Treatment: CAPITALIZE." },
{ ch: 9, s: 12, f: "Depreciation Expense vs. Accumulated Depreciation", b: "Depreciation Expense = depreciation for the current year (income statement). Accumulated Depreciation = total depreciation to date for an asset (balance sheet, contra-asset)." },
{ ch: 9, s: 16, f: "Straight-line depreciation formula", b: "(Cost − Residual Value) × 1/Useful Life. (Cost − Residual Value) is the depreciable cost." },
{ ch: 9, s: 20, f: "Double-declining-balance depreciation formula", b: "(Cost − Accumulated Depreciation) × 2/Useful Life. Uses BOOK VALUE at the beginning of the period. Residual value is ignored in the formula, but book value can't drop below it." },
{ ch: 9, s: 27, f: "Disposal of a tangible asset: the 2 steps", b: "(1) Update depreciation to the date of disposal. (2) Record the disposal: Dr Cash, Dr Accumulated Depreciation, Cr Equipment, and a gain (cash > book value) or loss (cash < book value)." },
{ ch: 9, s: 33, f: "Goodwill", b: "Occurs when one company buys another. Only PURCHASED goodwill is an intangible asset. It is NOT amortized; it is impairment tested and may be written down." },

/* ---------- Chapter 10: Liabilities ---------- */
{ ch: 10, s: 3, f: "Current liabilities", b: "Short-term obligations paid with current assets within the current operating cycle or within one year of the balance sheet date, whichever is longer." },
{ ch: 10, s: 6, f: "Accrued liabilities", b: "Liabilities that have been incurred but not yet paid. Examples: payroll and payroll taxes, income taxes, interest, benefits/pensions, warranty expenses, self-insurance claims, legal settlements and contingencies." },
{ ch: 10, s: 7, f: "Payroll deductions", b: "Amounts withheld from employee pay, required by law or voluntarily requested by employees, that create a current liability. Examples: income tax, FICA tax, other deductions (charitable donations, union dues)." },
{ ch: 10, s: 12, f: "Employer payroll taxes entry", b: "Dr Payroll Tax Expense / Cr FICA Tax Payable (employer's matching share), Cr Unemployment Tax Payable (federal and state)." },
{ ch: 10, s: 16, f: "Deferred Revenue", b: "Cash received in advance of providing services. It's a liability for services owed to the customer. Recognized as revenue as the obligation is fulfilled." },
{ ch: 10, s: 22, f: "Stated rate vs. market rate → bond price", b: "Market rate LOWER than stated: investors pay more → PREMIUM. Equal: FACE VALUE. Market rate HIGHER than stated: DISCOUNT." },
{ ch: 10, s: 25, f: "How contingent liabilities are reported", b: "Probable AND reasonably estimable: record the liability and estimated loss. Probable but not estimable, or reasonably possible: describe in the notes. Remote: don't mention it." },

/* ---------- Chapter 11: Stockholders' Equity ---------- */
{ ch: 11, s: 10, f: "Treasury shares", b: "Issued shares that have been reacquired by the corporation." },
{ ch: 11, s: 23, f: "Dividends: key dates", b: "(1) Declaration date (liability recorded). (2) Date of record (NO entry). (3) Date of payment (pay the liability). (4) Year end (close Dividends into Retained Earnings)." },
{ ch: 11, s: 27, f: "Closing the Dividends account", b: "All temporary accounts, including Dividends, are closed into Retained Earnings at each year-end (Dr Retained Earnings, Cr Dividends)." },
{ ch: 11, s: 29, f: "Small vs. large stock dividends", b: "Small (< 25%): record at current MARKET value. Large (> 25%): record at PAR value. The entry moves an amount from Retained Earnings to other equity accounts." },
{ ch: 11, s: 30, f: "Stock split", b: "An increase in the number of shares with a corresponding decrease in par value per share. Retained earnings is not affected ('more pieces of the same pie')." },
{ ch: 11, s: 35, f: "Cumulative dividend preference", b: "Any unpaid dividends from previous years (dividends in arrears) must be paid before common dividends are paid." },
{ ch: 11, s: 36, f: "Earnings per share (EPS)", b: "(Net Income − Preferred Dividends) ÷ Average Number of Common Shares Outstanding. Probably the single most widely watched financial ratio." }
];

if (typeof module !== "undefined") module.exports = CARDS;
