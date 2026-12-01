/* Chapter 10 walkthrough: Liabilities */
WALK[10] = { title: "Liabilities", sections: [

{ id: "c10-role", obj: "Objective 1", title: "The role of liabilities",
  html: `
  <p>Liabilities are created when a company <b>buys goods and services on credit</b>, <b>obtains short-term loans</b>, or <b>issues long-term debt</b>. They are one of the two ways to finance a business.
     The other is equity <button class="x" data-x="debtequity">Ch 11: debt vs. equity financing</button>.</p>
  <div class="key"><b>Current liabilities</b> are short-term obligations paid with current assets within the current operating cycle or within one year of the balance sheet date, <b>whichever is longer</b>.
     Everything else is a long-term (noncurrent) liability.</div>
  <div class="viz"><div class="viz-title">General Mills' liability section (from the slides, in millions)</div>
    <table class="tbl"><tr><th colspan="2">Current liabilities</th></tr>
      <tr><td>Accounts Payable</td><td>2,050</td></tr><tr><td>Accrued Liabilities</td><td>1,600</td></tr><tr><td>Notes Payable</td><td>270</td></tr>
      <tr><td>Current Portion of Long-Term Debt</td><td>1,100</td></tr><tr><th>Total current liabilities</th><th>5,020</th></tr>
      <tr><td>Long-term Debt</td><td>7,050</td></tr><tr><td>Other Liabilities</td><td>3,530</td></tr><tr><th>Total liabilities</th><th>15,600</th></tr></table>
    <p>The rest of this chapter walks through each line.</p></div>`
},

{ id: "c10-accrued", obj: "Objective 2", title: "Accounts payable and accrued liabilities",
  html: `
  <div class="cards">
    <div><b>Accounts Payable</b>Increases (credit) when the company receives goods or services on credit. Decreases (debit) when it pays.</div>
    <div><b>Accrued liabilities</b>Liabilities that have been <b>incurred but not yet paid</b>. They're recorded with year-end <b>adjusting entries</b>.</div>
  </div>
  <p>Examples of accrued liabilities: payroll and payroll taxes, income taxes, interest, benefits/pensions, warranty expenses, self-insurance claims, legal settlements and contingencies.</p>
  <div class="key">Every accrued liability has the same shape: <b>Dr an Expense / Cr a Payable</b>. The expense lowers net income in the period it was incurred, even though cash goes out later.
    That's the mirror image of the accrued interest <i>revenue</i> in <button class="x" data-x="notes">Ch 8: accrued interest revenue</button>.</div>
  ${niBox("Accrued expenses ↓ net income when <b>recorded</b>. The later cash payment (Dr Payable / Cr Cash) has <b>no</b> net income effect.")}`
},

{ id: "c10-payroll", obj: "Objective 2", title: "Payroll and payroll taxes",
  html: `
  <p><b>Payroll deductions</b> are withheld from employees' pay. Some are required by law (income tax, FICA) and some are voluntary (charitable donations, union dues). The company owes
     them to someone else, so they're <b>current liabilities</b>. On a paystub: gross earnings → Salaries and Wages Expense; deductions → current liabilities; net pay → cash.</p>
  <div class="viz"><div class="viz-title">Payroll calculator (slide example: Adam Palmer × 1,000 General Mills workers)</div>
    <div class="row"><label>Gross pay per worker <input name="g" type="number" step="0.01" value="600"></label><label>Income tax withheld <input name="it" type="number" step="0.01" value="60.90"></label>
      <label>FICA withheld <input name="fi" type="number" step="0.01" value="45.90"></label><label>Other (United Way) <input name="o" type="number" step="0.01" value="10"></label>
      <label>Workers <input name="w" type="number" value="1000"></label><label>Employer unemployment tax (total) <input name="u" type="number" value="4750"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const w = v(p, "w"), g = v(p, "g") * w, it = v(p, "it") * w, fi = v(p, "fi") * w, o = v(p, "o") * w, net = g - it - fi - o, u = v(p, "u");
      $(".out", p).innerHTML = `<p>Net pay per worker = ${m(v(p, "g"), 2)} − ${m(v(p, "it"), 2)} − ${m(v(p, "fi"), 2)} − ${m(v(p, "o"), 2)} = <b>${m(net / (w || 1), 2)}</b></p>
        ${je([["Salaries and Wages Expense", g, 0], ["Withheld Income Taxes Payable", 0, it], ["FICA Payable", 0, fi], ["United Way Payable", 0, o], ["Cash", 0, net]], "① Employee payroll")}
        ${je([["Payroll Tax Expense", fi + u, 0], ["FICA Tax Payable", 0, fi], ["Unemployment Tax Payable", 0, u]], "② Employer payroll taxes (the employer MATCHES the FICA)")}
        ${niBox(`Total payroll cost = gross ${m(g)} + employer FICA ${m(fi)} + unemployment ${m(u)} = <b>${m(g + fi + u)}</b>, the amount net income goes down. The employee withholdings are <i>not</i> extra cost, because they come out of gross pay.`)}`;
    });
  }
},

{ id: "c10-tax", obj: "Objective 2", title: "Accrued income taxes",
  html: `
  <p>Corporations owe income tax on their profits but pay it later, so at year end they accrue it.</p>
  <div class="viz"><div class="viz-title">Calculator (slide example: General Mills)</div>
    <div class="row"><label>Taxable income <input name="ti" type="number" value="1000000"></label><label>Tax rate % <input name="r" type="number" value="35"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const t = v(p, "ti") * v(p, "r") / 100;
      $(".out", p).innerHTML = `<p>${m(v(p, "ti"))} × ${v(p, "r")}% = <b>${m(t)}</b></p>${je([["Income Tax Expense", t, 0], ["Income Taxes Payable", 0, t]])}
        ${niBox(`Net income ↓ ${m(t)}. Income Tax Expense is the last expense on the income statement.`)}`;
    });
  }
},

{ id: "c10-notes", obj: "Objective 2", title: "Notes payable and accrued interest",
  html: `
  <p>Four key events with any note payable: <b>(1)</b> establish the note, <b>(2)</b> accrue interest incurred but not paid (adjusting entry), <b>(3)</b> record interest paid, <b>(4)</b> record principal paid.
     It's the exact mirror of the lender's side <button class="x" data-x="notes">Ch 8: notes receivable</button>.</p>
  <div class="viz"><div class="viz-title">Timeline (PE M10-6: $1,000,000, 9%, Nov 1 to June 1)</div>
    <div class="row"><label>Principal <input name="f" type="number" value="1000000"></label><label>Rate % <input name="r" type="number" step="0.1" value="9"></label>
      <label>Months before year end <input name="a" type="number" value="2"></label><label>Total months <input name="t" type="number" value="7"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const f = v(p, "f"), r = v(p, "r") / 100, t = Math.max(1, v(p, "t")), a = Math.min(Math.max(0, v(p, "a")), t), i1 = f * r * a / 12, it = f * r * t / 12;
      $(".out", p).innerHTML = `
        <div class="timeline"><div class="line"></div>
          <div class="seg" style="left:0;width:${a / t * 100}%;background:#c62828">Year 1: ${a} mo</div>
          <div class="seg" style="left:${a / t * 100}%;width:${(t - a) / t * 100}%;background:#1a095c">Year 2: ${t - a} mo</div>
          <div class="mk" style="left:0">① Borrow</div><div class="mk" style="left:${a / t * 100}%">② Year-end accrual</div><div class="mk" style="left:100%">③④ Pay interest + principal</div></div>
        ${je([["Cash", f, 0], ["Notes Payable", 0, f]], "① Borrow")}
        ${je([["Interest Expense", i1, 0], ["Interest Payable", 0, i1]], `② Adjusting entry: ${m(f)} × ${r * 100}% × ${a}/12`)}
        ${je([["Interest Payable", i1, 0], ["Interest Expense", it - i1, 0], ["Notes Payable", f, 0], ["Cash", 0, f + it]], "③④ Maturity")}
        ${eq("", `Interest Payable +${m(i1)}`, `Interest Expense → SE −${m(i1)}`)}
        ${niBox(`Year 1 net income ↓ <b>${m(i1)}</b>; Year 2 ↓ <b>${m(it - i1)}</b>.`)}`;
    });
  }
},

{ id: "c10-salestax", obj: "Objective 2", title: "Sales tax payable",
  html: `
  <p>Sales tax collected from customers is <b>not revenue</b>. The store is collecting it for the state government, so it's a liability until it's paid to the state.</p>
  <div class="viz"><div class="viz-title">Calculator (PE M10-2: $10,000 clock, 4% sales tax, cost $6,000)</div>
    <div class="row"><label>Selling price <input name="s" type="number" value="10000"></label><label>Sales tax % <input name="r" type="number" step="0.1" value="4"></label>
      <label>Cost of the item <input name="c" type="number" value="6000"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const s = v(p, "s"), t = s * v(p, "r") / 100, c = v(p, "c");
      $(".out", p).innerHTML = je([["Cash", s + t, 0], ["Sales Revenue", 0, s], ["Sales Tax Payable", 0, t]], "Record the sale") +
        je([["Cost of Goods Sold", c, 0], ["Inventory", 0, c]], "Record the cost (perpetual)") +
        niBox(`Net income ↑ ${m(s - c)} (revenue − COGS). The ${m(t)} of tax has <b>no</b> net income effect.`);
    });
  }
},

{ id: "c10-deferred", obj: "Objective 2", title: "Deferred (unearned) revenue",
  html: `
  <p>When cash is received <b>before</b> providing the goods or service, the company owes the customer something, so it's a <b>liability</b> (Deferred Revenue).
     As the company delivers, the liability turns into revenue. That's an <b>adjusting entry</b>.</p>
  <div class="viz"><div class="viz-title">Slide example: Live Nation sells $8 million of tickets in January for two concerts (May 12 and May 15)</div>
    <div class="row"><label>Concerts held so far <input type="range" name="k" min="0" max="2" value="0"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const k = v(p, "k"), earned = 4 * k, left = 8 - earned;
      $(".out", p).innerHTML = `<p><b>${k} of 2 concerts held</b></p>
        <div class="stackbar"><div style="width:${left / 8 * 100}%;background:#c62828">Deferred Revenue (liability) $${left}M</div><div style="width:${earned / 8 * 100}%;background:#2e7d32">Earned revenue $${earned}M</div></div>
        ${je([["Cash", 8000000, 0], ["Deferred Revenue", 0, 8000000]], "January: collect cash")}
        ${k ? je([["Deferred Revenue", earned * 1e6, 0], ["Ticket Revenue", 0, earned * 1e6]], `Fulfillment: ${k} concert${k > 1 ? "s" : ""} held`) : ""}
        ${niBox(k ? `Net income ↑ <b>$${earned}M</b> as the concerts are performed, not when the cash came in.` : "Collecting the cash has <b>no</b> net income effect. It isn't earned yet.")}`;
    });
  }
},

{ id: "c10-cpltd", obj: "Objective 2", title: "Current portion of long-term debt",
  html: `
  <p>Borrowers must report in <b>current liabilities</b> the portion of long-term debt that is due within one year. The rest stays noncurrent.</p>
  <div class="viz"><div class="row"><label>Total long-term debt <input name="t" type="number" value="500000"></label><label>Due within one year <input name="c" type="number" value="50000"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const t = v(p, "t") || 1, c = Math.min(v(p, "c"), t);
      $(".out", p).innerHTML = `<div class="stackbar"><div style="width:${c / t * 100}%;background:#c62828">Current ${m(c)}</div><div style="width:${(t - c) / t * 100}%;background:#1a095c">Noncurrent ${m(t - c)}</div></div>
        <p>No journal entry is needed. It's a <b>reclassification</b> on the balance sheet. It matters for the ratios lenders watch.</p>`;
    });
  }
},

{ id: "c10-bonds", obj: "Objective 3", title: "Bonds: terms and interest",
  html: `
  <p><b>Bonds</b> are financial instruments that outline the future payments a company promises to make in exchange for receiving a sum of money now.
     Common long-term liabilities: long-term notes payable, deferred income taxes and bonds payable.</p>
  <div class="cards"><div><b>Maturity date</b>When the face value is repaid.</div><div><b>Face value</b>The amount repaid at maturity (par).</div>
    <div><b>Stated interest rate</b>Sets the cash interest paid: Face × stated rate.</div></div>
  <div class="viz"><div class="viz-title">Accruing bond interest (slide example: General Mills $100,000, 6%, paid each Dec 31; monthly periods)</div>
    <div class="row"><label>Face value <input name="f" type="number" value="100000"></label><label>Stated rate % <input name="r" type="number" step="0.1" value="6"></label>
      <label>Months since last payment <input name="mo" type="number" min="1" max="12" value="1"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const i = v(p, "f") * v(p, "r") / 100 * v(p, "mo") / 12;
      $(".out", p).innerHTML = `<p>${m(v(p, "f"))} × ${v(p, "r")}% × ${v(p, "mo")}/12 = <b>${m(i)}</b></p>${je([["Interest Expense", i, 0], ["Interest Payable", 0, i]], "Adjusting entry at the end of the period")}
        ${niBox(`Net income ↓ ${m(i)}. Same accrual idea as interest on a note.`)}`;
    });
  }
},

{ id: "c10-bondprice", obj: "Objective 3", title: "Bond pricing: premium, par or discount",
  html: `
  <p>The bond price is the amount investors are willing to pay on the issue date (a present value calculation). It depends on how the bond's <b>stated rate</b> compares with the <b>market rate</b>:</p>
  <div class="cards"><div><b>Market &lt; stated</b>"I'll pay more than face value." → <span class="pill g">Premium</span></div>
    <div><b>Market = stated</b>"It's just enough." → <span class="pill b">Face value</span></div>
    <div><b>Market &gt; stated</b>"I'm not attracted (yet)." → <span class="pill r">Discount</span></div></div>
  <div class="viz"><div class="viz-title">Move the market rate and watch the price</div>
    <div class="row"><label>Face value <input name="f" type="number" value="100000"></label><label>Stated rate % <input name="s" type="number" step="0.5" value="6"></label>
      <label>Years <input name="n" type="number" value="5"></label><label>Market rate: <span id="mr"></span><input type="range" name="mk" min="1" max="12" step="0.5" value="8"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const f = v(p, "f"), s = v(p, "s") / 100, n = v(p, "n"), r = v(p, "mk") / 100;
      $("#mr", p).textContent = (r * 100).toFixed(1) + "%";
      const price = f * s * (1 - Math.pow(1 + r, -n)) / r + f * Math.pow(1 + r, -n), diff = price - f;
      const kind = Math.abs(diff) < 0.5 ? "Face value" : diff > 0 ? "Premium" : "Discount";
      $(".out", p).innerHTML = `<p>Price = <span class="big">${m(price)}</span> (${(price / f * 100).toFixed(2)} as a bond quote) →
          <span class="pill ${kind === "Premium" ? "g" : kind === "Discount" ? "r" : "b"}">${kind}</span></p>
        <table class="tbl"><tr><th>Balance sheet reporting</th><th></th></tr><tr><td>Bonds Payable</td><td>${m(f)}</td></tr>
          ${kind === "Premium" ? `<tr><td>Premium on Bonds Payable</td><td>${m(diff)}</td></tr>` : kind === "Discount" ? `<tr><td>Discount on Bonds Payable</td><td>(${m(-diff)})</td></tr>` : ""}
          <tr><th>Carrying value</th><th>${m(price)}</th></tr></table>
        ${je([["Cash", price, 0], ...(kind === "Discount" ? [["Discount on Bonds Payable", -diff, 0]] : []), ["Bonds Payable", 0, f], ...(kind === "Premium" ? [["Premium on Bonds Payable", 0, diff]] : [])], "Issue the bonds")}
        <p>A quote like <b>97</b> means 97% of face value (PE M10-9: $500,000 × 0.97 = $485,000 carrying value).</p>`;
    });
  }
},

{ id: "c10-contingent", obj: "Objective 4", title: "Contingent liabilities",
  html: `
  <p><b>Contingent liabilities</b> are potential liabilities that arise from past transactions or events, but whose ultimate resolution depends (is contingent) on a future event, like a lawsuit.</p>
  <div class="viz"><div class="viz-title">Decision tree: how is it reported?</div>
    <p>How likely is the liability? <button class="choice" data-l="p">Probable</button><button class="choice" data-l="r">Reasonably possible</button><button class="choice" data-l="x">Remote</button></p>
    <p id="est" hidden>Can the amount be reasonably estimated? <button class="choice" data-e="y">Yes</button><button class="choice" data-e="n">No</button></p>
    <div class="out"></div></div>`,
  init(p) {
    let l = null;
    const show = (html) => $(".out", p).innerHTML = html;
    $$("[data-l]", p).forEach(b => b.onclick = () => {
      l = b.dataset.l; $$("[data-l]", p).forEach(x => x.classList.toggle("sel", x === b)); $$("[data-e]", p).forEach(x => x.classList.remove("sel"));
      $("#est", p).hidden = l !== "p";
      if (l === "r") show(`<p><span class="pill b">Describe in the financial statement notes</span> e.g., "We are party to various legal actions… none reasonably likely to have a material adverse effect."</p>`);
      else if (l === "x") show(`<p><span class="pill b">Don't mention it</span></p>`); else show("");
    });
    $$("[data-e]", p).forEach(b => b.onclick = () => {
      $$("[data-e]", p).forEach(x => x.classList.toggle("sel", x === b));
      show(b.dataset.e === "y"
        ? `<p><span class="pill r">Record the liability and estimated loss</span></p>${je([["Legal Expense", 2750, 0], ["Accounts Payable", 0, 2750]], "Slide example")}${niBox("Recording it ↓ net income now.")}`
        : `<p><span class="pill b">Describe in the notes</span> (probable but can't be estimated)</p>`);
    });
  }
},

{ id: "c10-ratios", obj: "Objective 5", title: "Debt-to-assets and times interest earned",
  html: `
  <div class="key">Debt-to-Assets = Total Liabilities ÷ Total Assets (how much of the assets creditors financed)<br>
    Times Interest Earned = (Net Income + Interest Expense + Income Tax Expense) ÷ Interest Expense (how many times income covers interest)</div>
  <div class="viz"><div class="viz-title">Calculator (PE E10-10: FedEx 2016, in millions)</div>
    <div class="row"><label>Total assets <input name="a" type="number" value="46000"></label><label>Total liabilities <input name="l" type="number" value="32200"></label>
      <label>Net income <input name="ni" type="number" value="1820"></label><label>Interest expense <input name="ie" type="number" value="340"></label><label>Income tax expense <input name="t" type="number" value="920"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const d = v(p, "l") / (v(p, "a") || 1), tie = (v(p, "ni") + v(p, "ie") + v(p, "t")) / (v(p, "ie") || 1);
      $(".out", p).innerHTML = `<div class="stackbar"><div style="width:${Math.min(d, 1) * 100}%;background:#c62828">Creditors ${(d * 100).toFixed(0)}%</div><div style="flex:1;background:#2e7d32">Owners ${((1 - d) * 100).toFixed(0)}%</div></div>
        <p>Debt-to-assets = <span class="big">${d.toFixed(2)}</span> · Times interest earned = <span class="big">${tie.toFixed(2)}</span></p>
        <p>Higher debt-to-assets = more risk. Higher TIE = easier to cover interest. Net income, interest and taxes are added back because interest is paid <i>before</i> taxes.</p>`;
    });
  }
},

{ id: "c10-ni", obj: "Pulling it together", title: "Ch 10 entries and net income",
  html: `
  <table class="tbl"><tr><th>Event</th><th>Entry</th><th>Adjusting?</th><th>Net income</th></tr>
    <tr><td>Buy on credit / borrow</td><td>Dr Asset / Cr Payable</td><td>No</td><td>No effect</td></tr>
    <tr><td>Accrue wages, payroll taxes, income taxes</td><td>Dr Expense / Cr Payable</td><td>Yes</td><td class="bad">↓</td></tr>
    <tr><td>Accrue interest on notes or bonds</td><td>Dr Interest Expense / Cr Interest Payable</td><td>Yes</td><td class="bad">↓</td></tr>
    <tr><td>Pay any payable</td><td>Dr Payable / Cr Cash</td><td>No</td><td>No effect</td></tr>
    <tr><td>Collect cash in advance</td><td>Dr Cash / Cr Deferred Revenue</td><td>No</td><td>No effect</td></tr>
    <tr><td>Earn deferred revenue</td><td>Dr Deferred Revenue / Cr Revenue</td><td>Yes</td><td class="good">↑</td></tr>
    <tr><td>Collect sales tax</td><td>Cr Sales Tax Payable</td><td>No</td><td>No effect</td></tr>
    <tr><td>Record probable, estimable contingency</td><td>Dr Expense/Loss / Cr Liability</td><td>Yes</td><td class="bad">↓</td></tr></table>
  <div class="key">Liabilities only change net income through the <b>expense or revenue side</b> of an entry. Paying or borrowing never does.
    <button class="x" data-x="adjusting">See how all four chapters' adjusting entries line up</button></div>`
}
]};
