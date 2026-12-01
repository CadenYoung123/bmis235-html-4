/* =====================================================================
   practice-problems.js
   ---------------------------------------------------------------------
   Every problem below comes from my instructor's Practice Exercises
   (Ch 8, 9, 10 and 11 PE), using the same numbers, so every answer can
   be checked against the PE Solutions files.

   Each problem is broken into steps. Steps build on each other: the
   answer to one step is used in the next one.

   Step types:
     type "num" : type a number.  a = correct answer,  tol = how close counts
     type "mc"  : pick one choice. a = index of the correct choice (0 = first)
   help = what the "Walk me through it" tab shows
   why  = the explanation shown after a correct answer
   ni   = true when the step is about the effect on NET INCOME
   ===================================================================== */

const PROBLEMS = [

/* ============================ CHAPTER 8 ============================ */
{
  id: "E8-1", ch: 8,
  title: "Bad debt adjustment, then a write-off",
  setup: "Blackhorse Productions uses the aging of receivables method. Aging says the Allowance for Doubtful Accounts should be $19,750. Before adjusting, the Allowance has a $10,000 credit balance. Later, a $1,000 account is written off.",
  steps: [
    { type: "num", q: "How much Bad Debt Expense should the adjusting entry record?", a: 9750,
      help: "With the aging method, $19,750 is the ENDING balance the Allowance should have, not the expense. The Allowance already has $10,000 (credit), so you only add the difference: target − credit balance already there.",
      why: "$19,750 target − $10,000 already in the Allowance = $9,750." },
    { type: "mc", q: "Which entry records that adjustment?",
      opts: ["Dr Bad Debt Expense 9,750 / Cr Allowance for Doubtful Accounts 9,750",
             "Dr Allowance for Doubtful Accounts 9,750 / Cr Accounts Receivable 9,750",
             "Dr Bad Debt Expense 9,750 / Cr Accounts Receivable 9,750",
             "Dr Bad Debt Expense 19,750 / Cr Allowance for Doubtful Accounts 19,750"], a: 0,
      help: "This is an adjusting entry: an expense goes up (debit) and the contra-asset Allowance goes up (credit). We don't know WHICH customers won't pay yet, so we don't touch Accounts Receivable.",
      why: "Expense up (debit), Allowance up (credit). Accounts Receivable is not touched until a specific account is written off." },
    { type: "num", ni: true, q: "By how much does this adjustment DECREASE net income? (enter a positive number)", a: 9750,
      help: "Bad Debt Expense is an expense (a temporary account). Every dollar of expense lowers net income by a dollar.",
      why: "Bad Debt Expense of $9,750 lowers net income by $9,750." },
    { type: "mc", q: "Next, the $1,000 account is written off. Which entry?",
      opts: ["Dr Bad Debt Expense 1,000 / Cr Accounts Receivable 1,000",
             "Dr Allowance for Doubtful Accounts 1,000 / Cr Accounts Receivable 1,000",
             "Dr Accounts Receivable 1,000 / Cr Allowance for Doubtful Accounts 1,000",
             "Dr Allowance for Doubtful Accounts 1,000 / Cr Bad Debt Expense 1,000"], a: 1,
      help: "Under the allowance method the expense was ALREADY recorded in the adjustment. A write-off just uses up part of the Allowance (debit it) and removes the customer's balance (credit A/R).",
      why: "A write-off reduces both the Allowance and Accounts Receivable. No expense is recorded." },
    { type: "num", ni: true, q: "How much does the write-off change net income?", a: 0,
      help: "Does the write-off entry touch any revenue or expense account?",
      why: "$0. The write-off touches only balance sheet accounts, so net income doesn't change. (Net A/R doesn't change either: both A/R and the Allowance drop by $1,000.)" }
  ]
},
{
  id: "E8-4", ch: 8,
  title: "Write-off and recovery",
  setup: "Elite Electronics has a $2,000 credit balance in its Allowance for Doubtful Accounts. On August 31, a $300 customer balance from a prior year is written off. On December 15, that same customer pays the $300 in full.",
  steps: [
    { type: "mc", q: "August 31 write-off entry?",
      opts: ["Dr Allowance for Doubtful Accounts 300 / Cr Accounts Receivable 300",
             "Dr Bad Debt Expense 300 / Cr Accounts Receivable 300",
             "Dr Accounts Receivable 300 / Cr Allowance for Doubtful Accounts 300"], a: 0,
      help: "A write-off uses up part of the Allowance and removes the customer's balance.",
      why: "Debit the Allowance, credit Accounts Receivable." },
    { type: "num", q: "What is the Allowance balance right after the write-off? (credit balance)", a: 1700,
      help: "Start with the $2,000 credit and take off the debit you just made.",
      why: "$2,000 − $300 = $1,700 credit." },
    { type: "mc", q: "December 15: the customer pays. What is the FIRST entry?",
      opts: ["Dr Cash 300 / Cr Bad Debt Expense 300",
             "Dr Accounts Receivable 300 / Cr Allowance for Doubtful Accounts 300",
             "Dr Cash 300 / Cr Accounts Receivable 300"], a: 1,
      help: "A recovery takes two entries. First, reverse the write-off so the customer's account is back on the books. Then record the cash collection.",
      why: "Reverse the write-off first: put the receivable back and restore the Allowance." },
    { type: "mc", q: "And the SECOND entry?",
      opts: ["Dr Cash 300 / Cr Accounts Receivable 300",
             "Dr Cash 300 / Cr Allowance for Doubtful Accounts 300",
             "Dr Cash 300 / Cr Revenue 300"], a: 0,
      help: "Now it's an ordinary collection from a customer.",
      why: "Collecting the receivable: cash up, A/R down." },
    { type: "num", q: "Allowance balance after the recovery?", a: 2000,
      help: "The recovery's first entry credited the Allowance by $300. Add that back to the balance from step 2.",
      why: "$1,700 + $300 = $2,000 credit, back where it started." }
  ]
},
{
  id: "E8-6", ch: 8,
  title: "Aging with two categories (and a debit balance)",
  setup: "Young and Old Corporation: accounts under 60 days old are 'young' with a 5% uncollectible rate; over 60 days are 'old' with a 40% rate. YOC has $100,000 of young accounts and $400,000 of old accounts.",
  steps: [
    { type: "num", q: "Estimated uncollectible on the YOUNG accounts?", a: 5000,
      help: "Balance × rate: $100,000 × 5%.",
      why: "$100,000 × 0.05 = $5,000." },
    { type: "num", q: "Estimated uncollectible on the OLD accounts?", a: 160000,
      help: "$400,000 × 40%.",
      why: "$400,000 × 0.40 = $160,000." },
    { type: "num", q: "What should the Allowance for Doubtful Accounts report (the target ending balance)?", a: 165000,
      help: "Add the two estimates from the steps above.",
      why: "$5,000 + $160,000 = $165,000." },
    { type: "num", q: "If the Allowance has an unadjusted CREDIT balance of $40,000, how much should be credited?", a: 125000,
      help: "A credit balance is already part of the way there. Target − existing credit.",
      why: "$165,000 − $40,000 = $125,000." },
    { type: "num", q: "If instead the Allowance has an unadjusted DEBIT balance of $5,000, how much should be credited?", a: 170000,
      help: "A debit balance means the Allowance is below zero. You need to climb back to zero AND up to the target: target + debit balance.",
      why: "$165,000 + $5,000 = $170,000." },
    { type: "mc", q: "How can the Allowance have a debit balance before adjusting?",
      opts: ["Write-offs during the year were more than the amount estimated (credited) last year",
             "The company collected more cash than expected",
             "Bad Debt Expense was recorded twice"], a: 0,
      help: "Write-offs DEBIT the Allowance. What happens if more accounts are written off than were set aside?",
      why: "When write-offs exceed last period's estimate, the debits outrun the credits, leaving a debit balance until the adjustment." }
  ]
},
{
  id: "E8-7", ch: 8,
  title: "Aging schedule with three age groups",
  setup: "Brown Cow Dairy ages its receivables: 1–30 days $12,000 (5% loss rate); 31–90 days $5,000 (10%); over 90 days $3,000 (20%). At December 31, before adjusting, the Allowance has an $800 credit balance.",
  steps: [
    { type: "num", q: "Estimated uncollectible for 1–30 days?", a: 600, help: "$12,000 × 5%.", why: "$12,000 × 0.05 = $600." },
    { type: "num", q: "Estimated uncollectible for 31–90 days?", a: 500, help: "$5,000 × 10%.", why: "$5,000 × 0.10 = $500." },
    { type: "num", q: "Estimated uncollectible for over 90 days?", a: 600, help: "$3,000 × 20%.", why: "$3,000 × 0.20 = $600." },
    { type: "num", q: "Required year-end balance in the Allowance?", a: 1700, help: "Add the three groups.", why: "$600 + $500 + $600 = $1,700." },
    { type: "num", ni: true, q: "Bad Debt Expense on December 31 (with the $800 CREDIT balance)?", a: 900,
      help: "Target − existing credit balance.",
      why: "$1,700 − $800 = $900. That $900 expense lowers net income by $900." },
    { type: "num", ni: true, q: "If the Allowance had a $600 DEBIT balance instead, what would Bad Debt Expense be?", a: 2300,
      help: "Debit balance: target + debit balance.",
      why: "$1,700 + $600 = $2,300. Same target balance, but a bigger expense, so net income is $1,400 lower than in the step above." }
  ]
},
{
  id: "E8-10", ch: 8,
  title: "Note receivable with an accrued interest adjustment",
  setup: "Smart Solutions Inc. loans $70,000 to an employee on July 1, 2017, receiving a one-year, 10% note. Interest is accrued on Dec. 31, 2017. On July 1, 2018 it receives the interest (none recorded since Dec. 31) and the principal.",
  steps: [
    { type: "mc", q: "July 1, 2017 entry?",
      opts: ["Dr Note Receivable 70,000 / Cr Cash 70,000",
             "Dr Cash 70,000 / Cr Note Receivable 70,000",
             "Dr Note Receivable 70,000 / Cr Interest Revenue 70,000"], a: 0,
      help: "The company GAVE cash and got a note (a promise to be paid) in return.",
      why: "Note Receivable up, Cash down." },
    { type: "num", q: "Interest to accrue on December 31, 2017?", a: 3500,
      help: "Interest = Principal × Rate × Time. Time is the part of a year that has passed: July 1 to Dec 31 = 6 months = 6/12.",
      why: "$70,000 × 10% × 6/12 = $3,500." },
    { type: "mc", q: "December 31, 2017 adjusting entry?",
      opts: ["Dr Interest Receivable 3,500 / Cr Interest Revenue 3,500",
             "Dr Cash 3,500 / Cr Interest Revenue 3,500",
             "Dr Interest Revenue 3,500 / Cr Interest Receivable 3,500"], a: 0,
      help: "Revenue was EARNED in 2017 but no cash came in yet. Earned-but-not-received = accrued revenue: a receivable and a revenue.",
      why: "Accrued revenue: Interest Receivable up, Interest Revenue up." },
    { type: "num", ni: true, q: "How much does this adjustment INCREASE 2017 net income?", a: 3500,
      help: "Interest Revenue is a revenue (temporary) account.",
      why: "+$3,500. Skip this adjustment and 2017 net income is understated by $3,500." },
    { type: "num", q: "On July 1, 2018, how much cash is received for interest?", a: 7000,
      help: "A full year of interest: $70,000 × 10% × 12/12.",
      why: "$70,000 × 10% = $7,000." },
    { type: "num", q: "Of that $7,000, how much is 2018 Interest Revenue?", a: 3500,
      help: "Half of the interest was already recorded as revenue in 2017 (and is sitting in Interest Receivable). Only Jan 1 to July 1 is new revenue.",
      why: "Dr Cash 7,000 / Cr Interest Receivable 3,500 / Cr Interest Revenue 3,500. Only 6 months is 2018 revenue." },
    { type: "mc", q: "Entry for the principal on July 1, 2018?",
      opts: ["Dr Cash 70,000 / Cr Note Receivable 70,000",
             "Dr Cash 70,000 / Cr Interest Revenue 70,000",
             "Dr Note Receivable 70,000 / Cr Cash 70,000"], a: 0,
      help: "The employee pays back the loan, so the note goes away.",
      why: "Cash up, Note Receivable down." }
  ]
},
{
  id: "E8-13", ch: 8,
  title: "Infer write-offs and the receivables turnover (Microsoft)",
  setup: "Microsoft (in millions): Accounts Receivable, net of allowance of $430 (2016) and $330 (2015): $18,300 (2016) and $17,900 (2015). Net revenues: $85,320 (2016). Bad Debt Expense for 2016 was $150, with no recoveries. 2015 turnover was 5.0.",
  steps: [
    { type: "num", q: "Allowance at the start of 2016 (= end of 2015)?", a: 330,
      help: "Read it from the 2015 column of the A/R line.",
      why: "$330." },
    { type: "num", q: "What amount was written off during 2016?", a: 50,
      help: "Think of the Allowance T-account: Beginning + Bad Debt Expense − Write-offs = Ending. So 330 + 150 − W = 430.",
      why: "330 + 150 − W = 430, so W = $50 million." },
    { type: "num", q: "Average net Accounts Receivable for 2016?", a: 18100,
      help: "(Beginning net A/R + Ending net A/R) ÷ 2.",
      why: "($17,900 + $18,300) ÷ 2 = $18,100." },
    { type: "num", q: "Receivables turnover ratio for 2016 (one decimal)?", a: 4.7, tol: 0.05,
      help: "Net Sales Revenue ÷ Average Net Receivables.",
      why: "$85,320 ÷ $18,100 = 4.7." },
    { type: "mc", q: "Compared with 2015's 5.0, did collectibility improve or deteriorate?",
      opts: ["Deteriorated: lower turnover means receivables are collected more slowly",
             "Improved: a lower ratio is better"], a: 0,
      help: "Turnover = how many times per year receivables are collected. More times = faster.",
      why: "4.7 < 5.0, so Microsoft collected more slowly. Collectibility deteriorated." }
  ]
},

/* ============================ CHAPTER 9 ============================ */
{
  id: "E9-2", ch: 9,
  title: "Basket purchase and straight-line depreciation",
  setup: "Bridge City Consulting buys a building and its land for $182,000 cash. The land is 70% of the purchase price. It also pays $22,000 cash for building renovations before the building is ready to use. Building: 12-year life, $4,600 residual value.",
  steps: [
    { type: "num", q: "Cost assigned to the land?", a: 127400,
      help: "In a basket purchase, split the total price by the estimate: $182,000 × 70%.",
      why: "$182,000 × 0.70 = $127,400." },
    { type: "num", q: "Building cost from the purchase price alone?", a: 54600,
      help: "Whatever isn't land is building: $182,000 − land.",
      why: "$182,000 − $127,400 = $54,600." },
    { type: "mc", q: "How should the $22,000 of renovations be recorded?",
      opts: ["Added to the cost of the building (capitalized)",
             "Repairs expense this year",
             "Added to the cost of the land"], a: 0,
      help: "Costs needed to get an asset READY FOR USE are part of the asset's cost.",
      why: "The renovations were needed before the building could be used, so they're capitalized into the Building account." },
    { type: "num", q: "Total cost of the building?", a: 76600,
      help: "Purchase-price share + renovations.",
      why: "$54,600 + $22,000 = $76,600. Entry: Dr Land 127,400, Dr Building 76,600 / Cr Cash 204,000." },
    { type: "num", ni: true, q: "Straight-line depreciation for one year?", a: 6000,
      help: "(Cost − Residual value) ÷ Useful life. Land is never depreciated.",
      why: "($76,600 − $4,600) ÷ 12 = $6,000 a year, which lowers net income by $6,000 each year." },
    { type: "num", q: "Book value of the BUILDING at the end of year 2?", a: 64600,
      help: "Book value = Cost − Accumulated depreciation (2 years of it).",
      why: "$76,600 − (2 × $6,000) = $64,600. The land's book value stays $127,400." }
  ]
},
{
  id: "E9-3", ch: 9,
  title: "Acquisition cost and straight-line depreciation",
  setup: "O'Connor Company buys a machine for $40,000 (Jan 1). Jan 2: pays $10,000 and signs a note payable for the rest. Jan 3: pays $350 freight. Jan 5: pays $2,400 for installation. Straight-line, 10-year life, $4,750 residual.",
  steps: [
    { type: "mc", q: "Jan 2 effect on the accounting equation?",
      opts: ["Assets +40,000 (Machine) and −10,000 (Cash); Liabilities +30,000 (Note Payable)",
             "Assets +10,000; Liabilities +30,000",
             "Assets −10,000; Stockholders' Equity −10,000"], a: 0,
      help: "The machine comes in at its full price. Part was paid in cash, and the rest is owed on a note.",
      why: "Machine +40,000, Cash −10,000, Note Payable +30,000. It balances: +30,000 = +30,000." },
    { type: "num", q: "Acquisition cost of the machine?", a: 42750,
      help: "Include every cost needed to get the machine to its location and ready to use: price + freight + installation.",
      why: "$40,000 + $350 + $2,400 = $42,750." },
    { type: "num", ni: true, q: "Depreciation expense for the first year?", a: 3800,
      help: "(Cost − Residual) ÷ Life, using the cost you just found.",
      why: "($42,750 − $4,750) ÷ 10 = $3,800." },
    { type: "num", q: "Book value at the end of the second year?", a: 35150,
      help: "Cost − 2 years of depreciation.",
      why: "$42,750 − $7,600 = $35,150." }
  ]
},
{
  id: "E9-6", ch: 9,
  title: "Three depreciation methods side by side",
  setup: "Solar Innovations buys a machine for $22,000. Life: 5 years, residual $2,000, or 10,000 units total. Units produced: yr1 2,000; yr2 3,000; yr3 2,000; yr4 2,000; yr5 1,000. Round to the nearest dollar.",
  steps: [
    { type: "num", q: "STRAIGHT-LINE: depreciation expense each year?", a: 4000,
      help: "(Cost − Residual) ÷ Years.", why: "($22,000 − $2,000) ÷ 5 = $4,000." },
    { type: "num", q: "UNITS-OF-PRODUCTION: depreciation per unit?", a: 2, tol: 0.001,
      help: "(Cost − Residual) ÷ Total expected units.", why: "$20,000 ÷ 10,000 = $2.00 per unit." },
    { type: "num", q: "Units-of-production depreciation in YEAR 2?", a: 6000,
      help: "Rate per unit × units produced that year.", why: "$2 × 3,000 = $6,000." },
    { type: "num", q: "DOUBLE-DECLINING-BALANCE: what is the rate (as a %)?", a: 40, tol: 0.01,
      help: "2 × (1 ÷ Life) = 2 × 1/5.", why: "2 × 20% = 40%." },
    { type: "num", q: "DDB depreciation in YEAR 1?", a: 8800,
      help: "DDB uses BOOK VALUE, not cost minus residual: $22,000 × 40%.", why: "$22,000 × 0.40 = $8,800." },
    { type: "num", q: "DDB depreciation in YEAR 2?", a: 5280,
      help: "New book value = $22,000 − $8,800. Multiply that by 40%.", why: "$13,200 × 0.40 = $5,280." },
    { type: "num", q: "DDB depreciation in YEAR 5? (Hint: you can't go below residual value.)", a: 851,
      help: "Year 3: $7,920 × 40% = $3,168 (BV $4,752). Year 4: $4,752 × 40% = $1,901 (BV $2,851). In year 5, take only enough to bring book value down to the $2,000 residual.",
      why: "$2,851 − $2,000 = $851. Book value ends exactly at residual." },
    { type: "mc", ni: true, q: "Which method gives the HIGHEST net income in year 2?",
      opts: ["Straight-line ($4,000 expense)", "Units-of-production ($6,000 expense)", "Double-declining-balance ($5,280 expense)"], a: 0,
      help: "Lowest expense = highest net income. Compare the year-2 expense under each method.",
      why: "Straight-line has the smallest year-2 expense. That does NOT mean the machine was used more efficiently. The method is just an allocation choice." }
  ]
},
{
  id: "M9-7", ch: 9,
  title: "Partial-year depreciation",
  setup: "Equipment bought October 1 for $43,000. Residual $3,000. Life: 5 years or 20,000 hours. It was used 1,000 hours from October 1 to December 31.",
  steps: [
    { type: "num", ni: true, q: "STRAIGHT-LINE depreciation for the year ended Dec 31?", a: 2000,
      help: "A full year would be ($43,000 − $3,000) ÷ 5. It was owned Oct–Dec, so take 3/12 of that.",
      why: "$8,000 × 3/12 = $2,000." },
    { type: "num", ni: true, q: "DOUBLE-DECLINING-BALANCE for the year?", a: 4300,
      help: "Rate = 2 × 1/5 = 40%. Full year = $43,000 × 40%. Then take 3/12.",
      why: "$43,000 × 40% × 3/12 = $4,300." },
    { type: "num", ni: true, q: "UNITS-OF-PRODUCTION for the year?", a: 2000,
      help: "Rate per hour = ($43,000 − $3,000) ÷ 20,000 hours. Multiply by hours used. (No 3/12 needed, since hours already reflect the partial year.)",
      why: "$2 per hour × 1,000 hours = $2,000." }
  ]
},
{
  id: "E9-9", ch: 9,
  title: "Gain or loss on disposal (FedEx truck)",
  setup: "FedEx sells a delivery truck for $16,000. The truck originally cost $28,000. Work through three cases for Accumulated Depreciation: (a) $12,000, (b) $10,000, (c) $15,000.",
  steps: [
    { type: "num", q: "(a) Book value with $12,000 accumulated depreciation?", a: 16000,
      help: "Cost − Accumulated depreciation.", why: "$28,000 − $12,000 = $16,000." },
    { type: "mc", q: "(a) Sold for $16,000. Gain or loss?",
      opts: ["No gain or loss", "Gain of $16,000", "Loss of $12,000"], a: 0,
      help: "Compare cash received with book value.", why: "Cash $16,000 = book value $16,000, so neither a gain nor a loss." },
    { type: "num", ni: true, q: "(b) With $10,000 accumulated depreciation, what is the LOSS? (positive number)", a: 2000,
      help: "Book value = $28,000 − $10,000. Then compare it with the $16,000 cash.",
      why: "Book value $18,000 − cash $16,000 = $2,000 loss, which lowers net income." },
    { type: "num", ni: true, q: "(c) With $15,000 accumulated depreciation, what is the GAIN?", a: 3000,
      help: "Book value = $28,000 − $15,000.",
      why: "Cash $16,000 − book value $13,000 = $3,000 gain." },
    { type: "mc", q: "(c) Journal entry?",
      opts: ["Dr Cash 16,000, Dr Accumulated Depreciation 15,000 / Cr Equipment 28,000, Cr Gain on Disposal 3,000",
             "Dr Cash 16,000 / Cr Equipment 13,000, Cr Gain on Disposal 3,000",
             "Dr Cash 16,000, Dr Loss on Disposal 3,000 / Cr Equipment 19,000"], a: 0,
      help: "Remove BOTH the asset's cost (credit Equipment for full cost) and its accumulated depreciation (debit it), record the cash, and plug the gain.",
      why: "Debits 31,000 = Credits 31,000. Both the asset and its contra account leave the books." },
    { type: "mc", q: "What's the pattern across (a), (b), (c)?",
      opts: ["More depreciation recorded → lower book value → bigger gain (or smaller loss)",
             "Depreciation has no effect on the gain or loss"], a: 0,
      help: "Look at how book value changed in each case.",
      why: "Gains and losses on disposal partly correct for depreciation that was too high or too low over the asset's life." }
  ]
},
{
  id: "M9-8", ch: 9,
  title: "Asset impairment",
  setup: "Media Mania stops using its printing equipment. Cost $750,000; accumulated depreciation $550,000. Fair value (based on estimated future cash flows from selling it) is $50,000.",
  steps: [
    { type: "num", q: "Book value of the equipment?", a: 200000,
      help: "Cost − Accumulated depreciation.", why: "$750,000 − $550,000 = $200,000." },
    { type: "mc", q: "Is it impaired?",
      opts: ["Yes: expected future cash flows ($50,000) are less than book value ($200,000)", "No: the asset is still on the books"], a: 0,
      help: "An asset is impaired when the cash it will bring in is less than its book value.",
      why: "$50,000 < $200,000, so it's impaired." },
    { type: "num", ni: true, q: "Impairment loss?", a: 150000,
      help: "Write the asset down to fair value: Book value − Fair value.",
      why: "$200,000 − $50,000 = $150,000. Entry: Dr Loss on Impairment 150,000 / Cr Equipment 150,000. Check your slides to see whether your class credits Equipment or Accumulated Depreciation." }
  ]
},
{
  id: "E9-14", ch: 9,
  title: "Fixed asset turnover (Apple)",
  setup: "Apple (millions). Net revenue: 2014 $182,795; 2015 $233,715; 2016 $215,640. Net property, plant & equipment: 2013 $16,600; 2014 $20,624; 2015 $22,471; 2016 $27,010.",
  steps: [
    { type: "num", q: "Average net PP&E for 2014?", a: 18612,
      help: "(Beginning, the 2013 value, + Ending, the 2014 value) ÷ 2.", why: "($16,600 + $20,624) ÷ 2 = $18,612." },
    { type: "num", q: "2014 fixed asset turnover (one decimal)?", a: 9.8, tol: 0.05,
      help: "Net revenue ÷ Average net PP&E.", why: "$182,795 ÷ $18,612 = 9.8." },
    { type: "num", q: "2015 fixed asset turnover?", a: 10.8, tol: 0.05,
      help: "Average PP&E = ($20,624 + $22,471) ÷ 2 = $21,547.5.", why: "$233,715 ÷ $21,547.5 = 10.8." },
    { type: "num", q: "2016 fixed asset turnover?", a: 8.7, tol: 0.05,
      help: "Average PP&E = ($22,471 + $27,010) ÷ 2 = $24,740.5.", why: "$215,640 ÷ $24,740.5 = 8.7." },
    { type: "mc", q: "Microsoft's 2016 ratio was 5.2. Was Apple's better or worse?",
      opts: ["Better: Apple generated more revenue per dollar of fixed assets", "Worse"], a: 0,
      help: "Higher turnover = more sales from each dollar invested in PP&E.", why: "8.7 > 5.2." }
  ]
},
{
  id: "E9-4", ch: 9,
  title: "Depreciation vs. repairs vs. improvements",
  setup: "Wiater Company, Jan 1, 2018: Equipment $160,000; Accumulated Depreciation $100,000. Straight-line, 15-year life, $10,000 residual. In early January 2018 it pays $1,850 for routine maintenance and $24,000 for a major overhaul that improved efficiency.",
  steps: [
    { type: "num", ni: true, q: "Depreciation adjustment made at the end of 2017?", a: 10000,
      help: "(Cost − Residual) ÷ Life.",
      why: "($160,000 − $10,000) ÷ 15 = $10,000. Effect: Assets −10,000 (Accumulated Depreciation up), Stockholders' Equity −10,000 (Depreciation Expense)." },
    { type: "mc", ni: true, q: "The $1,850 routine maintenance is recorded as…",
      opts: ["An expense: Assets −1,850 (Cash), Stockholders' Equity −1,850",
             "Added to Equipment: Assets +1,850 and −1,850, no effect on equity"], a: 0,
      help: "Ordinary repairs only keep the asset running as before. They don't make it better or longer-lived.",
      why: "Ordinary repairs are expensed and lower net income now." },
    { type: "mc", ni: true, q: "The $24,000 overhaul is recorded as…",
      opts: ["An expense", "Added to Equipment (capitalized): Assets +24,000 and −24,000, no effect on equity"], a: 1,
      help: "It IMPROVED efficiency, so it's an extraordinary repair / improvement.",
      why: "Improvements are capitalized. No immediate effect on net income. Instead they're depreciated over the remaining life (see E9-17)." }
  ]
},
{
  id: "E9-17", ch: 9,
  title: "Change in estimate (continues E9-4)",
  setup: "Continue from E9-4: Equipment $160,000, Accumulated Depreciation $100,000 at Jan 1, 2018, the $24,000 overhaul was capitalized, residual $10,000, original 15-year life, depreciated at $10,000/year. No change in life or residual.",
  steps: [
    { type: "num", q: "How many years has the equipment already been depreciated?", a: 10,
      help: "Accumulated depreciation ÷ annual depreciation.", why: "$100,000 ÷ $10,000 = 10 years." },
    { type: "num", q: "Remaining useful life?", a: 5, help: "15 − years used.", why: "15 − 10 = 5 years." },
    { type: "num", q: "Book value after the overhaul (Jan 2018)?", a: 84000,
      help: "(Cost − Accumulated depreciation) + the capitalized overhaul.", why: "$60,000 + $24,000 = $84,000." },
    { type: "num", ni: true, q: "2018 depreciation expense?", a: 14800,
      help: "For a change, depreciate what's LEFT over what's LEFT: (Book value − Residual) ÷ Remaining life. Don't go back and fix earlier years.",
      why: "($84,000 − $10,000) ÷ 5 = $14,800. Entry: Dr Depreciation Expense 14,800 / Cr Accumulated Depreciation 14,800." }
  ]
},

/* ============================ CHAPTER 10 ============================ */
{
  id: "M10-3 / M10-4", ch: 10,
  title: "Net pay, total payroll cost and the payroll entries",
  setup: "Lightning Electronics, Nov 1–14: employees earned $50,000. Withheld: income taxes $7,000 and FICA $2,625. Net pay was deposited. The employer also owes $250 of unemployment tax.",
  steps: [
    { type: "num", q: "Net pay deposited to employees?", a: 40375,
      help: "Gross pay − everything withheld.", why: "$50,000 − $7,000 − $2,625 = $40,375." },
    { type: "num", q: "Employer's FICA tax?", a: 2625,
      help: "The employer MATCHES the employee's FICA.", why: "$2,625, the same as the employee's." },
    { type: "num", ni: true, q: "Total payroll cost to the company?", a: 52875,
      help: "Gross wages + employer FICA + unemployment tax. (Employee withholdings are NOT extra cost because they come out of the $50,000.)",
      why: "$50,000 + $2,625 + $250 = $52,875." },
    { type: "mc", q: "Entry to record the employee payroll?",
      opts: ["Dr Salaries & Wages Expense 50,000 / Cr Withheld Income Taxes Payable 7,000, Cr FICA Payable 2,625, Cr Cash 40,375",
             "Dr Salaries & Wages Expense 40,375 / Cr Cash 40,375",
             "Dr Salaries & Wages Expense 52,875 / Cr Cash 52,875"], a: 0,
      help: "Expense the full gross pay. The withholdings are liabilities until sent to the government.",
      why: "Debits 50,000 = Credits 7,000 + 2,625 + 40,375." },
    { type: "num", ni: true, q: "Payroll Tax Expense in the employer's entry?", a: 2875,
      help: "Employer FICA + unemployment tax.",
      why: "$2,625 + $250 = $2,875. Dr Payroll Tax Expense 2,875 / Cr FICA Payable 2,625, Cr Unemployment Tax Payable 250." }
  ]
},
{
  id: "E10-3", ch: 10,
  title: "Recording payroll costs (March)",
  setup: "McLoyd Company, March payroll: salaries and wages earned $400,000; employee income taxes withheld $37,000; FICA withheld $28,600; unemployment taxes $2,780. Employees were paid in March; withholdings not yet remitted.",
  steps: [
    { type: "num", ni: true, q: "Total labor cost for March?", a: 431380,
      help: "Gross wages + employer's matching FICA + unemployment taxes.",
      why: "$400,000 + $28,600 + $2,780 = $431,380." },
    { type: "num", q: "Cash paid to employees?", a: 334400,
      help: "Gross − income tax withheld − FICA withheld.", why: "$400,000 − $37,000 − $28,600 = $334,400." },
    { type: "num", q: "Payroll Tax Expense in the employer's entry?", a: 31380,
      help: "Employer FICA + unemployment.", why: "$28,600 + $2,780 = $31,380." },
    { type: "num", q: "After both entries, what is the total balance in FICA Payable?", a: 57200,
      help: "The employee's share (withheld) + the employer's matching share.", why: "$28,600 × 2 = $57,200." }
  ]
},
{
  id: "M10-2", ch: 10,
  title: "Sales tax",
  setup: "Grandpa Clocks sells a clock for $10,000 cash plus 4% sales tax. The clock cost $6,000. Perpetual inventory system.",
  steps: [
    { type: "num", q: "Total cash collected?", a: 10400, help: "Price + 4% tax.", why: "$10,000 + $400 = $10,400." },
    { type: "mc", ni: true, q: "Where does the $400 of sales tax go?",
      opts: ["Sales Tax Payable (a liability)", "Sales Revenue", "Tax Expense"], a: 0,
      help: "The store is just collecting it for the government.",
      why: "It's a liability, not revenue, so it doesn't affect net income." },
    { type: "num", ni: true, q: "Gross profit on this sale?", a: 4000,
      help: "Sales revenue − Cost of goods sold (second entry: Dr COGS 6,000 / Cr Inventory 6,000).",
      why: "$10,000 − $6,000 = $4,000." }
  ]
},
{
  id: "M10-6", ch: 10,
  title: "Note payable with an interest accrual",
  setup: "Greener Pastures borrows $1,000,000 on November 1, 2018 on a 9% note. Principal and interest are due June 1, 2019.",
  steps: [
    { type: "mc", q: "November 1 entry?",
      opts: ["Dr Cash 1,000,000 / Cr Note Payable 1,000,000", "Dr Note Payable 1,000,000 / Cr Cash 1,000,000"], a: 0,
      help: "The company receives cash and now owes it back.", why: "Assets +1,000,000, Liabilities +1,000,000." },
    { type: "num", q: "Interest to accrue on December 31?", a: 15000,
      help: "Principal × Rate × Time. Nov 1 to Dec 31 = 2 months.", why: "$1,000,000 × 9% × 2/12 = $15,000." },
    { type: "mc", q: "December 31 adjusting entry?",
      opts: ["Dr Interest Expense 15,000 / Cr Interest Payable 15,000",
             "Dr Interest Expense 15,000 / Cr Cash 15,000",
             "Dr Note Payable 15,000 / Cr Interest Payable 15,000"], a: 0,
      help: "Interest was incurred but not paid yet: an accrued expense.",
      why: "Accrued expense: Liabilities +15,000, Stockholders' Equity −15,000." },
    { type: "num", ni: true, q: "Effect on 2018 net income? (enter a positive number for the decrease)", a: 15000,
      help: "Interest Expense is a temporary account.", why: "Net income is $15,000 lower. Skip the accrual and it's overstated." }
  ]
},
{
  id: "E10-6", ch: 10,
  title: "Deferred subscription revenue",
  setup: "The Tennis Times (millions): (a) collects $420 in 2018 for magazines delivered later in 2018 and 2019; (b) provides $204 of service in 2018; (c) provides $216 in 2019.",
  steps: [
    { type: "mc", q: "(a) Effect of collecting the $420?",
      opts: ["Assets +420 (Cash); Liabilities +420 (Deferred Revenue)",
             "Assets +420; Stockholders' Equity +420 (Revenue)"], a: 0,
      help: "Cash came in BEFORE the magazines were delivered. Has the revenue been earned yet?",
      why: "Not earned yet, so it's a liability (Deferred Revenue / Unearned Revenue)." },
    { type: "num", ni: true, q: "(b) Subscription revenue recognized in 2018?", a: 204,
      help: "Revenue is recognized as the service is PROVIDED.",
      why: "$204. Adjusting entry: Dr Deferred Revenue 204 / Cr Subscription Revenue 204." },
    { type: "num", q: "Deferred Revenue balance at the end of 2018?", a: 216,
      help: "Collected − earned so far.", why: "$420 − $204 = $216." },
    { type: "num", ni: true, q: "(c) Revenue recognized in 2019?", a: 216,
      help: "The rest of the deferred revenue is earned in 2019.",
      why: "$216: Dr Deferred Revenue 216 / Cr Subscription Revenue 216. Deferred Revenue is now $0." }
  ]
},
{
  id: "E10-7", ch: 10,
  title: "Bonds issued at par",
  setup: "Applied Technologies issues $500,000 of 10-year bonds on January 1. Stated rate 10%; market rate 10%. Interest paid annually on December 31.",
  steps: [
    { type: "mc", q: "Stated rate = market rate. The bonds were issued at…",
      opts: ["Par (face value)", "A premium", "A discount"], a: 0,
      help: "Investors pay more than face value when the bond's rate beats the market, and less when it falls short.",
      why: "Equal rates, so issued at par." },
    { type: "num", q: "Cash received at issuance?", a: 500000, help: "Par = face value.",
      why: "$500,000. Dr Cash 500,000 / Cr Bonds Payable 500,000." },
    { type: "num", ni: true, q: "First annual interest payment (and interest expense)?", a: 50000,
      help: "Face × stated rate.", why: "$500,000 × 10% = $50,000. Dr Interest Expense 50,000 / Cr Cash 50,000." }
  ]
},
{
  id: "M10-8 / M10-9", ch: 10,
  title: "Bond premiums and discounts",
  setup: "Part 1: Ford's 7.45% bonds are quoted at 130.03. Part 2: E-Tech issues $500,000 of 10-year, 4% bonds on January 1, 2019 at 97.",
  steps: [
    { type: "mc", q: "Ford's bonds at 130.03 are trading at…",
      opts: ["A premium", "A discount"], a: 0,
      help: "Bond prices are quoted as a % of face value. Over 100 = premium.", why: "130.03% of face value, so a premium." },
    { type: "mc", q: "So the market rate for similar bonds is…",
      opts: ["Lower than 7.45%", "Higher than 7.45%"], a: 0,
      help: "Investors pay extra only when the bond pays MORE than they could get elsewhere.",
      why: "Premium means the stated 7.45% beats the market, so the market rate is lower." },
    { type: "num", q: "E-Tech: cash received for bonds issued at 97?", a: 485000,
      help: "97% × $500,000.", why: "$500,000 × 0.97 = $485,000." },
    { type: "num", q: "Amount of the discount?", a: 15000, help: "Face − cash received.", why: "$500,000 − $485,000 = $15,000." },
    { type: "num", q: "Carrying value on the January 2, 2019 balance sheet?", a: 485000,
      help: "Bonds Payable minus the Discount on Bonds Payable.",
      why: "$500,000 − $15,000 = $485,000." }
  ]
},
{
  id: "E10-10", ch: 10,
  title: "Debt-to-assets and times interest earned (FedEx)",
  setup: "FedEx (millions). 2016: Total assets $46,000; Total liabilities $32,200; Interest expense $340; Income tax expense $920; Net income $1,820. 2015: $36,500; $21,500; $240; $580; $1,050.",
  steps: [
    { type: "num", q: "2016 debt-to-assets ratio (two decimals)?", a: 0.70, tol: 0.005,
      help: "Total liabilities ÷ Total assets.", why: "$32,200 ÷ $46,000 = 0.70." },
    { type: "num", q: "2015 debt-to-assets ratio?", a: 0.59, tol: 0.005,
      help: "$21,500 ÷ $36,500.", why: "0.59." },
    { type: "num", q: "2016 times interest earned (two decimals)?", a: 9.06, tol: 0.005,
      help: "(Net income + Interest expense + Income tax expense) ÷ Interest expense.",
      why: "($1,820 + $340 + $920) ÷ $340 = $3,080 ÷ $340 = 9.06." },
    { type: "num", q: "2015 times interest earned?", a: 7.79, tol: 0.005,
      help: "($1,050 + $240 + $580) ÷ $240.", why: "$1,870 ÷ $240 = 7.79." },
    { type: "mc", q: "In 2016 compared with 2015…",
      opts: ["Creditors financed a GREATER share of assets, and FedEx was MORE successful at covering interest",
             "Creditors financed a smaller share, and FedEx was less successful at covering interest"], a: 0,
      help: "Debt-to-assets went from 0.59 to 0.70. TIE went from 7.79 to 9.06.",
      why: "Both ratios went up: more debt financing, but also more income to cover the interest." }
  ]
},

/* ============================ CHAPTER 11 ============================ */
{
  id: "E11-1", ch: 11,
  title: "Issued, treasury and outstanding shares (General Mills)",
  setup: "General Mills: 1 billion common shares authorized. End of 2015: 755 million issued, 156 million in treasury. During 2016: 9 million reissued from treasury and 11 million bought back into treasury. No other share transactions. (Answer in millions.)",
  steps: [
    { type: "num", q: "(a) Shares ISSUED at the end of 2016 (millions)?", a: 755,
      help: "Issued only goes up when NEW shares are sold. Treasury transactions don't change the issued count.",
      why: "Still 755 million. Buying back and reissuing treasury stock doesn't change shares issued." },
    { type: "num", q: "(b) Shares in TREASURY at the end of 2016?", a: 158,
      help: "Beginning treasury − reissued + bought back.", why: "156 − 9 + 11 = 158 million." },
    { type: "num", q: "(c) Shares OUTSTANDING at the end of 2016?", a: 597,
      help: "Issued − Treasury.", why: "755 − 158 = 597 million." }
  ]
},
{
  id: "E11-3", ch: 11,
  title: "Building the stockholders' equity section",
  setup: "North Wind Aviation. Preferred: 8%, par $10. Common: par $1. (a) Issued 40,000 common at $15. (b) Issued 10,000 preferred at $16. (c) Issued 3,000 common at $20 and 1,000 preferred at $16. (d) Net income $48,000; no dividends.",
  steps: [
    { type: "num", q: "Preferred Stock account balance (at par)?", a: 110000,
      help: "Total preferred shares issued × $10 par. (10,000 + 1,000 shares.)", why: "11,000 × $10 = $110,000." },
    { type: "num", q: "Additional paid-in capital from PREFERRED?", a: 66000,
      help: "Amount over par per share × shares: ($16 − $10) × 11,000.", why: "$6 × 11,000 = $66,000." },
    { type: "num", q: "Common Stock account balance (at par)?", a: 43000,
      help: "(40,000 + 3,000) shares × $1.", why: "43,000 × $1 = $43,000." },
    { type: "num", q: "Additional paid-in capital from COMMON?", a: 617000,
      help: "40,000 × ($15 − $1) + 3,000 × ($20 − $1).", why: "$560,000 + $57,000 = $617,000." },
    { type: "num", q: "Total contributed capital?", a: 836000,
      help: "Add the four amounts from the steps above.", why: "$110,000 + $66,000 + $43,000 + $617,000 = $836,000." },
    { type: "num", ni: true, q: "Retained earnings at December 31?", a: 48000,
      help: "Net income gets CLOSED into Retained Earnings (that's what closing temporary accounts does). Beginning RE was $0 and there were no dividends.",
      why: "$0 + $48,000 net income − $0 dividends = $48,000." },
    { type: "num", q: "Total stockholders' equity?", a: 884000,
      help: "Contributed capital + Retained earnings.", why: "$836,000 + $48,000 = $884,000." }
  ]
},
{
  id: "E11-8", ch: 11,
  title: "Treasury stock transactions",
  setup: "Corner Corporation. Feb 1: buys back 400 of its own common shares at $20 cash. July 15: reissues 100 of those shares at $30. Sept 1: reissues 60 more at $15.",
  steps: [
    { type: "num", q: "Feb 1: amount debited to Treasury Stock?", a: 8000,
      help: "Treasury stock is recorded at COST: shares × price paid.",
      why: "400 × $20 = $8,000. Dr Treasury Stock 8,000 / Cr Cash 8,000 (Assets −, SE −)." },
    { type: "num", q: "July 15: amount credited to Additional Paid-In Capital?", a: 1000,
      help: "Cash = 100 × $30. Treasury Stock is credited at its COST (100 × $20). The difference goes to APIC.",
      why: "$3,000 − $2,000 = $1,000. Dr Cash 3,000 / Cr Treasury Stock 2,000, Cr APIC 1,000." },
    { type: "num", ni: true, q: "Does the July 15 'gain' increase net income? Enter the effect on net income.", a: 0,
      help: "Can a company earn income by trading its own stock?",
      why: "$0. Companies never report gains or losses on their own stock. The excess goes to APIC instead." },
    { type: "num", q: "Sept 1: amount DEBITED to Additional Paid-In Capital?", a: 300,
      help: "Cash = 60 × $15 = $900. Treasury Stock cost = 60 × $20 = $1,200. The shortfall reduces APIC.",
      why: "$1,200 − $900 = $300. Dr Cash 900, Dr APIC 300 / Cr Treasury Stock 1,200." },
    { type: "mc", q: "How does buying treasury stock affect dividends paid?",
      opts: ["Reduces total dividends paid, since treasury shares don't receive dividends", "Increases them", "No effect"], a: 0,
      help: "Are treasury shares outstanding?", why: "Fewer shares outstanding means less total dividend at the same per-share rate." }
  ]
},
{
  id: "E11-9", ch: 11,
  title: "Equity transactions, including the closing entry",
  setup: "Malibu Beachwear: (a) buys $350,000 of its common stock as treasury stock. (b) Declares $260,000 cash dividends. (c) Pays them. (d) Issues 100,000 new shares of $0.10 par common at $2. (e) Closes the Dividends account.",
  steps: [
    { type: "mc", q: "(a) Effect of buying treasury stock?",
      opts: ["Assets −350,000; Stockholders' Equity −350,000", "Assets −350,000; Assets +350,000", "Liabilities +350,000"], a: 0,
      help: "Cash leaves, and Treasury Stock is a CONTRA-equity account.", why: "Assets down, SE down." },
    { type: "mc", q: "(b) Effect of DECLARING dividends?",
      opts: ["Liabilities +260,000 (Dividends Payable); SE −260,000", "Assets −260,000; SE −260,000", "No effect until paid"], a: 0,
      help: "Declaring creates a legal obligation, but no cash has moved yet.",
      why: "Dr Dividends (or Retained Earnings) 260,000 / Cr Dividends Payable 260,000." },
    { type: "mc", q: "(c) Effect of PAYING the dividends?",
      opts: ["Assets −260,000; Liabilities −260,000", "Assets −260,000; SE −260,000"], a: 0,
      help: "SE was already reduced at declaration. Now just settle the liability.", why: "Dr Dividends Payable / Cr Cash." },
    { type: "num", q: "(d) Credit to Common Stock (par)?", a: 10000,
      help: "100,000 shares × $0.10 par.", why: "$10,000." },
    { type: "num", q: "(d) Credit to Additional Paid-In Capital?", a: 190000,
      help: "Cash (100,000 × $2) − par.", why: "$200,000 − $10,000 = $190,000." },
    { type: "mc", ni: true, q: "(e) Closing entry for Dividends?",
      opts: ["Dr Retained Earnings 260,000 / Cr Dividends 260,000", "Dr Dividends 260,000 / Cr Retained Earnings 260,000", "Dr Dividends 260,000 / Cr Income Summary 260,000"], a: 0,
      help: "Dividends is a TEMPORARY account with a debit balance. Closing zeroes it out and moves the amount into Retained Earnings. Dividends are not an expense, so net income is unaffected.",
      why: "Credit Dividends to zero it, debit Retained Earnings. No effect on total assets, liabilities or SE, and no effect on net income." }
  ]
},
{
  id: "E11-10", ch: 11,
  title: "Preferred dividends: cumulative vs. noncumulative",
  setup: "Hoffman Company: Common stock, par $12, 40,000 shares. Preferred stock, 8%, par $10, 6,000 shares. On Jan 1, 2019 the board considers a $62,000 cash dividend. No dividends were paid in 2017 or 2018.",
  steps: [
    { type: "num", q: "One year of preferred dividends?", a: 4800,
      help: "Preferred shares × par × rate: 6,000 × $10 × 8%.", why: "$60,000 × 8% = $4,800." },
    { type: "num", q: "NONCUMULATIVE: total paid to common?", a: 57200,
      help: "Noncumulative: missed years are gone. Preferred gets one year, and common gets the rest.",
      why: "$62,000 − $4,800 = $57,200 ($1.43 per common share)." },
    { type: "num", q: "CUMULATIVE: total paid to preferred? (2017, 2018 and current)", a: 14400,
      help: "Cumulative: dividends in arrears (2017 and 2018) must be paid first, plus the current year.",
      why: "3 × $4,800 = $14,400 ($2.40 per preferred share)." },
    { type: "num", q: "CUMULATIVE: total paid to common?", a: 47600,
      help: "$62,000 − preferred's share.", why: "$62,000 − $14,400 = $47,600." },
    { type: "num", q: "CUMULATIVE: dividend per common share (two decimals)?", a: 1.19, tol: 0.005,
      help: "$47,600 ÷ 40,000 shares.", why: "$1.19 per share, lower because preferred had to catch up on 2 missed years first." }
  ]
},
{
  id: "E11-14", ch: 11,
  title: "100% stock dividend vs. 2-for-1 split",
  setup: "Jones Corporation: Common stock, par $1, 100,000 shares issued and outstanding, $100,000. APIC $90,000. Retained earnings $170,000. No treasury stock. Stock price $8. Case 1: 100% stock dividend. Case 2: 2-for-1 split.",
  steps: [
    { type: "num", q: "Total stockholders' equity BEFORE either transaction?", a: 360000,
      help: "Common stock + APIC + Retained earnings.", why: "$100,000 + $90,000 + $170,000 = $360,000." },
    { type: "num", q: "CASE 1 (100% stock dividend): shares outstanding after?", a: 200000,
      help: "100% dividend = one new share for every share held.", why: "100,000 × 2 = 200,000." },
    { type: "num", q: "CASE 1: Retained earnings after? (Large stock dividends are recorded at par.)", a: 70000,
      help: "100,000 new shares × $1 par moves from Retained Earnings into Common Stock.",
      why: "$170,000 − $100,000 = $70,000. Common Stock becomes $200,000." },
    { type: "num", q: "CASE 2 (2-for-1 split): par value per share after?", a: 0.5, tol: 0.001,
      help: "A split doubles the shares and halves the par. No accounts change.", why: "$1 ÷ 2 = $0.50." },
    { type: "num", q: "CASE 2: Common Stock account balance after?", a: 100000,
      help: "200,000 shares × $0.50.", why: "Unchanged at $100,000. A split needs no journal entry." },
    { type: "num", q: "Total stockholders' equity after EITHER case?", a: 360000,
      help: "Did any assets come in or go out?",
      why: "$360,000 in both. Stock dividends and splits only rearrange equity (or nothing at all)." }
  ]
},
{
  id: "E11-17", ch: 11,
  title: "Stock repurchase: effect on EPS and ROE",
  setup: "Swimtech Pools: Common stock, $1 par, 50,000 shares; APIC $30,000; RE $20,000; total SE $100,000 at Dec 31 and Mar 31. Q1: net income $5,000, dividends paid $5,000. On April 1 it repurchases 10,000 shares at $2. Q2: net income $5,000, dividends $5,000.",
  steps: [
    { type: "num", q: "Q1 earnings per share (two decimals)?", a: 0.10, tol: 0.005,
      help: "Net income ÷ shares outstanding.", why: "$5,000 ÷ 50,000 = $0.10." },
    { type: "num", q: "Q1 return on equity (as a %, two decimals)?", a: 5.00, tol: 0.01,
      help: "Net income ÷ Average SE. SE was $100,000 at the start and end.", why: "$5,000 ÷ $100,000 = 5.00%." },
    { type: "num", q: "Q2 shares outstanding after the repurchase?", a: 40000,
      help: "50,000 − 10,000.", why: "40,000." },
    { type: "num", q: "Q2 EPS (three decimals)?", a: 0.125, tol: 0.0005,
      help: "$5,000 ÷ 40,000.", why: "$0.125, up from $0.10." },
    { type: "num", q: "SE at June 30 after the $20,000 repurchase (NI and dividends offset)?", a: 80000,
      help: "$100,000 − (10,000 × $2) + $5,000 − $5,000.", why: "$80,000." },
    { type: "num", q: "Q2 ROE (as a %, two decimals)?", a: 5.56, tol: 0.01,
      help: "Average SE = ($100,000 + $80,000) ÷ 2 = $90,000.", why: "$5,000 ÷ $90,000 = 5.56%." },
    { type: "mc", q: "Conclusion?",
      opts: ["A repurchase raises both EPS and ROE: same income, fewer shares and less equity", "A repurchase lowers EPS"], a: 0,
      help: "Compare Q1 and Q2.", why: "EPS 0.10 → 0.125 and ROE 5.00% → 5.56%." }
  ]
}
];

if (typeof module !== "undefined") module.exports = PROBLEMS;
