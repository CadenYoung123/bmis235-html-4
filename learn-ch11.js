/* Chapter 11 walkthrough: Stockholders' Equity */
WALK[11] = { title: "Stockholders' equity", sections: [

{ id: "c11-corp", obj: "Objective 1", title: "Corporate ownership and stockholder rights",
  html: `
  <p>The big advantage of a corporation is how easily it can <b>raise capital</b>. Large and small investors can take part because it's <b>simple to become an owner</b>,
     <b>easy to transfer ownership</b>, and owners have <b>limited liability</b>.</p>
  <p>What do stockholders get for their investment?</p>
  <div class="cards">
    <div><b>Voting rights</b>Stockholders own the company and vote (e.g., for the board of directors).</div>
    <div><b>Dividends</b>A share of distributed earnings, if the board declares them.</div>
    <div><b>Residual claims</b>A claim on whatever assets are left in a liquidation, after creditors are paid.</div>
    <div><b>Preemptive rights</b>The first chance to buy shares in a new stock issuance (keeping their ownership %).</div>
  </div>`
},

{ id: "c11-debtequity", obj: "Objective 1", title: "Equity vs. debt financing",
  html: `
  <div class="cards">
    <div><b class="good">Advantages of equity</b>Equity does not have to be repaid, and dividends are optional.</div>
    <div><b class="good">Advantages of debt</b>Interest on debt is tax deductible, and debt does not change stockholder control.</div>
  </div>
  <p>Debt is covered in <button class="x" data-x="debtequity">Ch 10: liabilities and bonds</button>. Here's the trade-off in numbers:</p>
  <div class="viz"><div class="viz-title">Raise $1,000,000: bonds or stock?</div>
    <div class="row"><label>Income before interest &amp; tax <input name="ebit" type="number" value="300000"></label><label>Bond interest rate % <input name="r" type="number" value="8"></label>
      <label>Tax rate % <input name="t" type="number" value="25"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const e = v(p, "ebit"), i = 1e6 * v(p, "r") / 100, t = v(p, "t") / 100;
      const niD = (e - i) * (1 - t), niE = e * (1 - t);
      $(".out", p).innerHTML = `<table class="tbl"><tr><th></th><th>Issue bonds</th><th>Issue stock</th></tr>
        <tr><td>Interest expense</td><td>${m(i)}</td><td>${m(0)}</td></tr><tr><td>Income tax</td><td>${m((e - i) * t)}</td><td>${m(e * t)}</td></tr>
        <tr><th>Net income</th><th>${m(niD)}</th><th>${m(niE)}</th></tr><tr><td>Must be repaid?</td><td>Yes</td><td>No</td></tr><tr><td>New owners voting?</td><td>No</td><td>Yes</td></tr></table>
        <p>Interest cut taxes by <b>${m(i * t)}</b>, so the true cost of the debt is less than the interest paid. Dividends are <b>not</b> an expense and don't reduce taxes.</p>`;
    });
  }
},

{ id: "c11-shares", obj: "Objective 2", title: "Authorized, issued, outstanding, treasury",
  html: `
  <div class="cards">
    <div><b>Authorized</b>The maximum number of shares that can be issued.</div>
    <div><b>Issued</b>Shares sold at some point. Issued = Outstanding + Treasury.</div>
    <div><b>Outstanding</b>Issued shares currently owned by stockholders.</div>
    <div><b>Treasury</b>Issued shares the corporation has bought back.</div>
  </div>
  <div class="viz"><div class="viz-title">Play with it (PE E11-1: General Mills, in millions)</div>
    <div class="row"><label>Authorized <input name="a" type="number" value="1000"></label><label>Issued <input name="i" type="number" value="755"></label>
      <label>Treasury (start) <input name="t" type="number" value="156"></label><label>Reissued from treasury <input name="re" type="number" value="9"></label><label>Bought back <input name="bb" type="number" value="11"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const a = v(p, "a") || 1, i = Math.min(v(p, "i"), a), t = Math.max(0, v(p, "t") - v(p, "re") + v(p, "bb")), o = i - t;
      $(".out", p).innerHTML = `<div class="stackbar"><div style="width:${o / a * 100}%;background:#1a095c">Outstanding ${o}</div>
          <div style="width:${t / a * 100}%;background:#b26a00">Treasury ${t}</div><div style="width:${(a - i) / a * 100}%;background:#9e9e9e">Unissued ${a - i}</div></div>
        <p>Issued = <b>${i}</b> (treasury trades don't change it) · Treasury = ${v(p, "t")} − ${v(p, "re")} + ${v(p, "bb")} = <b>${t}</b> · Outstanding = ${i} − ${t} = <b>${o}</b></p>`;
    });
  }
},

{ id: "c11-par", obj: "Objective 2", title: "Par value, market price and stock offerings",
  html: `
  <div class="cards">
    <div><b>Par value</b>An arbitrary amount assigned to each share when it's authorized. Usually tiny, like $0.01. Some states allow <b>no-par</b> stock.</div>
    <div><b>Market price</b>What a share actually sells for in the market. <b>Par ≠ market price.</b></div>
    <div><b>IPO</b>Initial public offering: the first time a corporation issues stock to the public.</div>
    <div><b>SEO</b>Seasoned equity offering: later issues of new stock to the public.</div>
  </div>
  <div class="key">When investors trade shares with <i>each other</i> on a stock exchange, the corporation gets no money, so it records <b>no journal entry</b>. Only the company's own issuances and buybacks are recorded.</div>`
},

{ id: "c11-issue", obj: "Objective 2", title: "Issuing stock",
  html: `
  <p>Most stock issuances are for cash. Par value goes to the <b>Common Stock</b> account. Anything received above par goes to <b>Additional Paid-In Capital (APIC)</b>.</p>
  <div class="viz"><div class="viz-title">Calculator (slide example: National Beverage)</div>
    <div class="row"><label>Shares issued <input name="n" type="number" value="100000"></label><label>Par value <input name="par" type="number" step="0.01" value="0.01"></label>
      <label>Price per share <input name="pr" type="number" step="0.01" value="20"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const n = v(p, "n"), cs = n * v(p, "par"), cash = n * v(p, "pr");
      $(".out", p).innerHTML = je([["Cash", cash, 0], ["Common Stock", 0, cs], ["Additional Paid-In Capital", 0, cash - cs]]) +
        eq(`Cash +${m(cash)}`, "", `Common Stock +${m(cs)}, APIC +${m(cash - cs)}`) + niBox("<b>No effect.</b> Selling stock is financing, not earning.");
    });
  }
},

{ id: "c11-treasury", obj: "Objective 2", title: "Treasury stock: buying back and reissuing",
  html: `
  <p>Why buy back stock? To signal the stock is worth acquiring, to have shares to reissue to buy other companies or for employee stock options, and to <b>reduce outstanding shares and boost per-share earnings</b>.</p>
  <p>Treasury Stock is a <b>contra-equity</b> account recorded at <b>cost</b>. A company never reports a gain or loss on its own stock. Differences go to APIC.</p>
  <div class="viz"><div class="viz-title">Slide example: National Beverage buys 50,000 shares at $25, then reissues some</div>
    <div class="row"><label>Shares bought back <input name="n" type="number" value="50000"></label><label>Cost per share <input name="c" type="number" value="25"></label>
      <label>Shares reissued <input name="r" type="number" value="5000"></label><label>Reissue price <input name="rp" type="number" value="28"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const buy = v(p, "n") * v(p, "c"), r = Math.min(v(p, "r"), v(p, "n")), cash = r * v(p, "rp"), cost = r * v(p, "c"), d = cash - cost;
      const lines = [["Cash", cash, 0]]; if (d < 0) lines.push(["Additional Paid-In Capital", -d, 0]);
      lines.push(["Treasury Stock", 0, cost]); if (d > 0) lines.push(["Additional Paid-In Capital", 0, d]);
      $(".out", p).innerHTML = je([["Treasury Stock", buy, 0], ["Cash", 0, buy]], "Buy back") + eq(`Cash −${m(buy)}`, "", `Treasury Stock ↑ → SE −${m(buy)}`) +
        je(lines, `Reissue ${r.toLocaleString()} shares (cost ${m(cost)})`) +
        niBox(`<b>No effect</b>, even though the reissue was ${d >= 0 ? "above" : "below"} cost by ${m(Math.abs(d))}. That amount goes to APIC instead of a gain or loss.`);
    });
  }
},

{ id: "c11-dividends", obj: "Objective 3", title: "Cash dividends and the key dates",
  html: `
  <p>Cash dividends are <b>declared by the board of directors</b>, are <b>not legally required</b>, require <b>enough Retained Earnings and cash</b>, and <b>create a liability at declaration</b>
     <button class="x" data-x="divpayable">Ch 10: Dividends Payable is a current liability</button>.</p>
  <div class="viz"><div class="viz-title">Click each date (slide example: National Beverage, $238 million)</div>
    <p><button class="choice" data-d="0">1. Declaration date</button><button class="choice" data-d="1">2. Date of record</button>
       <button class="choice" data-d="2">3. Date of payment</button><button class="choice" data-d="3">4. Year end</button></p><div class="out"></div></div>`,
  init(p) {
    const a = 238000000;
    const info = [
      `<p>The board declares the dividend, and a liability now exists.</p>${je([["Dividends", a, 0], ["Dividends Payable", 0, a]])}${eq("", `Dividends Payable +${m(a)}`, `Dividends ↑ → SE −${m(a)}`)}`,
      `<p>Determines <b>who</b> gets paid. Record keeping only: <span class="pill r">NO ENTRY</span></p>`,
      `<p>Pay the liability.</p>${je([["Dividends Payable", a, 0], ["Cash", 0, a]])}${eq(`Cash −${m(a)}`, `Dividends Payable −${m(a)}`, "")}`,
      `<p>All temporary accounts, <b>including Dividends</b>, are closed into Retained Earnings.</p>${je([["Retained Earnings", a, 0], ["Dividends", 0, a]])}
       <p><button class="x" data-x="closing2">See the full closing process</button></p>`];
    $$("[data-d]", p).forEach(b => b.onclick = () => {
      $$("[data-d]", p).forEach(x => x.classList.toggle("sel", x === b));
      $(".out", p).innerHTML = info[b.dataset.d] + niBox("Dividends are <b>never an expense</b>, so they don't change net income. They reduce Retained Earnings directly.");
      $$(".x", p).forEach(x => x.onclick = () => openX(x.dataset.x));
    });
  }
},

{ id: "c11-closing", obj: "Objective 3 (year end)", title: "Closing temporary accounts into Retained Earnings",
  html: `
  <p>This is where every chapter meets. <b>Temporary accounts</b> (revenues, expenses, dividends) track one year at a time. At year end they are <b>closed</b>, reset to zero,
     and their net amount moves into <b>Retained Earnings</b>, a permanent account. That's how net income becomes part of stockholders' equity.</p>
  <div class="viz"><div class="viz-title">Close a year that uses entries from Chapters 8–11</div>
    <div class="row"><label>Sales revenue <input name="s" type="number" value="500000"></label><label>Interest revenue (Ch 8) <input name="ir" type="number" value="3500"></label>
      <label>Bad debt expense (Ch 8) <input name="bd" type="number" value="9750"></label><label>Depreciation expense (Ch 9) <input name="de" type="number" value="20000"></label>
      <label>Other expenses (wages, Ch 10) <input name="oe" type="number" value="400000"></label><label>Interest expense (Ch 10) <input name="ie" type="number" value="15000"></label>
      <label>Dividends declared (Ch 11) <input name="dv" type="number" value="30000"></label><label>Beginning Retained Earnings <input name="re" type="number" value="220000"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const rev = v(p, "s") + v(p, "ir"), exp = v(p, "bd") + v(p, "de") + v(p, "oe") + v(p, "ie"), ni = rev - exp, dv = v(p, "dv"), end = v(p, "re") + ni - dv;
      $(".out", p).innerHTML = `
        ${je([["Sales Revenue", v(p, "s"), 0], ["Interest Revenue", v(p, "ir"), 0], ["Bad Debt Expense", 0, v(p, "bd")], ["Depreciation Expense", 0, v(p, "de")],
              ["Wages and Other Expenses", 0, v(p, "oe")], ["Interest Expense", 0, v(p, "ie")], [ni >= 0 ? "Retained Earnings (net income)" : "Retained Earnings", ni < 0 ? -ni : 0, ni >= 0 ? ni : 0]].map(r => r),
             "① Close revenues and expenses (zero them out)")}
        ${je([["Retained Earnings", dv, 0], ["Dividends", 0, dv]], "② Close Dividends")}
        <table class="tbl"><tr><td>Beginning Retained Earnings</td><td>${m(v(p, "re"))}</td></tr><tr><td>+ Net income (${m(rev)} − ${m(exp)})</td><td>${m(ni)}</td></tr>
          <tr><td>− Dividends</td><td>(${m(dv)})</td></tr><tr><th>Ending Retained Earnings</th><th>${m(end)}</th></tr></table>
        ${niBox("Change any adjusting-entry amount above (bad debts, depreciation, interest) and watch net income, then Retained Earnings, change. A missed adjustment doesn't just affect one year's income statement. It carries into equity on the balance sheet.")}`;
    });
  }
},

{ id: "c11-stockdiv", obj: "Objective 3", title: "Stock dividends and stock splits",
  html: `
  <div class="cards">
    <div><b>Stock dividend</b>Extra shares given to stockholders. No change in total SE or par; everyone keeps the same ownership %.
      <br><b>Small (&lt; 25%)</b>: record at <b>market value</b>. <b>Large (&gt; 25%)</b>: record at <b>par value</b>. The entry moves an amount from Retained Earnings to other equity accounts.</div>
    <div><b>Stock split</b>More shares, with par value per share cut proportionally. Retained earnings is not affected. No journal entry: "more pieces of the same pie."</div>
  </div>
  <div class="viz"><div class="viz-title">Compare (PE E11-14: Jones Corp, 100,000 shares, $1 par, market $8)</div>
    <div class="row"><label>Shares outstanding <input name="n" type="number" value="100000"></label><label>Par <input name="par" type="number" step="0.01" value="1"></label>
      <label>APIC <input name="ap" type="number" value="90000"></label><label>Retained earnings <input name="re" type="number" value="170000"></label>
      <label>Market price <input name="mp" type="number" value="8"></label><label>Stock dividend % <input name="pct" type="number" value="100"></label><label>Split (x-for-1) <input name="sp" type="number" value="2"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const n = v(p, "n"), par = v(p, "par"), ap = v(p, "ap"), re = v(p, "re"), mp = v(p, "mp"), pct = v(p, "pct") / 100, sp = v(p, "sp") || 1;
      const newSh = n * pct, small = pct < 0.25, amt = newSh * (small ? mp : par);
      const d = { sh: n + newSh, par, cs: (n + newSh) * par, ap: ap + (small ? newSh * (mp - par) : 0), re: re - amt };
      const s = { sh: n * sp, par: par / sp, cs: n * par, ap, re };
      const col = x => `<td>${x.sh.toLocaleString()}</td><td>$${x.par.toFixed(2)}</td><td>${m(x.cs)}</td><td>${m(x.ap)}</td><td>${m(x.re)}</td><td><b>${m(x.cs + x.ap + x.re)}</b></td>`;
      $(".out", p).innerHTML = `<table class="tbl"><tr><th></th><th>Shares</th><th>Par</th><th>Common stock</th><th>APIC</th><th>Retained earnings</th><th>Total SE</th></tr>
        <tr><td>Before</td>${col({ sh: n, par, cs: n * par, ap, re })}</tr>
        <tr><td>After ${pct * 100}% stock dividend (${small ? "small → market" : "large → par"})</td>${col(d)}</tr>
        <tr><td>After ${sp}-for-1 split</td>${col(s)}</tr></table>
        ${je(small ? [["Retained Earnings", amt, 0], ["Common Stock", 0, newSh * par], ["Additional Paid-In Capital", 0, newSh * (mp - par)]] : [["Retained Earnings", amt, 0], ["Common Stock", 0, amt]], "Stock dividend entry")}
        <p>Total stockholders' equity doesn't change in either case. ${niBox("<b>No effect</b> from stock dividends or splits.")}</p>`;
    });
  }
},

{ id: "c11-preferred", obj: "Objective 4", title: "Preferred stock and dividend preferences",
  html: `
  <p>Preferred stock has <b>priority over common stock</b>, usually a <b>fixed dividend rate</b> (% × par), and <b>different voting rights</b> (often none).</p>
  <div class="cards"><div><b>Current dividend preference</b>This year's preferred dividend is paid before any common dividends.</div>
    <div><b>Cumulative dividend preference</b>Unpaid dividends from previous years (<b>dividends in arrears</b>) must also be paid before common gets anything.</div></div>
  <div class="viz"><div class="viz-title">Split a dividend (PE E11-10: Hoffman Co., $62,000, no dividends for 2 years)</div>
    <div class="row"><label>Preferred shares <input name="ps" type="number" value="6000"></label><label>Preferred par <input name="pp" type="number" value="10"></label>
      <label>Preferred rate % <input name="pr" type="number" value="8"></label><label>Common shares <input name="cs" type="number" value="40000"></label>
      <label>Total dividend <input name="t" type="number" value="62000"></label><label>Years skipped <input name="y" type="number" value="2"></label>
      <label>Type <select name="cum"><option value="1">Cumulative</option><option value="0">Noncumulative</option></select></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const one = v(p, "ps") * v(p, "pp") * v(p, "pr") / 100, cum = v(p, "cum") === "1", owed = one * (1 + (cum ? v(p, "y") : 0));
      const pref = Math.min(owed, v(p, "t")), com = v(p, "t") - pref;
      $(".out", p).innerHTML = `<p>One year of preferred dividends = ${v(p, "ps").toLocaleString()} × $${v(p, "pp")} × ${v(p, "pr")}% = <b>${m(one)}</b>.
          ${cum ? `Cumulative: ${v(p, "y")} years in arrears + this year = <b>${m(owed)}</b>.` : "Noncumulative: skipped years are lost, so only this year counts."}</p>
        <div class="stackbar"><div style="width:${pref / (v(p, "t") || 1) * 100}%;background:#b26a00">Preferred ${m(pref)}</div><div style="flex:1;background:#1a095c">Common ${m(com)}</div></div>
        <p>Per share: preferred <b>$${(pref / (v(p, "ps") || 1)).toFixed(2)}</b> · common <b>$${(com / (v(p, "cs") || 1)).toFixed(2)}</b></p>`;
    });
  }
},

{ id: "c11-ratios", obj: "Objective 5", title: "EPS, ROE and P/E",
  html: `
  <div class="key">EPS = (Net Income − Preferred Dividends) ÷ Average Number of Common Shares Outstanding (the single most widely watched ratio)<br>
    ROE = Net Income ÷ Average Stockholders' Equity<br>P/E = Market price per share ÷ EPS</div>
  <div class="viz"><div class="viz-title">Calculator (slide example: National Beverage 2016, in millions)</div>
    <div class="row"><label>Net income <input name="ni" type="number" step="0.1" value="61.2"></label><label>Preferred dividends <input name="pd" type="number" step="0.01" value="0.20"></label>
      <label>Avg. common shares <input name="sh" type="number" step="0.1" value="46.6"></label><label>Avg. stockholders' equity <input name="se" type="number" value="250"></label>
      <label>Share price <input name="px" type="number" value="45"></label></div><div class="out"></div></div>
  <p>A stock <b>repurchase</b> raises EPS and ROE: same income, fewer shares, and less equity (see PE E11-17).</p>`,
  init(p) {
    live(p, () => {
      const eps = (v(p, "ni") - v(p, "pd")) / (v(p, "sh") || 1);
      $(".out", p).innerHTML = `<p>EPS = (${v(p, "ni")} − ${v(p, "pd")}) ÷ ${v(p, "sh")} = <span class="big">$${eps.toFixed(2)}</span> ·
        ROE = <span class="big">${(v(p, "ni") / (v(p, "se") || 1) * 100).toFixed(1)}%</span> · P/E = <span class="big">${(eps ? v(p, "px") / eps : 0).toFixed(1)}</span></p>
        <p>(The equity and share price inputs are sample numbers you can change. The slides give only the EPS inputs.)</p>`;
    });
  }
},

{ id: "c11-ni", obj: "Pulling it together", title: "Ch 11 entries and net income",
  html: `
  <table class="tbl"><tr><th>Event</th><th>Entry</th><th>Net income</th><th>Total SE</th></tr>
    <tr><td>Issue stock</td><td>Dr Cash / Cr Common Stock, APIC</td><td>No effect</td><td class="good">↑</td></tr>
    <tr><td>Buy treasury stock</td><td>Dr Treasury Stock / Cr Cash</td><td>No effect</td><td class="bad">↓</td></tr>
    <tr><td>Reissue treasury stock</td><td>Dr Cash / Cr Treasury Stock, ± APIC</td><td>No effect (never a gain)</td><td class="good">↑</td></tr>
    <tr><td>Declare cash dividend</td><td>Dr Dividends / Cr Dividends Payable</td><td>No effect</td><td class="bad">↓</td></tr>
    <tr><td>Pay cash dividend</td><td>Dr Dividends Payable / Cr Cash</td><td>No effect</td><td>No effect</td></tr>
    <tr><td>Stock dividend / split</td><td>Dr RE / Cr CS (+APIC) · no entry</td><td>No effect</td><td>No effect</td></tr>
    <tr><td>Close the year</td><td>Revenues/expenses → RE; Dr RE / Cr Dividends</td><td>Net income moves into RE</td><td>No effect</td></tr></table>
  <div class="key">Transactions with owners <b>never</b> touch net income. Net income only reaches equity through <b>closing</b>.
    <button class="x" data-x="adjusting">See how all four chapters' adjusting entries line up</button></div>`
}
]};
