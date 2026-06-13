import type { Topic } from "../curriculum";

export const fsaTopic: Topic = {
  id: "fsa",
  title: "Financial Statements",
  emoji: "📊",
  color: "from-orange-500 to-orange-700",
  bgGradient: "bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900",
  description: "Income statements, balance sheets, cash flows and financial ratios",
  cfaWeight: "13–17%",
  lessons: [
    {
      id: "fsa-1",
      title: "The Income Statement",
      duration: 5,
      content: [
        "**Financial statements are the language of business.** Three core documents — the income statement, balance sheet, and cash flow statement — tell you everything that happened in a company over a period. Reading them fluently is the single most important practical skill for any investor or analyst. Think of them like a medical report for a business: they reveal health, risk, and trajectory.",
        "**The income statement: did the company make money?** Also called the Profit & Loss (P&L), it covers a period (a quarter, a year) and traces every dollar from revenue to profit. Let's use a simple imaginary company called **BakeCo** that sells bread:\n• Revenue: $10m (total sales)\n• Cost of Goods Sold (COGS): $4m (flour, labour, packaging)\n= **Gross Profit: $6m** (60% gross margin — every $1 of sales generates 60c before overhead)\n• Operating Expenses (rent, salaries, marketing): $3m\n= **EBIT: $3m** (earnings before interest and tax — how the business operates before financing costs)\n• Interest expense: $0.5m\n= **EBT: $2.5m** (earnings before tax)\n• Tax (28%): $0.7m\n= **Net Income: $1.8m**",
        "**Why each line matters.**\n• **Gross margin** reveals pricing power and production efficiency. If BakeCo's margins suddenly drop from 60% to 45%, either competitors forced price cuts or costs surged — both are warning signs.\n• **EBIT/Operating margin** shows how efficiently the business is run day-to-day, excluding financing decisions (how much debt they carry).\n• **Net income** is the famous 'bottom line' — but it's the most manipulable number and the least reliable indicator of cash generation.",
        "**EBITDA: why analysts strip out non-cash items.** EBITDA adds back Depreciation and Amortisation to EBIT:\n**EBITDA = Net Income + Interest + Tax + Depreciation & Amortisation**\nWhy? D&A is a non-cash expense — BakeCo's ovens depreciate by $200k/year on paper, but no cash actually leaves the business that year. Stripping these out gives a better sense of cash-generating ability. EBITDA is also capital-structure neutral (before interest), making it useful for comparing a heavily-indebted company to a debt-free one.",
        "**Revenue recognition: when is revenue actually revenue?** Under IFRS 15, revenue is recognised when a performance obligation is satisfied — not when cash is received. If BakeCo signs a $2m contract to supply bread for 12 months, they don't book $2m on day one. They recognise revenue as bread is delivered each month. This creates **accruals** — the timing difference between when revenue/expenses are booked and when cash moves. Understanding accruals is the key to spotting creative accounting.",
        "**Earnings quality: are profits real?** High-quality earnings are:\n• **Recurring**: From the core business, not one-off asset sales\n• **Cash-backed**: Net income should roughly match operating cash flow\n• **Conservative**: Using accounting choices that don't flatter short-term numbers\n**Red flag**: BakeCo reports $5m net income but only $1m of cash from operations. Where did the other $4m go? It's sitting in accounts receivable (customers haven't paid yet) or inventory (bread baked but not sold). This divergence often precedes profit disappointments or even fraud.",
        "**Common income statement adjustments analysts make.**\n• **Exclude one-time items**: A gain from selling a building shouldn't be included in 'normalised' earnings\n• **Adjust for restructuring charges**: Sometimes real, sometimes used to hide operating problems\n• **Stock-based compensation**: Often excluded from 'adjusted EBITDA' — but it's a real cost to shareholders\nWhen a company reports 'adjusted earnings' that are much higher than GAAP earnings, look carefully at what they're excluding. The exclusions tell you as much as the reported number."
      ],
      keyPoints: [
        "Revenue → Gross Profit → EBIT → EBT → Net Income; each margin reveals something different about the business",
        "EBITDA removes non-cash and financing items — useful for comparing businesses with different capital structures",
        "Earnings quality: operating cash flow should roughly track net income — large divergence is a warning sign"
      ]
    },
    {
      id: "fsa-2",
      title: "The Balance Sheet",
      duration: 5,
      content: [
        "**The balance sheet: a photo of financial position.** Unlike the income statement (which covers a period), the balance sheet is a snapshot at a single point in time. It answers: 'What does the company own, what does it owe, and what's left for shareholders?' The fundamental equation — **Assets = Liabilities + Equity** — must always hold. It always balances because every asset is either funded by debt or by shareholders' equity.",
        "**Assets: what the company owns.** Split into current (liquid within 12 months) and non-current:\n• **Current assets**: Cash ($500k), Accounts Receivable ($800k — customers owe BakeCo), Inventory ($300k — finished goods ready to sell)\n• **Non-current assets**: Property, Plant & Equipment ($5m — the ovens, the bakery building), Intangibles ($500k — brand value, recipes), Goodwill ($0 unless BakeCo acquired another company at a premium)\nThe quality of assets matters. Cash is certain. Receivables depend on customers paying. Goodwill is an accounting construct that can be wiped out overnight (impairment).",
        "**Liabilities: what the company owes.**\n• **Current liabilities**: Accounts Payable ($400k — BakeCo owes flour suppliers), Short-term debt ($200k — due within 12 months), Accrued expenses ($100k — wages earned but not yet paid)\n• **Non-current liabilities**: Long-term bank debt ($2m — repayable over 5+ years), Deferred tax ($300k — tax owed in the future due to timing differences)\nThe distinction between current and non-current matters enormously: a company can be profitable but still go bankrupt if it can't pay its current liabilities — this is a **liquidity crisis**, as opposed to a **solvency crisis** (liabilities exceed assets).",
        "**Shareholders' equity: what's left for owners.** Equity = Assets - Liabilities. It consists of:\n• **Share capital**: Money raised from issuing shares\n• **Retained earnings**: Accumulated profits not paid as dividends over the company's life\n• **Treasury shares**: Shares bought back (negative — reduces equity)\nIf BakeCo has $7.1m in assets and $2.7m in liabilities, equity = $4.4m. This is the 'book value' of the business. The market may value it very differently — Amazon's market cap is 10x+ book value because investors expect future profits far beyond what's on the balance sheet.",
        "**Goodwill: what you paid above fair value in an acquisition.** When BakeCo acquires PastiCo for $5m, and PastiCo's identifiable net assets are worth $3m, the $2m premium is recorded as **goodwill** on BakeCo's balance sheet. It represents brand, customer relationships, skilled staff — things with real value but hard to put a number on. Goodwill sits there until a company decides those anticipated benefits won't materialise, at which point it takes an **impairment charge**. A large goodwill impairment usually means a company overpaid for an acquisition — a management credibility issue.",
        "**Key ratios from the balance sheet.**\n• **Current Ratio = Current Assets ÷ Current Liabilities**: BakeCo has $1.6m current assets and $0.7m current liabilities → ratio of 2.3. Comfortable — can cover short-term obligations over twice. Below 1.0 is a warning sign.\n• **Quick Ratio = (Cash + Receivables) ÷ Current Liabilities**: Excludes inventory (harder to liquidate quickly). BakeCo: (0.5 + 0.8) ÷ 0.7 = 1.86. Still healthy.\n• **Debt-to-Equity = Total Debt ÷ Equity**: BakeCo: $2.2m debt ÷ $4.4m equity = 0.5x. Moderate leverage — not dangerous.\n• **Asset Turnover = Revenue ÷ Total Assets**: $10m ÷ $7.1m = 1.41x. For every $1 of assets, BakeCo generates $1.41 in revenue — a measure of efficiency.",
        "**Working capital: the engine room of cash.** Working Capital = Current Assets - Current Liabilities = $1.6m - $0.7m = $0.9m for BakeCo. Positive working capital means more short-term assets than short-term debts — healthy. An interesting exception: supermarkets and fast food chains often have **negative** working capital deliberately. They collect cash from customers immediately (no receivables) but pay suppliers 30-60 days later. This means they're using supplier credit as free financing — a competitive advantage that generates cash, not a sign of financial stress."
      ],
      keyPoints: [
        "Assets = Liabilities + Equity — always balances; balance sheet is a snapshot, income statement covers a period",
        "Current ratio > 1 means short-term obligations are covered; goodwill impairment signals acquisition overpayment",
        "Working capital = Current Assets - Current Liabilities; negative WC can be a strategic strength in retail"
      ]
    },
    {
      id: "fsa-3",
      title: "Cash Flow & Financial Ratios",
      duration: 5,
      content: [
        "**Cash is king — and the cash flow statement proves it.** A company can show profits on its income statement while its bank account is draining. How? Accounting allows recognising revenue before cash arrives and deferring expenses. The cash flow statement strips away all of that and shows the actual movement of cash. This is why experienced investors often look at the cash flow statement first.",
        "**Three sections of the cash flow statement.**\n• **Operating Cash Flow (OCF)**: Cash generated by running the core business — collecting from customers, paying suppliers and staff. This is the most important number for sustainability.\n• **Investing Cash Flow**: Spending on long-term assets (buying equipment, making acquisitions) and proceeds from selling them. Usually negative for growing companies — they're investing.\n• **Financing Cash Flow**: Raising or repaying debt, issuing or buying back shares, paying dividends. Shows how the company funds itself and returns money to shareholders.",
        "**The indirect method — working from net income to cash.** The most common way to present OCF starts with net income and adjusts:\n**Net Income**\n+ Non-cash charges (Depreciation, Amortisation, Stock-based compensation)\n± Changes in working capital (if receivables grew, that's cash NOT received → subtract)\n**= Operating Cash Flow**\nBakeCo: Net Income $1.8m + D&A $0.4m - Increase in receivables $0.3m - Increase in inventory $0.1m = **OCF $1.8m**. Tracks well with net income — good sign.",
        "**Free Cash Flow: the true measure of value.** Free Cash Flow = Operating Cash Flow - Capital Expenditure. CapEx is the cash spent maintaining and growing the physical asset base. FCF is what's left over — available to pay debt, pay dividends, or buy back shares. Warren Buffett calls it 'owner earnings.'\nBakeCo: OCF $1.8m - CapEx $0.6m (new ovens) = **FCF $1.2m**\nCompanies with high FCF relative to earnings are typically higher quality — their profits translate into real cash, not accounting entries.",
        "**Profitability ratios: how well does the company use capital?**\n• **Return on Equity (ROE) = Net Income ÷ Equity**: BakeCo $1.8m ÷ $4.4m = 41%. For every $1 shareholders invested, BakeCo generates 41c of profit. Excellent.\n• **Return on Assets (ROA) = Net Income ÷ Total Assets**: $1.8m ÷ $7.1m = 25%. The whole asset base generates 25c profit per $1.\n• **Return on Invested Capital (ROIC) = NOPAT ÷ (Debt + Equity)**: Measures how effectively ALL capital (debt + equity) is deployed. Companies with ROIC above their cost of capital create value; below destroys value.",
        "**DuPont Analysis: understanding the drivers of ROE.** ROE can be broken into three components:\n**ROE = Net Margin × Asset Turnover × Equity Multiplier**\n= (Net Income/Revenue) × (Revenue/Assets) × (Assets/Equity)\nBakeCo: 18% × 1.41 × 1.61 = 41% ✓\nThis decomposition is powerful: two companies can have the same ROE for completely different reasons. Luxury goods companies have high margins but low turnover. Supermarkets have thin margins but enormous turnover. A bank might have both low until leverage amplifies returns. Knowing which driver explains returns helps predict sustainability.",
        "**Activity and liquidity ratios that round out the picture.**\n• **Days Sales Outstanding (DSO) = Receivables ÷ Revenue × 365**: BakeCo $800k ÷ $10m × 365 = 29 days. Customers take 29 days on average to pay. If this grows to 50 days, something is wrong — either credit quality is deteriorating or customers are in trouble.\n• **Interest Coverage = EBIT ÷ Interest Expense**: BakeCo $3m ÷ $0.5m = 6x. Earns 6 times what it needs to cover interest — comfortable. Below 2x becomes concerning for bondholders.\n• **Debt/EBITDA**: Most used leverage metric in credit analysis. BakeCo: $2.2m ÷ $3.4m EBITDA = 0.6x. Very low. Above 4-5x starts raising flags."
      ],
      keyPoints: [
        "Free Cash Flow = Operating Cash Flow - CapEx; the truest measure of cash generation available to owners",
        "DuPont: ROE = Margin × Asset Turnover × Leverage — reveals the source of returns, not just the level",
        "Watch DSO trend: rising days to collect from customers often signals trouble before it appears in profits"
      ]
    }
  ],
  quiz: [
    {
      id: "fsa-q1",
      question: "A company has Revenue = $500m, COGS = $300m, SG&A = $80m, D&A = $20m, Interest = $15m, Tax Rate = 25%. What is Net Income?",
      options: ["$63.75m", "$85m", "$100m", "$56.25m"],
      correct: 0,
      explanation: "Gross Profit = 500-300 = $200m. EBIT = 200-80-20 = $100m. EBT = 100-15 = $85m. Net Income = 85 × (1-0.25) = $63.75m."
    },
    {
      id: "fsa-q2",
      question: "A company has Current Assets of $800k and Current Liabilities of $500k. Its Current Ratio is:",
      options: ["0.625", "1.6", "1.3", "2.0"],
      correct: 1,
      explanation: "Current Ratio = Current Assets / Current Liabilities = $800k / $500k = 1.6. A ratio above 1.0 means current assets exceed current liabilities — the company can cover short-term obligations."
    },
    {
      id: "fsa-q3",
      question: "Which statement about Free Cash Flow is correct?",
      options: [
        "FCF = Net Income + Depreciation",
        "FCF = Operating Cash Flow − Capital Expenditure",
        "FCF = EBIT × (1 - tax rate)",
        "FCF = Revenue − Operating Expenses"
      ],
      correct: 1,
      explanation: "FCF = Operating Cash Flow − CapEx. This represents the cash actually available to the company after maintaining/growing its asset base. It's the foundation of intrinsic value calculations."
    },
    {
      id: "fsa-q4",
      question: "A company's net income grows 20% but operating cash flow declines 5%. This is most likely a sign of:",
      options: [
        "Excellent operational performance",
        "Aggressive revenue recognition or rising receivables — earnings quality concern",
        "Successful capital allocation",
        "Lower tax rates boosting net income"
      ],
      correct: 1,
      explanation: "Divergence between net income and operating cash flow is a major red flag. It often indicates aggressive accounting: recognising revenue before cash is collected (rising DSO) or capitalising expenses that should be expensed."
    },
    {
      id: "fsa-q5",
      question: "Under DuPont analysis, ROE = 18%. Net margin = 6%, Asset turnover = 1.5x. What is the equity multiplier (financial leverage)?",
      options: ["1.5", "2.0", "2.5", "3.0"],
      correct: 1,
      explanation: "ROE = Net Margin × Asset Turnover × Equity Multiplier → 18% = 6% × 1.5 × EM → EM = 18% / (6% × 1.5) = 18%/9% = 2.0x. An equity multiplier of 2x means assets are twice equity — the company uses debt equal to its equity."
    },
    {
      id: "fsa-q6",
      question: "Goodwill appears on the balance sheet when:",
      options: [
        "A company's brand value exceeds book value",
        "An acquirer pays more than fair value of net assets in an acquisition",
        "A company revalues its intangible assets upward",
        "Retained earnings accumulate over time"
      ],
      correct: 1,
      explanation: "Goodwill = Purchase price − Fair value of net assets acquired. It only arises in acquisitions. It represents the premium paid for brand, customer relationships, and synergies. It is subject to impairment testing (not amortisation under IFRS/US GAAP)."
    }
  ],
  flashcards: [
    { id: "fsa-f1", front: "The Three Financial Statements", back: "Income Statement: Performance over a period (profit/loss)\nBalance Sheet: Financial position at a point in time (assets/liabilities)\nCash Flow Statement: Actual cash movements over a period\nAll three are linked: net income flows into retained earnings and OCF" },
    { id: "fsa-f2", front: "EBITDA", back: "Earnings Before Interest, Tax, Depreciation & Amortisation\n= Net Income + Interest + Tax + D&A\nRemoves non-cash & financing items\nUsed for valuation (EV/EBITDA) and credit analysis (Debt/EBITDA)" },
    { id: "fsa-f3", front: "Free Cash Flow (FCF)", back: "FCF = Operating Cash Flow − Capital Expenditure\nCash left after maintaining/growing the asset base\nBasis of intrinsic value in DCF models\nBuffett calls it 'owner earnings'" },
    { id: "fsa-f4", front: "DuPont Analysis", back: "ROE = Net Profit Margin × Asset Turnover × Equity Multiplier\n= (NI/Revenue) × (Revenue/Assets) × (Assets/Equity)\nIdentifies whether returns come from profitability, efficiency, or leverage" },
    { id: "fsa-f5", front: "Working Capital", back: "Working Capital = Current Assets − Current Liabilities\nPositive = can cover short-term obligations\nNegative WC in retail (Woolworths, Amazon) = strategic advantage: collect cash before paying suppliers" },
    { id: "fsa-f6", front: "Earnings Quality Red Flags", back: "OCF significantly below Net Income → accruals-driven profits\nRising DSO → customers paying slower\nFrequent one-time charges → are they really one-time?\nRestated financials → past numbers were wrong" }
  ]
};
