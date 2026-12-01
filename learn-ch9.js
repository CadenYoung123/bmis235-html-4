/* Chapter 9 walkthrough: Long-Lived Tangible and Intangible Assets */
WALK[9] = { title: "Long-lived assets", sections: [

{ id: "c9-overview", obj: "Objective 1", title: "What counts as a long-lived asset",
  html: `
  <div class="key">A long-lived asset is <b>(1)</b> used over one or more years, <b>(2)</b> material in value (not a stapler), and <b>(3)</b> NOT held for resale.</div>
  <div class="cards">
    <div><b>Tangible</b>Property, plant and equipment (PP&amp;E): land, buildings, equipment, vehicles. Has physical substance. Most are <b>depreciated</b> (land is not).</div>
    <div><b>Intangible</b>Copyrights, trademarks, patents, customer lists, goodwill. Lacks physical substance. Most are <b>amortized</b> (goodwill is not).</div>
  </div>
  <div class="viz"><div class="viz-title">Quick check: how would you classify each?</div><div id="cls"></div></div>`,
  init(p) {
    const items = [["Delivery truck the company drives", 0], ["Trucks a car dealer has for sale", 2], ["Patent on a new battery design", 1],
                   ["Box of staples", 2], ["Land the factory sits on", 0], ["Goodwill from buying another company", 1]];
    const names = ["Tangible (PP&E)", "Intangible", "Not a long-lived asset"];
    $("#cls", p).innerHTML = items.map(([t], i) => `<p>${t}<br>${names.map((n, k) => `<button class="choice" data-i="${i}" data-k="${k}">${n}</button>`).join("")}</p>`).join("");
    $$(".choice", p).forEach(b => b.onclick = () => {
      $$(`.choice[data-i="${b.dataset.i}"]`, p).forEach(x => x.classList.remove("right", "wrong"));
      b.classList.add(items[b.dataset.i][1] === Number(b.dataset.k) ? "right" : "wrong");
    });
  }
},

{ id: "c9-cost", obj: "Objective 2", title: "Acquisition cost: what gets capitalized",
  html: `
  <p>The <b>cost principle</b>: an asset's cost = purchase price + <b>all reasonable and necessary expenditures to get it ready for its intended use</b>
     (taxes, shipping/delivery, installation, testing, legal fees, real estate fees, architects' fees, construction). Recording these as part of the asset is called <b>capitalizing</b>.</p>
  <div class="viz"><div class="viz-title">Buying a machine: check the costs you'd capitalize</div><div id="cl"></div><div class="out"></div></div>
  <p>When an asset is capitalized, an asset account (PP&amp;E) goes up, and either another asset (cash) goes down or a liability (like a note payable) goes up
     <button class="x" data-x="notes2">Ch 10: buying an asset with a note</button>.</p>`,
  init(p) {
    const items = [["Purchase price", 40000, 1], ["Sales tax on the purchase", 2400, 1], ["Freight to deliver it", 350, 1],
                   ["Installation", 2400, 1], ["Test runs before first use", 600, 1],
                   ["Insurance for the first year of operation", 900, 0], ["Routine oil changes after it's running", 300, 0]];
    $("#cl", p).innerHTML = items.map(([t, a], i) => `<label style="display:block;margin:4px 0"><input type="checkbox" name="c${i}"> ${t}: ${m(a)}</label>`).join("") +
      `<button class="btn" id="chk">Check my answer</button>`;
    $("#chk", p).onclick = () => {
      let tot = 0, wrong = [];
      items.forEach(([t, a, cap], i) => { const on = $(`[name=c${i}]`, p).checked; if (on) tot += a; if (on !== !!cap) wrong.push(t); });
      const right = items.filter(x => x[2]).reduce((s, x) => s + x[1], 0);
      $(".out", p).innerHTML = (wrong.length ? `<p class="bad">Check again: ${wrong.join("; ")}.</p>` : `<p class="good">All correct.</p>`) +
        `<p>Correct cost of the machine: <b>${m(right)}</b>. Insurance <i>after</i> the machine is in use and routine maintenance are <b>expenses</b> of the period, because they don't get the asset ready for use.</p>
         ${je([["Equipment", right, 0], ["Cash", 0, right]])}`;
    };
  }
},

{ id: "c9-basket", obj: "Objective 2", title: "Land and basket purchases",
  html: `
  <p>The cost of <b>land</b> includes the purchase cost, legal fees, survey fees and title search fees. Land is <b>never depreciated</b>.</p>
  <p>Real estate is often bought in a <b>basket purchase</b>: one price for land, land improvements and a building. The price has to be split among the assets, because the building is depreciated and the land isn't.</p>
  <div class="viz"><div class="viz-title">Split a basket purchase (the slide example: a school pays $10M for land, land improvements and a building)</div>
    <div class="row"><label>Total price <input name="t" type="number" value="10000000"></label>
      <label>Land % <input name="l" type="number" value="30"></label><label>Land improvements % <input name="i" type="number" value="10"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const t = v(p, "t"), l = v(p, "l"), i = v(p, "i"), b = Math.max(0, 100 - l - i);
      $(".out", p).innerHTML = `<div class="stackbar"><div style="width:${l}%;background:#2e7d32">Land ${l}%</div>
        <div style="width:${i}%;background:#b26a00">Improvements ${i}%</div><div style="width:${b}%;background:#1a095c">Building ${b}%</div></div>
        ${je([["Land", t * l / 100, 0], ["Land Improvements", t * i / 100, 0], ["Building", t * b / 100, 0], ["Cash", 0, t]])}
        <p>Only the <b>land improvements</b> and <b>building</b> will be depreciated. Assigning more of the price to land means less depreciation and higher net income.</p>`;
    });
  }
},

{ id: "c9-repairs", obj: "Objective 2", title: "Repairs: expense or capitalize?",
  html: `
  <table class="tbl"><tr><th>Type</th><th>Characteristics</th><th>Treatment</th></tr>
    <tr><td>Ordinary repairs and maintenance</td><td style="text-align:left">Small, recurring; keeps normal operating condition; doesn't increase productivity or extend life</td><td><span class="pill r">Expense</span></td></tr>
    <tr><td>Extraordinary repairs, replacements, additions</td><td style="text-align:left">Large, infrequent (major overhauls); may extend useful life or increase productivity/efficiency</td><td><span class="pill g">Capitalize</span></td></tr></table>
  <div class="viz"><div class="viz-title">Classify (PE E9-4 uses the first two)</div><div id="rp"></div></div>`,
  init(p) {
    const items = [["$1,850 routine maintenance and repairs", 0], ["$24,000 major overhaul that improved efficiency", 1],
                   ["New tires on a delivery van", 0], ["Adding a new wing to a building", 1]];
    $("#rp", p).innerHTML = items.map(([t], i) => `<p>${t}<br><button class="choice" data-i="${i}" data-k="0">Expense</button><button class="choice" data-i="${i}" data-k="1">Capitalize</button></p>`).join("") + `<div class="out"></div>`;
    $$(".choice", p).forEach(b => b.onclick = () => {
      const i = b.dataset.i, ok = items[i][1] === Number(b.dataset.k);
      $$(`.choice[data-i="${i}"]`, p).forEach(x => x.classList.remove("right", "wrong"));
      b.classList.add(ok ? "right" : "wrong");
      if (ok) $(".out", p).innerHTML = niBox(items[i][1]
        ? "Capitalized: Equipment ↑, Cash ↓, with <b>no net income effect now</b>. The cost reaches net income later through higher depreciation."
        : "Expensed: Repairs Expense ↑, Cash ↓, so net income goes down <b>this period</b>.");
    });
  }
},

{ id: "c9-deprconcept", obj: "Objective 2", title: "What depreciation really is",
  html: `
  <p>Depreciation (tangible) and amortization (intangible) are <b>cost allocation</b>, not valuation. They spread an asset's cost over the periods that benefit from using it (matching).</p>
  <div class="cards">
    <div><b>Depreciation Expense</b>Depreciation for the <b>current year</b> → income statement. It's a temporary account.</div>
    <div><b>Accumulated Depreciation</b>Total depreciation <b>to date</b> → balance sheet, as a contra-asset under the asset
      <button class="x" data-x="contra">Ch 8: same idea as the Allowance</button>.</div>
  </div>
  <div class="key"><b>Book value</b> = Cost − Accumulated Depreciation. The year-end adjusting entry is always <b>Dr Depreciation Expense / Cr Accumulated Depreciation</b>.</div>
  <div class="viz"><div class="viz-title">Watch cost move from the balance sheet to expense (cost $62,500, residual $2,500, 3 years)</div>
    <div class="row"><label>Year <input type="range" name="y" min="0" max="3" value="0"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const y = v(p, "y"), d = 20000, ad = d * y, bv = 62500 - ad;
      $(".out", p).innerHTML = `<p><b>End of year ${y}</b></p>
        <div class="stackbar"><div style="width:${bv / 625}%;background:#1a095c">Book value ${m(bv)}</div><div style="width:${ad / 625}%;background:#b26a00">Accumulated depreciation ${m(ad)}</div></div>
        <table class="tbl"><tr><td>Equipment (cost)</td><td>${m(62500)}</td></tr><tr><td>Less: Accumulated depreciation</td><td>(${m(ad)})</td></tr><tr><th>Book value</th><th>${m(bv)}</th></tr></table>
        ${y ? niBox(`Depreciation Expense of <b>${m(d)}</b> lowered net income in year ${y}.`) : "<p>Just bought: no depreciation yet.</p>"}`;
    });
  }
},

{ id: "c9-methods", obj: "Objective 3", title: "The three depreciation methods",
  html: `
  <div class="cards">
    <div><b>Straight-line</b>(Cost − Residual) × 1/Life<br>Same expense every year.</div>
    <div><b>Units-of-production</b>(Cost − Residual) × Actual units ÷ Total estimated units<br>Expense follows usage.</div>
    <div><b>Double-declining-balance</b>(Cost − Accumulated Depreciation) × 2/Life<br>Uses <b>book value</b>; can't go below residual.</div>
  </div>
  <div class="viz"><div class="viz-title">Compare them (starts with the Cedar Fair go-kart ride from the slides)</div>
    <div class="row"><label>Cost <input name="c" type="number" value="62500"></label><label>Residual value <input name="r" type="number" value="2500"></label>
      <label>Life (years, 1–8) <input name="n" type="number" min="1" max="8" value="3"></label>
      <label>Total units/miles <input name="tu" type="number" value="100000"></label>
      <label>Units by year (commas) <input name="u" value="30000,50000,20000" style="width:200px"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const c = v(p, "c"), r = v(p, "r"), n = Math.min(8, Math.max(1, Math.round(v(p, "n")))), tu = v(p, "tu") || 1;
      const units = String($("[name=u]", p).value).split(",").map(Number);
      const sl = [], up = [], db = []; let bv = c;
      for (let y = 0; y < n; y++) {
        sl.push((c - r) / n);
        up.push((c - r) * (units[y] || 0) / tu);
        let d = y === n - 1 ? bv - r : bv * 2 / n; if (bv - d < r) d = bv - r; d = Math.max(0, d); db.push(d); bv -= d;
      }
      const max = Math.max(...sl, ...up, ...db, 1), W = 520, H = 200, gw = W / n;
      const bars = [sl, up, db].map((arr, k) => arr.map((d, y) =>
        `<rect x="${y * gw + 14 + k * (gw - 28) / 3}" y="${H - d / max * 170}" width="${(gw - 34) / 3}" height="${d / max * 170}" fill="${["#1a095c", "#2e7d32", "#e07000"][k]}"><title>${m(d)}</title></rect>`).join("")).join("");
      const labels = sl.map((_, y) => `<text x="${y * gw + gw / 2}" y="${H + 16}" text-anchor="middle" font-size="12">Year ${y + 1}</text>`).join("");
      const row = (name, arr) => `<tr><td>${name}</td>${arr.map(d => `<td>${m(d)}</td>`).join("")}<td><b>${m(arr.reduce((s, x) => s + x, 0))}</b></td></tr>`;
      $(".out", p).innerHTML = `<svg viewBox="0 0 ${W} ${H + 24}" width="100%" style="max-width:560px;background:#fff;border-radius:8px">${bars}${labels}</svg>
        <p><span style="color:#1a095c">■ Straight-line</span> · <span style="color:#2e7d32">■ Units-of-production</span> · <span style="color:#e07000">■ Double-declining-balance</span></p>
        <table class="tbl"><tr><th>Depreciation expense</th>${sl.map((_, y) => `<th>Yr ${y + 1}</th>`).join("")}<th>Total</th></tr>
          ${row("Straight-line", sl)}${row("Units-of-production", up)}${row("Double-declining", db)}</table>
        ${niBox(`Every method's total is the same (${m(c - r)} = cost − residual). They differ only in <b>timing</b>: DDB takes more expense early, so net income is <b>lower early</b> and higher later.`)}`;
    });
  }
},

{ id: "c9-partial", obj: "Objective 3", title: "Partial-year depreciation",
  html: `
  <p>An asset bought part-way through the year is depreciated only for the <b>fraction of the year it was owned</b>. Example: in service July 1, Dec 31 year end = 6/12.
     With straight-line, this spreads the expense into one extra calendar year (two partial years = one whole year).</p>
  <div class="viz"><div class="viz-title">Calculator (PE M9-7: $43,000, residual $3,000, 5 years, bought October 1)</div>
    <div class="row"><label>Cost <input name="c" type="number" value="43000"></label><label>Residual <input name="r" type="number" value="3000"></label>
      <label>Life (years) <input name="n" type="number" value="5"></label>
      <label>Month bought <select name="mo">${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((x, i) => `<option value="${i}" ${i === 9 ? "selected" : ""}>${x} 1</option>`).join("")}</select></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const mos = 12 - Number(v(p, "mo")), full = (v(p, "c") - v(p, "r")) / v(p, "n"), ddb = v(p, "c") * 2 / v(p, "n");
      $(".out", p).innerHTML = `<p>Months owned this year: <b>${mos}</b> → fraction ${mos}/12</p>
        <table class="tbl"><tr><th>Method</th><th>Full year</th><th>This year</th></tr>
          <tr><td>Straight-line</td><td>${m(full)}</td><td><b>${m(full * mos / 12)}</b></td></tr>
          <tr><td>Double-declining-balance</td><td>${m(ddb)}</td><td><b>${m(ddb * mos / 12)}</b></td></tr></table>
        <p>Units-of-production needs no fraction, because the units used already reflect the partial year.</p>`;
    });
  }
},

{ id: "c9-change", obj: "Supplement 9B (PE E9-17)", title: "Changes in depreciation estimates",
  html: `
  <p>If a capitalized improvement or a new estimate changes things, <b>don't go back and fix prior years</b>. Depreciate what's left over the life that's left:</p>
  <div class="key">New depreciation = (Current book value − Residual value) ÷ Remaining life</div>
  <div class="viz"><div class="viz-title">Calculator (PE E9-4 / E9-17: cost $160,000, accumulated depreciation $100,000, $24,000 overhaul, residual $10,000, 15-year life)</div>
    <div class="row"><label>Original cost <input name="c" type="number" value="160000"></label><label>Accumulated depreciation <input name="ad" type="number" value="100000"></label>
      <label>Capitalized improvement <input name="i" type="number" value="24000"></label><label>Residual <input name="r" type="number" value="10000"></label>
      <label>Original life <input name="n" type="number" value="15"></label><label>Years already used <input name="u" type="number" value="10"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const bv = v(p, "c") - v(p, "ad") + v(p, "i"), rem = v(p, "n") - v(p, "u"), d = rem > 0 ? (bv - v(p, "r")) / rem : 0;
      $(".out", p).innerHTML = `<p>Book value now = ${m(v(p, "c"))} − ${m(v(p, "ad"))} + ${m(v(p, "i"))} = <b>${m(bv)}</b>; remaining life = <b>${rem} years</b></p>
        <p>New annual depreciation = (${m(bv)} − ${m(v(p, "r"))}) ÷ ${rem} = <span class="big">${m(d)}</span></p>
        ${je([["Depreciation Expense", d, 0], ["Accumulated Depreciation", 0, d]], "Year-end adjusting entry")}`;
    });
  }
},

{ id: "c9-impair", obj: "Objective 4", title: "Asset impairment",
  html: `
  <p><b>Impairment</b> is when the estimated future cash flows from an asset fall below its book value, because of casualty, obsolescence or lack of demand.
     A loss is recognized for a permanent impairment. It's recorded in <b>two steps</b>: (1) eliminate the asset's Accumulated Depreciation, then (2) write the asset down to its fair value.</p>
  <div class="viz"><div class="viz-title">Calculator (slide example: Cedar Fair's Shoot-the-Rapids ride, in millions)</div>
    <div class="row"><label>Cost <input name="c" type="number" step="0.1" value="10.6"></label><label>Accumulated depreciation <input name="ad" type="number" step="0.1" value="2.0"></label>
      <label>Fair value / future cash flows <input name="fv" type="number" step="0.1" value="0"></label></div>
    <div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const c = v(p, "c"), ad = v(p, "ad"), fv = v(p, "fv"), bv = c - ad, loss = bv - fv;
      const f = x => (Math.round(x * 100) / 100).toLocaleString();
      $(".out", p).innerHTML = loss > 0 ? `<p>Book value ${f(bv)} &gt; fair value ${f(fv)} → <span class="pill r">Impaired</span></p>
        <table class="je"><tr><th>Step 1: eliminate Accumulated Depreciation</th><th class="n">Dr</th><th class="n">Cr</th></tr>
          <tr><td>Accumulated Depreciation</td><td class="n">${f(ad)}</td><td></td></tr><tr><td class="cr">Equipment</td><td></td><td class="n">${f(ad)}</td></tr></table>
        <table class="je"><tr><th>Step 2: write down to fair value</th><th class="n">Dr</th><th class="n">Cr</th></tr>
          <tr><td>Loss on Impairment</td><td class="n">${f(loss)}</td><td></td></tr><tr><td class="cr">Equipment</td><td></td><td class="n">${f(loss)}</td></tr></table>
        ${niBox(`Net income ↓ <b>${f(loss)}</b> (the impairment loss).`)}`
        : `<p><span class="pill g">Not impaired</span> Fair value isn't below book value, so no entry is needed.</p>`;
    });
  }
},

{ id: "c9-disposal", obj: "Objective 5", title: "Disposing of an asset: gains and losses",
  html: `
  <p>Two steps: <b>(1)</b> update depreciation to the date of disposal, then <b>(2)</b> record the disposal by removing the asset's cost <i>and</i> its accumulated depreciation,
     recording the cash, and plugging the difference as a gain or loss.</p>
  <div class="key">Cash received &gt; book value → <b>Gain</b>. Cash received &lt; book value → <b>Loss</b>.</div>
  <div class="viz"><div class="viz-title">Calculator (PE E9-9: FedEx truck cost $28,000, sold for $16,000)</div>
    <div class="row"><label>Cost <input name="c" type="number" value="28000"></label>
      <label>Accumulated depreciation <input type="range" name="ad" min="0" max="28000" step="500" value="12000"></label>
      <label>Cash received <input name="cash" type="number" value="16000"></label></div><div class="out"></div></div>`,
  init(p) {
    live(p, () => {
      const c = v(p, "c"), ad = Math.min(v(p, "ad"), c), cash = v(p, "cash"), bv = c - ad, g = cash - bv;
      const lines = [["Cash", cash, 0], ["Accumulated Depreciation", ad, 0]];
      if (g < 0) lines.push(["Loss on Disposal", -g, 0]);
      lines.push(["Equipment", 0, c]); if (g > 0) lines.push(["Gain on Disposal", 0, g]);
      $(".out", p).innerHTML = `<p>Accumulated depreciation: <b>${m(ad)}</b> · Book value: <b>${m(bv)}</b> ·
          ${g > 0 ? `<span class="pill g">Gain ${m(g)}</span>` : g < 0 ? `<span class="pill r">Loss ${m(-g)}</span>` : `<span class="pill b">No gain or loss</span>`}</p>
        ${je(lines)}
        ${niBox(g ? `Net income ${g > 0 ? "↑" : "↓"} <b>${m(Math.abs(g))}</b>.` : "No effect.")} <p>Drag the slider: more depreciation recorded means a lower book value, so a bigger gain (or a smaller loss).</p>`;
    });
  }
},

{ id: "c9-intang", obj: "Objective 6", title: "Intangible assets and goodwill",
  html: `
  <p>Intangible assets have no physical substance, often give exclusive rights, are usually acquired for operational use, and their useful lives are often hard to determine.
     Record them at cost (purchase price, legal fees, filing fees). Amortize limited-life intangibles <b>straight-line over the SHORTER of their economic life or legal life</b>.</p>
  <div class="cards">
    <div><b>Trademark</b>Symbol, design or logo associated with a business.</div>
    <div><b>Copyright</b>Exclusive federal right to protect artistic or intellectual property.</div>
    <div><b>Patent</b>Exclusive federal right to sell or manufacture an invention.</div>
    <div><b>Licensing rights</b>Limited permission to use a product/service under specific terms.</div>
    <div><b>Technology assets</b>Software and web development work.</div>
    <div><b>Franchise</b>Legally protected rights, bought by a franchisee from a franchisor, to sell products/services.</div>
  </div>
  <div class="viz"><div class="viz-title">Amortization: shorter of economic or legal life</div>
    <div class="row"><label>Cost <input name="c" type="number" value="60000"></label><label>Legal life (yrs) <input name="l" type="number" value="20"></label>
      <label>Economic life (yrs) <input name="e" type="number" value="5"></label></div><div class="o1"></div></div>
  <div class="viz"><div class="viz-title">Goodwill = Purchase price − Fair value of net assets acquired</div>
    <p>Goodwill happens when one company buys another (like Berkshire Hathaway's portfolio companies). Only <b>purchased</b> goodwill is recorded. It is <b>not amortized</b>; it is tested for impairment and may be written down.</p>
    <div class="row"><label>Purchase price <input name="pp" type="number" value="900000"></label><label>Fair value of assets acquired <input name="fa" type="number" value="1000000"></label>
      <label>Fair value of liabilities assumed <input name="fl" type="number" value="300000"></label></div><div class="o2"></div></div>`,
  init(p) {
    live(p, () => {
      const life = Math.min(v(p, "l"), v(p, "e")) || 1;
      $(".o1", p).innerHTML = `<p>Use <b>${life} years</b> → amortization = ${m(v(p, "c"))} ÷ ${life} = <b>${m(v(p, "c") / life)}</b> per year (net income ↓ each year).</p>`;
      const na = v(p, "fa") - v(p, "fl"), gw = v(p, "pp") - na;
      $(".o2", p).innerHTML = `<p>Net assets at fair value = ${m(na)} · Goodwill = ${m(v(p, "pp"))} − ${m(na)} = <span class="big">${m(Math.max(gw, 0))}</span></p>
        <p>The buyer paid extra for things that aren't on any balance sheet: reputation, customers, talented employees.</p>`;
    });
  }
},

{ id: "c9-turnover", obj: "Objective 7", title: "Fixed asset turnover ratio",
  html: `
  <div class="key">Fixed Asset Turnover = Net Revenue ÷ Average Net Fixed Assets<br>It measures the <b>sales dollars generated by each dollar invested in fixed assets</b>. Higher = more efficient.</div>
  <div class="viz"><div class="viz-title">Calculator (PE E9-14: Apple 2016, in millions)</div>
    <div class="row"><label>Net revenue <input name="s" type="number" value="215640"></label><label>Beginning net PP&amp;E <input name="b" type="number" value="22471"></label>
      <label>Ending net PP&amp;E <input name="e" type="number" value="27010"></label></div><div class="out"></div></div>
  <p>Same structure as the receivables turnover ratio <button class="x" data-x="turnover">Ch 8: receivables turnover</button>.</p>`,
  init(p) {
    live(p, () => {
      const avg = (v(p, "b") + v(p, "e")) / 2;
      $(".out", p).innerHTML = `<p>Average = ${m(avg)} → turnover = <span class="big">${(avg ? v(p, "s") / avg : 0).toFixed(1)}</span>. Each $1 of fixed assets generated about $${(avg ? v(p, "s") / avg : 0).toFixed(2)} of revenue.</p>`;
    });
  }
},

{ id: "c9-analysis", obj: "Objective 8", title: "Comparing companies and net income",
  html: `
  <p>When comparing companies, check their depreciation methods. <b>Accelerated depreciation</b> (DDB) in the early years gives:</p>
  <div class="cards"><div><strong>Higher</strong> depreciation expense</div><div><strong>Lower</strong> net income</div><div><strong>Lower</strong> book value</div>
    <div>Selling the asset with that low book value might show a <strong>gain</strong>. The same asset under straight-line might show a <strong>loss</strong>.</div></div>
  <table class="tbl"><tr><th>Ch 9 event</th><th>Entry</th><th>Net income</th></tr>
    <tr><td>Buy / capitalize an asset</td><td>Dr Equipment / Cr Cash (or Note Payable)</td><td>No effect</td></tr>
    <tr><td>Ordinary repair</td><td>Dr Repairs Expense / Cr Cash</td><td class="bad">↓</td></tr>
    <tr><td>Year-end depreciation (adjusting)</td><td>Dr Depreciation Expense / Cr Accumulated Depreciation</td><td class="bad">↓</td></tr>
    <tr><td>Amortize an intangible (adjusting)</td><td>Dr Amortization Expense / Cr Patent (etc.)</td><td class="bad">↓</td></tr>
    <tr><td>Impairment</td><td>Dr Loss on Impairment / Cr Equipment</td><td class="bad">↓</td></tr>
    <tr><td>Disposal</td><td>Dr Cash, Dr Accum. Dep. / Cr Equipment, ± Gain/Loss</td><td>↑ gain or ↓ loss</td></tr></table>
  <div class="key">Depreciation and amortization are <b>adjusting entries</b>, just like the bad debt estimate and accrued interest in Ch 8.
    <button class="x" data-x="adjusting">See how all four chapters' adjusting entries line up</button></div>`
}
]};
