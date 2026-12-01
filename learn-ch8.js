/* Chapter 8 walkthrough: Receivables, Bad Debt Expense, and Interest Revenue */
WALK[8] = { title: "Receivables", sections: [

{ id: "c8-credit", obj: "Objective 1", title: "Why sell on credit?",
  html: `
  <p>Companies can require cash right away or let customers <b>buy now and pay later</b> (sell on credit / "on account").
     Selling on credit is a trade-off:</p>
  <div class="cards">
    <div><b class="good">Benefit</b>More customers can buy, so sales go up.</div>
    <div><b class="bad">Cost 1: bad debts</b>Some customers never pay. That loss is <b>Bad Debt Expense</b>.</div>
    <div><b class="bad">Cost 2: waiting</b>Cash arrives later, so the company has to wait to use it.</div>
    <div><b class="bad">Cost 3: paperwork</b>Running credit checks and collecting accounts costs money.</div>
  </div>
  <div class="key">The rest of this chapter is about <b>measuring the cost of extending credit honestly</b>: estimating the bad debts,
     reporting receivables at what will really be collected, and recording interest earned on notes.</div>`
},

{ id: "c8-types", obj: "Objective 2", title: "Types of receivables",
  html: `
  <p><b>Receivables</b> are amounts due from individuals and companies that are expected to be collected in cash. There are three kinds:</p>
  <div class="cards">
    <div><b>Accounts Receivable</b>Amounts customers owe on account from the sale of goods and services. No formal paperwork.</div>
    <div><b>Notes Receivable</b>A written promise (formal instrument) for an amount to be received. Usually charges <b>interest</b>.</div>
    <div><b>Other Receivables</b>Nontrade receivables: interest, loans to officers, advances to employees, income taxes refundable.</div>
  </div>
  <div class="viz"><div class="viz-title">Quick check: which kind of receivable?</div><div id="sort"></div></div>`,
  init(p) {
    const items = [["A customer bought $500 of goods and will pay in 30 days", 0],
                   ["An employee signed a 1-year, 10% promise to repay a $70,000 loan", 1],
                   ["The IRS owes the company a $2,000 tax refund", 2],
                   ["A customer converted an overdue account into a signed 6-month note", 1]];
    const names = ["Accounts Receivable", "Notes Receivable", "Other Receivable"];
    $("#sort", p).innerHTML = items.map(([t], i) => `<p>${i + 1}. ${t}<br>${names.map((n, k) =>
      `<button class="choice" data-i="${i}" data-k="${k}">${n}</button>`).join("")}</p>`).join("");
    $$(".choice", p).forEach(b => b.onclick = () => {
      const ok = items[b.dataset.i][1] === Number(b.dataset.k);
      $$(`.choice[data-i="${b.dataset.i}"]`, p).forEach(x => x.classList.remove("right", "wrong"));
      b.classList.add(ok ? "right" : "wrong");
    });
  }
},

{ id: "c8-nrv", obj: "Objective 2", title: "Net realizable value and the Allowance",
  html: `
  <p>Accounts Receivable is a current asset, and it must be reported at <b>net realizable value (NRV)</b>: the amount the company actually expects to collect.</p>
  <p>Nobody knows yet <i>which</i> customers won't pay, so the company can't remove specific accounts. Instead it builds a
     separate <b>Allowance for Doubtful Accounts (AFDA)</b>: a <b>contra-asset</b> with a normal <b>credit</b> balance that is subtracted from A/R
     <button class="x" data-x="contra">Ch 9: same idea as Accumulated Depreciation</button>.</p>
  <div class="viz"><div class="viz-title">Drag the sliders: A/R, gross − AFDA = A/R, net</div>
    <div class="row"><label>A/R, gross <input type="range" name="g" min="10000" max="200000" step="1000" value="100000"></label>
                     <label>AFDA <input type="range" name="a" min="0" max="40000" step="500" value="6000"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const g = v(p, "g"), a = Math.min(v(p, "a"), g), n = g - a;
      $(".out", p).innerHTML = `
        <div class="stackbar"><div style="width:${n / g * 100}%;background:#1a095c">Net (NRV) ${m(n)}</div>
          <div style="width:${a / g * 100}%;background:#c62828">AFDA ${m(a)}</div></div>
        <table class="tbl"><tr><td>Accounts Receivable</td><td>${m(g)}</td></tr>
          <tr><td>Less: Allowance for Doubtful Accounts</td><td>(${m(a)})</td></tr>
          <tr><th>Accounts Receivable, net</th><th>${m(n)}</th></tr></table>
        <p>The balance sheet shows <b>${m(n)}</b>, the amount the company expects to collect.</p>`;
    });
  }
},

{ id: "c8-methods", obj: "Objective 2", title: "Direct write-off vs. allowance method",
  html: `
  <div class="cards">
    <div><b class="bad">Direct write-off method</b>NOT allowed under GAAP. Bad debt expense is recorded only when it becomes clear a customer can't pay, often in a <i>later year</i> than the sale.</div>
    <div><b class="good">Allowance method</b>Required by GAAP. Bad debt expense is <b>estimated</b> and recorded in the <i>same period as the sale</i>. Later write-offs come out of the allowance, with no new expense.</div>
  </div>
  <div class="viz"><div class="viz-title">See why GAAP requires the allowance method</div>
    <p>Year 1: credit sales of $50,000. The company expects $1,000 of them to go bad. Year 2: no sales, and $1,000 of Year 1 accounts are written off.</p>
    <div class="row"><button class="btn" data-m="direct">Direct write-off</button><button class="btn ghost" data-m="allow">Allowance method</button></div>
    <div class="out"></div></div>`,
  init(p) {
    const show = mth => {
      $$("[data-m]", p).forEach(b => b.className = "btn" + (b.dataset.m === mth ? "" : " ghost"));
      const bde = mth === "direct" ? [0, 1000] : [1000, 0];
      const rev = [50000, 0];
      $(".out", p).innerHTML = `
        <table class="tbl"><tr><th></th><th>Year 1</th><th>Year 2</th></tr>
          <tr><td>Sales revenue</td><td>${m(rev[0])}</td><td>${m(rev[1])}</td></tr>
          <tr><td>Bad debt expense</td><td>${m(bde[0])}</td><td>${m(bde[1])}</td></tr>
          <tr><th>Effect on net income</th><th>${m(rev[0] - bde[0])}</th><th>${m(rev[1] - bde[1])}</th></tr></table>
        ${mth === "direct"
          ? `<p class="bad">The expense lands in Year 2, a year with no related sales. Year 1 net income is <b>overstated</b> and Year 2 is understated. The expense isn't matched to the revenue that caused it.</p>`
          : `<p class="good">The expense is recorded in Year 1 with the sales that caused it (matching). The Year 2 write-off is <b>Dr AFDA / Cr A/R</b>, with no expense and no net income effect.</p>`}`;
    };
    $$("[data-m]", p).forEach(b => b.onclick = () => show(b.dataset.m));
    show("direct");
  }
},

{ id: "c8-estimate", obj: "Objective 2", title: "Two ways to estimate bad debts",
  html: `
  <div class="cards">
    <div><b>% of credit sales</b> (income statement approach)<br>Expense = credit sales × %. The expense is calculated <b>directly</b>, and whatever is already in AFDA doesn't matter.</div>
    <div><b>% of receivables / aging</b> (balance sheet approach)<br>First find what AFDA <b>should</b> be. Expense = the amount needed to <b>adjust AFDA to that balance</b>.</div>
  </div>
  <div class="viz"><div class="viz-title">Compare them with the same company</div>
    <div class="row">
      <label>Credit sales <input name="cs" type="number" value="400000"></label>
      <label>% of credit sales <input name="pcs" type="number" step="0.1" value="1"></label>
      <label>Gross A/R <input name="ar" type="number" value="80000"></label>
      <label>% of receivables <input name="par" type="number" step="0.1" value="5"></label>
      <label>AFDA before adjusting <input name="bal" type="number" value="1500"></label>
      <label>That balance is a… <select name="side"><option value="cr">credit</option><option value="dr">debit</option></select></label>
    </div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const salesExp = v(p, "cs") * v(p, "pcs") / 100;
      const target = v(p, "ar") * v(p, "par") / 100;
      const bal = v(p, "bal") * (v(p, "side") === "cr" ? 1 : -1);
      const arExp = target - bal;
      $(".out", p).innerHTML = `
        <table class="tbl"><tr><th></th><th>% of credit sales</th><th>% of receivables</th></tr>
          <tr><td>What you calculate first</td><td>Expense = ${m(salesExp)}</td><td>Target AFDA = ${m(target)}</td></tr>
          <tr><td>Existing AFDA balance used?</td><td>No</td><td>Yes: ${m(Math.abs(bal))} ${bal >= 0 ? "credit" : "debit"}</td></tr>
          <tr><th>Bad Debt Expense</th><th>${m(salesExp)}</th><th>${m(arExp)}</th></tr>
          <tr><td>Ending AFDA (credit)</td><td>${m(bal + salesExp)}</td><td>${m(target)}</td></tr></table>
        <p>Receivables approach: ${bal >= 0 ? `target − credit balance = ${m(target)} − ${m(bal)}` : `target + debit balance = ${m(target)} + ${m(-bal)}`} = <b>${m(arExp)}</b>.
           A <b>debit</b> balance means write-offs were bigger than last year's estimate, so you need a bigger credit to climb back up.</p>
        ${niBox(`Either way the entry is <b>Dr Bad Debt Expense / Cr AFDA</b>. The expense lowers net income.`)}`;
    });
  }
},

{ id: "c8-aging", obj: "Objective 2", title: "Aging of accounts receivable",
  html: `
  <p>The aging method is a balance sheet approach. The older an account, the less likely it will be collected, so older groups get higher percentages. There are three steps:</p>
  <p><b>(1)</b> Prepare an aged list of A/R → <b>(2)</b> estimate a bad debt % for each age group → <b>(3)</b> compute total estimated bad debts, then adjust AFDA to it.</p>
  <div class="viz"><div class="viz-title">Aging schedule (starts with the VFC numbers from the slides; change any number)</div>
    <table class="tbl" id="ag"><tr><th>Days unpaid</th><th>Balance</th><th>Est. uncollectible %</th><th>Est. uncollectible $</th></tr></table>
    <div class="row"><label>AFDA before adjusting <input name="bal" type="number" value="14200"></label>
      <label>Balance is a… <select name="side"><option value="cr">credit</option><option value="dr">debit</option></select></label></div>
    <div class="out"></div></div>`,
  init(p) {
    const rows = [["0–30", 120000, 1], ["31–60", 45000, 10], ["61–90", 37000, 20], ["Over 90", 6000, 40]];
    $("#ag", p).innerHTML += rows.map(([d, b, r], i) =>
      `<tr><td>${d}</td><td><input name="b${i}" type="number" value="${b}" style="width:110px"></td>
       <td><input name="r${i}" type="number" value="${r}" style="width:70px">%</td><td class="e${i}"></td></tr>`).join("") +
      `<tr><th>Total</th><th class="tb"></th><th></th><th class="te"></th></tr>`;
    live(p, () => {
      let tb = 0, te = 0;
      rows.forEach((_, i) => { const e = v(p, "b" + i) * v(p, "r" + i) / 100; tb += v(p, "b" + i); te += e; $(".e" + i, p).textContent = m(e); });
      $(".tb", p).textContent = m(tb); $(".te", p).textContent = m(te);
      const bal = v(p, "bal") * (v(p, "side") === "cr" ? 1 : -1), exp = te - bal;
      $(".out", p).innerHTML = `
        <p>Step 3 says AFDA should be <b>${m(te)}</b>. It already has ${m(Math.abs(bal))} (${bal >= 0 ? "credit" : "debit"}),
           so the adjusting entry is ${m(te)} ${bal >= 0 ? "−" : "+"} ${m(Math.abs(bal))} = <b>${m(exp)}</b>.</p>
        ${je([["Bad Debt Expense", exp, 0], ["Allowance for Doubtful Accounts", 0, exp]], "Adjusting journal entry")}
        ${eq(`AFDA ↑ ${m(exp)} → Assets −${m(exp)}`, "", `Bad Debt Expense ↑ → SE −${m(exp)}`)}
        ${niBox(`Net income goes down by <b>${m(exp)}</b>. Bad Debt Expense is a temporary account that gets closed to Retained Earnings at year end
          <button class="x" data-x="closing">Ch 11: closing entries</button>.`)}`;
      $$(".x", p).forEach(b => b.onclick = () => openX(b.dataset.x));
    });
  }
},

{ id: "c8-writeoff", obj: "Objective 2", title: "Write-offs and recoveries",
  html: `
  <p>Under the allowance method, the expense was already recorded when it was estimated. Later events only move amounts between balance sheet accounts:</p>
  <div class="cards">
    <div><b>Write-off</b>Dr AFDA / Cr Accounts Receivable</div>
    <div><b>Recovery: entry 1</b> (reverse the write-off)<br>Dr Accounts Receivable / Cr AFDA</div>
    <div><b>Recovery: entry 2</b> (collect the cash)<br>Dr Cash / Cr Accounts Receivable</div>
  </div>
  <div class="viz"><div class="viz-title">Try it: watch the T-accounts (from PE E8-4: AFDA starts at a $2,000 credit)</div>
    <div class="row"><label>Amount <input name="amt" type="number" value="300"></label>
      <button class="btn" data-a="w">Write off</button><button class="btn" data-a="r">Customer pays (recovery)</button><button class="btn ghost" data-a="z">Reset</button></div>
    <div class="out"></div></div>`,
  init(p) {
    let ar = 50000, afda = 2000, cash = 0, log = [];
    const draw = () => {
      $(".out", p).innerHTML = `
        <table class="tbl"><tr><th>Account</th><th>Balance</th></tr>
          <tr><td>Accounts Receivable (gross)</td><td>${m(ar)}</td></tr>
          <tr><td>Allowance for Doubtful Accounts (credit)</td><td>${m(afda)}</td></tr>
          <tr><th>A/R, net (NRV)</th><th>${m(ar - afda)}</th></tr>
          <tr><td>Cash collected</td><td>${m(cash)}</td></tr></table>
        ${log.length ? log[log.length - 1] : ""}
        ${niBox("<b>$0</b> for every write-off and recovery. Notice that NRV doesn't change on a write-off either. Only the Bad Debt Expense <i>estimate</i> touches net income.")}`;
    };
    $$("[data-a]", p).forEach(b => b.onclick = () => {
      const a = v(p, "amt");
      if (b.dataset.a === "w") { ar -= a; afda -= a; log.push(je([["Allowance for Doubtful Accounts", a, 0], ["Accounts Receivable", 0, a]], "Write-off")); }
      if (b.dataset.a === "r") { ar += a; afda += a; ar -= a; cash += a;
        log.push(je([["Accounts Receivable", a, 0], ["Allowance for Doubtful Accounts", 0, a]], "Recovery 1: reverse the write-off") +
                 je([["Cash", a, 0], ["Accounts Receivable", 0, a]], "Recovery 2: collect the cash")); }
      if (b.dataset.a === "z") { ar = 50000; afda = 2000; cash = 0; log = []; }
      draw();
    });
    draw();
  }
},

{ id: "c8-interest", obj: "Objective 3", title: "Notes receivable and the interest formula",
  html: `
  <p>A <b>promissory note</b> is a written promise to pay a specified amount of money on demand or at a definite time. Notes are used when lending money,
     when the amount and credit period exceed normal limits, or to settle an overdue account receivable.</p>
  <div class="key"><b>Interest = Face value × Annual interest rate × Time (as a fraction of one year)</b><br>
     Time can be in months (÷ 12), days (÷ 360 on the slides) or years.</div>
  <div class="viz"><div class="viz-title">Interest calculator (slide examples: $730, 12%, 120 days = $29.20 · $1,000, 9%, 6 months = $45.00)</div>
    <div class="row"><label>Face value <input name="f" type="number" value="730"></label>
      <label>Annual rate % <input name="r" type="number" step="0.1" value="12"></label>
      <label>Time <input name="t" type="number" value="120"></label>
      <label>Unit <select name="u"><option value="360">days (÷360)</option><option value="12">months (÷12)</option><option value="1">years</option></select></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const i = v(p, "f") * v(p, "r") / 100 * v(p, "t") / Number(v(p, "u"));
      $(".out", p).innerHTML = `<p>${m(v(p, "f"))} × ${v(p, "r")}% × ${v(p, "t")}/${v(p, "u")} = <span class="big">${m(i, 2)}</span></p>`;
    });
  }
},

{ id: "c8-notecycle", obj: "Objective 3", title: "Life cycle of a note (and accrued interest)",
  html: `
  <p>Four key events happen with every note receivable. Event 2 is an <b>adjusting entry</b>: interest is earned with the passage of time, so it's recorded at year end
     <b>even though no cash came in</b> (an accrued revenue).</p>
  <div class="viz"><div class="viz-title">Note timeline (starts with the slide example: $100,000, 6%, Nov 1 to Oct 31, Dec 31 year end)</div>
    <div class="row"><label>Face value <input name="f" type="number" value="100000"></label>
      <label>Annual rate % <input name="r" type="number" step="0.1" value="6"></label>
      <label>Months before year end <input name="a" type="number" min="0" max="12" value="2"></label>
      <label>Total months (term) <input name="t" type="number" min="1" max="24" value="12"></label></div>
    <div class="out"></div></div>
  <p>The borrower records the mirror image of every one of these entries <button class="x" data-x="notes">Ch 10: notes payable</button>.</p>`,
  init(p) {
    live(p, () => {
      const f = v(p, "f"), r = v(p, "r") / 100, t = Math.max(1, v(p, "t")), a = Math.min(Math.max(0, v(p, "a")), t);
      const i1 = f * r * a / 12, iTot = f * r * t / 12, i2 = iTot - i1;
      $(".out", p).innerHTML = `
        <div class="timeline"><div class="line"></div>
          <div class="seg" style="left:0;width:${a / t * 100}%;background:#c62828">Year 1: ${a} mo</div>
          <div class="seg" style="left:${a / t * 100}%;width:${(t - a) / t * 100}%;background:#1a095c">Year 2: ${t - a} mo</div>
          <div class="mk" style="left:0">① Note created</div><div class="mk" style="left:${a / t * 100}%">② Year end (AJE)</div>
          <div class="mk" style="left:100%">③④ Maturity: interest + principal</div></div>
        ${je([["Notes Receivable", f, 0], ["Cash", 0, f]], "① Note issued")}
        ${je([["Interest Receivable", i1, 0], ["Interest Revenue", 0, i1]], `② Dec 31 adjusting entry: ${m(f)} × ${r * 100}% × ${a}/12`)}
        ${je([["Cash", f + iTot, 0], ["Interest Receivable", 0, i1], ["Interest Revenue", 0, i2], ["Notes Receivable", 0, f]], "③④ Maturity: collect interest and principal")}
        ${niBox(`Year 1 net income ↑ <b>${m(i1)}</b> (from the adjustment). Year 2 net income ↑ <b>${m(i2)}</b>. Skip the adjustment and Year 1 is understated while Year 2 is overstated.`)}`;
    });
  }
},

{ id: "c8-turnover", obj: "Objective 4", title: "Receivables turnover and days to collect",
  html: `
  <p>The <b>receivables turnover ratio</b> shows how many times, on average, the sell-then-collect cycle repeats during the period. <b>Higher = faster collection.</b></p>
  <div class="key">Receivables Turnover = Net Sales Revenue ÷ Average Net Receivables<br>
     Average Net Receivables = (Beginning net + Ending net) ÷ 2<br>
     Days to Collect (DSO) = 365 ÷ Receivables Turnover</div>
  <div class="viz"><div class="viz-title">Calculator (slide example: $500,000 ÷ $50,000 = 10 times = 36.5 days)</div>
    <div class="row"><label>Net sales revenue <input name="s" type="number" value="500000"></label>
      <label>Beginning net A/R <input name="b" type="number" value="50000"></label>
      <label>Ending net A/R <input name="e" type="number" value="50000"></label></div>
    <div class="out"></div></div>
  <p>Same structure as the fixed asset turnover ratio <button class="x" data-x="turnover">Ch 9: fixed asset turnover</button>.</p>`,
  init(p) {
    live(p, () => {
      const avg = (v(p, "b") + v(p, "e")) / 2, t = avg ? v(p, "s") / avg : 0, d = t ? 365 / t : 0;
      $(".out", p).innerHTML = `<p>Average net A/R = ${m(avg)} · Turnover = <span class="big">${t.toFixed(1)} times</span> · Days to collect = <span class="big">${d.toFixed(1)} days</span></p>
        <div class="stackbar"><div style="width:${Math.min(d / 120 * 100, 100)}%;background:${d <= 45 ? "#2e7d32" : d <= 75 ? "#b26a00" : "#c62828"}">${d.toFixed(0)} days</div><div style="flex:1;background:#eee"></div></div>
        <p>A lower turnover than last year means slower collection (collectibility got worse).</p>`;
    });
  }
},

{ id: "c8-ni", obj: "Pulling it together", title: "Ch 8 entries and net income",
  html: `
  <p>This is the part that connects the chapter: which Ch 8 entries actually change <b>net income</b>, and which only move balance sheet amounts.</p>
  <table class="tbl"><tr><th>Event</th><th>Entry</th><th>Adjusting entry?</th><th>Net income</th></tr>
    <tr><td>Estimate bad debts (year end)</td><td>Dr Bad Debt Expense / Cr AFDA</td><td>Yes</td><td class="bad">↓ decreases</td></tr>
    <tr><td>Write off an account</td><td>Dr AFDA / Cr A/R</td><td>No</td><td>No effect</td></tr>
    <tr><td>Recover a written-off account</td><td>Dr A/R / Cr AFDA, then Dr Cash / Cr A/R</td><td>No</td><td>No effect</td></tr>
    <tr><td>Lend cash on a note</td><td>Dr Notes Receivable / Cr Cash</td><td>No</td><td>No effect</td></tr>
    <tr><td>Accrue interest (year end)</td><td>Dr Interest Receivable / Cr Interest Revenue</td><td>Yes</td><td class="good">↑ increases</td></tr>
    <tr><td>Collect interest at maturity</td><td>Dr Cash / Cr Interest Receivable, Cr Interest Revenue</td><td>No</td><td class="good">↑ only the new months</td></tr></table>
  <div class="key"><b>Pattern:</b> only <b>revenues and expenses</b> (temporary accounts) change net income. Adjusting entries always touch one temporary account and one balance sheet account.
    That's why they matter: skip one and both the income statement and the balance sheet are wrong.
    <button class="x" data-x="closing">Ch 11: where temporary accounts go at year end</button></div>`
}
]};
