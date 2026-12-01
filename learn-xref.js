/* Cross-chapter links: each popup explains how two chapters' concepts connect.
   ch + id = the section the "Open that section" button jumps to. */
Object.assign(XREF, {
  contra: { ch: 9, id: "c9-deprconcept", title: "Ch 8 ↔ Ch 9: contra-asset accounts",
    body: `<p>The <b>Allowance for Doubtful Accounts</b> (Ch 8) and <b>Accumulated Depreciation</b> (Ch 9) work the same way. Both are <b>contra-assets</b> with a normal credit balance, listed under the asset they reduce.</p>
      <table class="tbl"><tr><th></th><th>Ch 8</th><th>Ch 9</th></tr><tr><td>Asset</td><td>Accounts Receivable</td><td>Equipment</td></tr>
        <tr><td>Contra-asset</td><td>Allowance for Doubtful Accounts</td><td>Accumulated Depreciation</td></tr>
        <tr><td>Net amount</td><td>Net realizable value</td><td>Book value</td></tr><tr><td>Adjusting entry</td><td>Dr Bad Debt Expense / Cr AFDA</td><td>Dr Depreciation Expense / Cr Accum. Dep.</td></tr></table>
      <p>Both adjusting entries lower net income and lower the net asset reported.</p>` },
  closing: { ch: 11, id: "c11-closing", title: "Ch 8 ↔ Ch 11: where expenses and revenues go",
    body: `<p>Bad Debt Expense and Interest Revenue (Ch 8) are <b>temporary accounts</b>. At year end they're closed into <b>Retained Earnings</b> (Ch 11).
      So a bad debt estimate lowers net income <i>and</i> ends up lowering stockholders' equity.</p>` },
  closing2: { ch: 11, id: "c11-closing", title: "Ch 11: the full closing process",
    body: `<p>Closing isn't just for Dividends. <b>Every</b> revenue and expense from Chapters 8–10 (interest revenue, bad debt expense, depreciation, wages, interest expense) is closed into Retained Earnings too. The closing section lets you run a whole year.</p>` },
  notes: { ch: 10, id: "c10-notes", title: "Ch 8 ↔ Ch 10: two sides of the same note",
    body: `<p>A note is a receivable for the <b>lender</b> (Ch 8) and a payable for the <b>borrower</b> (Ch 10). Every entry is a mirror image, and both use Interest = Principal × Rate × Time:</p>
      <table class="tbl"><tr><th>Event</th><th>Lender (Ch 8)</th><th>Borrower (Ch 10)</th></tr>
        <tr><td>Create note</td><td>Dr Notes Receivable / Cr Cash</td><td>Dr Cash / Cr Notes Payable</td></tr>
        <tr><td>Year-end accrual</td><td>Dr Interest Receivable / Cr Interest Revenue</td><td>Dr Interest Expense / Cr Interest Payable</td></tr>
        <tr><td>Net income</td><td class="good">↑ revenue</td><td class="bad">↓ expense</td></tr></table>` },
  notes2: { ch: 10, id: "c10-notes", title: "Ch 9 ↔ Ch 10: buying an asset with a note",
    body: `<p>In PE E9-3, O'Connor paid $10,000 cash and signed a <b>note payable</b> for the other $30,000 of a machine. The machine is capitalized (Ch 9), and the note is a liability that will accrue interest (Ch 10).</p>
      ${eq("Machine +40,000; Cash −10,000", "Note Payable +30,000", "")}` },
  turnover: { ch: 9, id: "c9-turnover", title: "Ch 8 ↔ Ch 9: turnover ratios",
    body: `<p>Both ratios ask "how much revenue does each dollar of this asset produce?" and both divide by an <b>average</b> of beginning and ending balances.</p>
      <p>Receivables turnover (Ch 8) = Net Sales ÷ Average Net Receivables<br>Fixed asset turnover (Ch 9) = Net Revenue ÷ Average Net Fixed Assets</p><p>Higher is better for both.</p>` },
  debtequity: { ch: 11, id: "c11-debtequity", title: "Ch 10 ↔ Ch 11: debt vs. equity",
    body: `<p>A company finances its assets with <b>liabilities</b> (Ch 10) or <b>stockholders' equity</b> (Ch 11): Assets = Liabilities + Equity.</p>
      <p>Debt: interest is tax deductible and owners keep control, but it must be repaid, and interest expense lowers net income. Equity: no repayment and dividends are optional, but new owners share control. Dividends aren't an expense.</p>` },
  divpayable: { ch: 10, id: "c10-accrued", title: "Ch 11 ↔ Ch 10: Dividends Payable",
    body: `<p>Once the board declares a cash dividend (Ch 11), the company legally owes it, so <b>Dividends Payable</b> is a current liability (Ch 10) until it's paid on the payment date.</p>` },
  adjusting: { ch: 11, id: "c11-closing", title: "All chapters: the adjusting entries side by side",
    body: `<table class="tbl"><tr><th>Ch</th><th>Adjusting entry</th><th>Net income</th></tr>
        <tr><td>8</td><td>Dr Bad Debt Expense / Cr AFDA</td><td class="bad">↓</td></tr>
        <tr><td>8</td><td>Dr Interest Receivable / Cr Interest Revenue</td><td class="good">↑</td></tr>
        <tr><td>9</td><td>Dr Depreciation (Amortization) Expense / Cr Accum. Dep. (Intangible)</td><td class="bad">↓</td></tr>
        <tr><td>10</td><td>Dr Wages / Payroll Tax / Income Tax / Interest Expense / Cr a Payable</td><td class="bad">↓</td></tr>
        <tr><td>10</td><td>Dr Deferred Revenue / Cr Revenue</td><td class="good">↑</td></tr></table>
      <p>Every one pairs a <b>temporary</b> account (revenue or expense) with a <b>balance sheet</b> account. Then in Ch 11 the temporary accounts are closed into Retained Earnings.</p>` }
});
