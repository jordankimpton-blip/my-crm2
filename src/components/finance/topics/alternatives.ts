import type { Topic } from "../curriculum";

export const alternativesTopic: Topic = {
  id: "alternatives",
  title: "Alternative Investments",
  emoji: "🏗️",
  color: "from-amber-500 to-amber-700",
  bgGradient: "bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900",
  description: "Private equity, real assets, hedge funds and commodities",
  cfaWeight: "5–8%",
  lessons: [
    {
      id: "alt-1",
      title: "Private Equity: Investing in Unlisted Companies",
      duration: 5,
      content: [
        "**Most of the business world is private.** The NZX lists around 180 companies. The NZ Companies Register has over 700,000. The vast majority of businesses — including many of the most interesting and fast-growing ones — are privately owned and not available to buy on a stock exchange. Private equity (PE) is the industry that invests in these companies, typically taking significant or controlling stakes and actively working to improve them before selling.",
        "**The private equity fund structure.** PE funds raise money from large investors (pension funds, endowments, sovereign wealth funds, wealthy individuals) — the **Limited Partners (LPs)**. A PE firm manages the fund as the **General Partner (GP)**, making investment decisions. The fund has a fixed life — typically 10 years — during which capital is deployed, companies are improved, and investments are exited. LPs can't just call up and get their money back midway: capital is locked up, which is why PE promises (and needs to deliver) returns above public markets.",
        "**Types of private equity by stage.**\n• **Venture Capital (VC)**: Invests in very early stage startups — often pre-revenue. High failure rate (most companies fail), but occasional massive winners (think early Uber, Airbnb, Trade Me). NZ VC ecosystem is small but growing.\n• **Growth Equity**: Companies that are already proven and profitable but need capital to scale. Less risky than VC, less transformative than buyouts.\n• **Leveraged Buyouts (LBO)**: The classic PE deal. Buy a mature, cash-generative business using mostly borrowed money. Improve it. Sell it. Repeat.\n• **Distressed/Turnaround**: Buy struggling companies at steep discounts. Fix the problems (or provide bridge capital). High risk, high potential reward.",
        "**How an LBO works — step by step.** Suppose a PE fund buys a manufacturing company for $100m:\n1. The fund contributes $35m equity; borrows $65m (banks lend against the company's cash flows)\n2. The company now has $65m of debt on its balance sheet — management must run it efficiently to service this\n3. Over 5 years: operational improvements increase EBITDA from $10m to $15m; $20m of debt is repaid from cash flows\n4. Exit: sell the company at 10x EBITDA = $150m. Repay remaining $45m debt → equity proceeds $105m\n5. Return: $35m invested, $105m returned = **3x MOIC, ~25% IRR**\nValue creation came from: operational improvement ($50m EBITDA expansion × 10x multiple = $50m), debt paydown ($20m), and any multiple expansion.",
        "**How performance is measured in PE.**\n• **IRR (Internal Rate of Return)**: The annualised return, accounting for the timing of cash flows. A fund that returns capital quickly has a higher IRR than one returning the same total later.\n• **MOIC (Multiple on Invested Capital)**: Total value returned ÷ capital invested. 2.5x MOIC = you got back $2.50 for every $1 invested. Simple and intuitive, but ignores timing.\n• **DPI (Distributions to Paid-In)**: Cash actually paid back to LPs ÷ capital called. DPI > 1.0 means you've received more cash than you invested.\n• **TVPI (Total Value to Paid-In)**: (Distributions + Remaining value) ÷ capital called. Includes unrealised value still in the fund.\nThe J-curve: PE funds show negative or flat returns in early years (fees charged, investments not yet appreciated) before delivering returns in later years. Patience is mandatory.",
        "**Why PE is growing — and its limitations.** Institutional investors have significantly increased PE allocations because:\n• Higher historical returns than public markets (3-5% 'illiquidity premium' vs listed equities)\n• Active ownership creates value that passive public market investing can't\n• Portfolio diversification from different return drivers\nLimitations:\n• **Illiquidity**: Capital locked up for 7-10 years. No exit if circumstances change.\n• **Fees**: Typically '2 and 20' (2% management fee + 20% of profits) — expensive\n• **Leverage risk**: High debt amplifies losses as well as gains\n• **Access**: Minimum investments often $10m+, excluding most individual investors"
      ],
      keyPoints: [
        "LBO: buy with ~35% equity + 65% debt; value from operational improvement + debt paydown + multiple expansion",
        "IRR measures time-weighted returns; MOIC measures total value multiple — both needed to assess PE performance",
        "J-curve: early PE returns are flat or negative before capital is returned; illiquidity premium compensates for lock-up"
      ]
    },
    {
      id: "alt-2",
      title: "Real Assets: Property & Infrastructure",
      duration: 5,
      content: [
        "**Real assets: you can touch them.** Unlike stocks (a claim on future earnings) or bonds (a claim on interest and principal), real assets have physical substance — land, buildings, roads, pipelines, power stations. This physicality makes them natural inflation hedges: when prices rise generally, the value of real assets and the income they generate tends to rise too. This is why property has historically been New Zealanders' favourite investment.",
        "**Property investment fundamentals.** Owning investment property generates two types of return:\n• **Rental income**: Regular cash flow from tenants. Net Operating Income (NOI) = gross rents minus operating expenses (rates, insurance, management fees, maintenance) — not including mortgage payments.\n• **Capital appreciation**: Growth in the property's value over time.\nThe key relationship: **Property Value = NOI ÷ Cap Rate**\nCap Rate (Capitalisation Rate) is the market yield — what investors expect to earn on a property of this type. A 5% cap rate means investors pay 20× NOI. Lower cap rate = higher price (investors accept lower yield for quality).",
        "**The cap rate in practice.** A commercial property generates $80,000 NOI per year. Similar properties in the area sell at a 5% cap rate:\nValue = $80,000 ÷ 0.05 = **$1,600,000**\nIf interest rates rise and investors now demand a 6% cap rate:\nValue = $80,000 ÷ 0.06 = **$1,333,000** — a 17% value drop, despite no change in the property's income.\nThis is exactly what happened to NZ commercial property in 2022-2023 as interest rates rose sharply. Rising rates compress property values through cap rate expansion.",
        "**REITs: property without the hassle.** Real Estate Investment Trusts (REITs) own portfolios of income-producing properties and trade on stock exchanges like shares. Key features:\n• Must distribute at least 90% of taxable income as dividends (in most jurisdictions)\n• Liquid — buy and sell daily, unlike direct property\n• Diversification — one REIT might own 50+ properties across different locations\n• Types: residential, office, retail, industrial (warehouses), data centres, healthcare, hotels\nNZX-listed property vehicles include Precinct Properties, Kiwi Property Group, and others. The trade-off: REITs move with the stock market more than direct property, losing some of the diversification benefit.",
        "**Infrastructure: steady cash flows from essential assets.** Infrastructure assets — toll roads, airports, ports, electricity networks, water systems, telecommunications towers — share key characteristics:\n• **Essential services**: Demand is stable regardless of economic cycle (people need electricity and water in recessions too)\n• **Monopolistic or near-monopolistic**: You can't build a competing highway next to the Transmission Gully motorway\n• **Regulated or contracted revenues**: Often with pricing linked to inflation (CPI)\n• **Long asset lives**: 30-100+ year assets with predictable long-term cash flows\nThese characteristics make infrastructure returns look more like bonds than equities — low correlation to stock markets, predictable income, but sensitive to interest rate changes.",
        "**Key metrics for real asset investments.**\n• **Cap Rate** = NOI ÷ Property Value (for direct property)\n• **Debt Service Coverage Ratio (DSCR)** = NOI ÷ Annual debt payments. DSCR > 1.2x means income well covers debt; below 1.0x means the asset can't pay its own mortgage from income alone.\n• **Loan-to-Value (LTV)** = Loan amount ÷ Property value. Banks typically lend up to 65-70% LTV on commercial property.\n• **Net Asset Value (NAV)** = Total property value − debt. How much equity is in the portfolio.\nFor infrastructure: **Enterprise Value ÷ EBITDA** is the common valuation metric; 12-20x is typical for quality regulated infrastructure."
      ],
      keyPoints: [
        "Property Value = NOI ÷ Cap Rate; rising interest rates expand cap rates and compress property values",
        "REITs offer liquid, diversified property exposure but trade more like equities than direct property",
        "Infrastructure: essential, monopolistic, inflation-linked cash flows — bond-like returns with low equity correlation"
      ]
    },
    {
      id: "alt-3",
      title: "Hedge Funds & Commodities",
      duration: 5,
      content: [
        "**Hedge funds: active management without constraints.** Traditional fund managers operate within tight restrictions — they must stay fully invested in equities, can't use leverage, can't short stocks. Hedge funds have no such constraints: they can go long, short, use leverage, trade any asset class, use derivatives — whatever the manager believes will generate returns. This flexibility is the defining feature, though it comes with higher fees, less transparency, and limited liquidity.",
        "**Major hedge fund strategies — a short guide.**\n• **Long/Short Equity**: Buy stocks you think will rise ('long'), short-sell stocks you think will fall. The portfolio can be 'market neutral' (equal long and short) or directional. George Soros and Julian Robertson built empires on this.\n• **Global Macro**: Take large bets on currencies, interest rates, and commodities based on macroeconomic views. Soros famously 'broke the Bank of England' in 1992 by shorting the pound.\n• **Event-Driven / Merger Arbitrage**: When a takeover is announced, the target's stock usually trades at a small discount to the bid price (uncertainty premium). Buy the target, short the acquirer — profit from the spread closing at deal completion.\n• **Quantitative / Systematic**: Computer models identify patterns across thousands of assets simultaneously. Renaissance Technologies is the legendary example.\n• **Fixed Income Arbitrage**: Exploit pricing anomalies between related bonds — very complex, very leverage-intensive.",
        "**Hedge fund fees and the high-water mark.** The typical fee structure: **'2 and 20'**\n• **2% management fee**: Charged annually on all assets, regardless of performance. On a $1bn fund, that's $20m/year even if returns are negative.\n• **20% performance fee (carried interest)**: Taken from profits above a hurdle rate (often 8%).\n**High-water mark**: The performance fee only applies to NEW profits above the previous peak. If a fund falls from $1bn to $800m and then recovers to $900m, no performance fee until it surpasses $1bn.\nOn a good year (20% gross return on $1bn fund): management fee $20m + performance fee $24m = $44m in fees. Net return to investors: roughly 16.4%. High fees require exceptional performance to justify.",
        "**Commodities: raw materials that power the world.** Commodities fall into four main groups:\n• **Energy**: Oil (Brent, WTI), natural gas, coal. Priced globally; sensitive to OPEC decisions, geopolitics, and demand from China.\n• **Metals**: Gold (safe haven, inflation hedge), silver (industrial + monetary), copper (economic activity indicator — 'Dr Copper' rises in expansions), iron ore (NZ's main commodity export earner via Australian suppliers)\n• **Agricultural**: Wheat, corn, soybeans, dairy (NZ's largest export category). Weather-dependent, highly seasonal.\n• **Soft commodities**: Coffee, cocoa, cotton, sugar\nCommodity prices are highly cyclical and mean-reverting over the long run — high prices incentivise new supply, which eventually pushes prices back down.",
        "**Why add commodities to a portfolio?**\n• **Inflation hedge**: When inflation rises, commodity prices typically rise too (they're an input to everything else)\n• **Diversification**: Low or negative correlation to stocks and bonds — particularly valuable during 'stagflation' (rising inflation + slow growth) when both stocks and bonds suffer\n• **Crisis insurance**: Oil price spikes, food shortages, and supply chain disruptions can devastate traditional portfolios but benefit commodity positions\nNZ investors gain commodity exposure through: ASX-listed mining companies (BHP, Rio Tinto), commodity ETFs, or agricultural REITs. Direct commodity investing typically involves futures contracts — rolling them in contango markets creates a persistent return drag.",
        "**Contango vs backwardation: the return impact.** When you invest in commodities via futures (rather than owning physical barrels of oil), you must 'roll' expiring contracts into new ones:\n• **Contango** (normal): Futures prices > Spot prices. As contracts approach expiry, they converge DOWN to spot — rolling means selling high and buying higher. This **drag** erodes returns for long investors. Oil is frequently in contango.\n• **Backwardation**: Futures prices < Spot prices. Rolling is profitable — sell low expiry, buy cheaper far contract. **Backwardation benefits** long investors.\nThis is why commodity ETFs often significantly underperform the spot commodity price over time — contango headwinds erode the return. Physical gold ETFs avoid this problem by storing the actual metal."
      ],
      keyPoints: [
        "Hedge funds: unconstrained strategies, 2-and-20 fees, high-water mark protects investors from paying fees on recovered losses",
        "Commodities: inflation hedge, portfolio diversifier, but cyclical and mean-reverting over long periods",
        "Contango = futures above spot = roll yield drag for long investors; backwardation = tailwind"
      ]
    }
  ],
  quiz: [
    {
      id: "alt-q1",
      question: "A PE fund invests $10m in a company and exits 4 years later for $27m. The MOIC and approximate IRR are:",
      options: [
        "MOIC 2.7x, IRR ~28%",
        "MOIC 2.7x, IRR ~15%",
        "MOIC 3.7x, IRR ~28%",
        "MOIC 2.7x, IRR ~40%"
      ],
      correct: 0,
      explanation: "MOIC = $27m / $10m = 2.7x. IRR: 10 × (1+r)⁴ = 27 → (1+r) = (2.7)^0.25 = 1.282 → IRR ≈ 28%. Both measures are needed: MOIC shows magnitude; IRR shows time-weighted return."
    },
    {
      id: "alt-q2",
      question: "A commercial property generates $80,000 NOI. Market cap rates are 5%. The property value is approximately:",
      options: ["$400,000", "$1,600,000", "$800,000", "$4,000,000"],
      correct: 1,
      explanation: "Property Value = NOI / Cap Rate = $80,000 / 0.05 = $1,600,000. Lower cap rates indicate higher property values — investors accept lower yields for quality assets, like bond prices rising when yields fall."
    },
    {
      id: "alt-q3",
      question: "The J-curve in private equity refers to:",
      options: [
        "The exponential growth in PE returns over time",
        "Early negative/flat returns due to fees and unrealised investments, before positive returns emerge",
        "The relationship between leverage and returns",
        "The typical exit multiple over the fund's life"
      ],
      correct: 1,
      explanation: "The J-curve describes the typical PE return pattern: early negative/flat returns (fees paid before investments appreciate) followed by positive returns as investments mature and are realised. It looks like the letter J on a return chart."
    },
    {
      id: "alt-q4",
      question: "A hedge fund earns 20% gross return. With 2% management fee and 20% performance fee (8% hurdle), the approximate net return is:",
      options: ["20%", "16.4%", "18%", "14%"],
      correct: 1,
      explanation: "Gross 20% − 2% mgmt fee = 18% net before perf fee. Performance fee: 20% × (18% − 8% hurdle) = 20% × 10% = 2% approximately. Net ≈ 16%. Hedge fund fees significantly drag on returns, requiring genuine alpha to justify."
    },
    {
      id: "alt-q5",
      question: "Oil futures are trading in 'contango.' For a long-only oil ETF investor, this means:",
      options: [
        "A tailwind — futures roll at a profit",
        "No impact on returns",
        "A drag on returns as rolling contracts sells low and buys higher",
        "The spot price is below fair value"
      ],
      correct: 2,
      explanation: "In contango (futures > spot), rolling expiring contracts into new ones means selling at a lower price and buying at a higher price — a persistent return drag. This is why many commodity ETFs significantly underperform the spot price."
    },
    {
      id: "alt-q6",
      question: "Which characteristic best distinguishes infrastructure from other asset classes?",
      options: [
        "High liquidity and easy exit",
        "Volatile cash flows tied to economic cycles",
        "Long-duration, monopolistic, often inflation-linked revenues",
        "High correlation with equity market returns"
      ],
      correct: 2,
      explanation: "Infrastructure assets (toll roads, airports, utilities) have monopolistic positions, regulated or contracted revenues often linked to inflation, and long asset lives — creating bond-like, predictable cash flows with low equity correlation."
    }
  ],
  flashcards: [
    { id: "alt-f1", front: "LBO (Leveraged Buyout) Mechanics", back: "Acquire company: ~35% equity + ~65% debt\nDebt serviced by target's cash flows\nValue creation: operational improvement + debt paydown + multiple expansion\nTypical hold: 4-7 years before exit (IPO, trade sale, secondary PE)" },
    { id: "alt-f2", front: "PE Performance Metrics", back: "IRR: Annualised time-weighted return (accounts for timing)\nMOIC: Total value ÷ invested capital (e.g. 2.5x = $2.50 per $1 in)\nDPI: Cash distributed ÷ paid-in (realised returns only)\nTVPI: (Distributions + remaining value) ÷ paid-in" },
    { id: "alt-f3", front: "Property Cap Rate", back: "Cap Rate = NOI ÷ Property Value\nProperty Value = NOI ÷ Cap Rate\nLower cap rate = higher price = lower expected yield\nRising interest rates → cap rates expand → property values fall" },
    { id: "alt-f4", front: "Hedge Fund '2 and 20'", back: "2% management fee on AUM annually (regardless of performance)\n20% performance fee on profits above hurdle rate (typically 8%)\nHigh-water mark: performance fee only on NEW profits above previous peak\nSignificant drag — requires genuine alpha to justify" },
    { id: "alt-f5", front: "Contango vs Backwardation", back: "Contango: Futures > Spot (common; storage costs)\n→ Roll yield headwind for long investors\nBackwardation: Futures < Spot (supply shortage)\n→ Roll yield tailwind for long investors\nPhysical gold ETFs avoid this — store actual metal" },
    { id: "alt-f6", front: "REIT Key Features", back: "Real Estate Investment Trust: exchange-traded property portfolio\nMust distribute 90%+ of taxable income\nLiquid unlike direct property; diversified across many assets\nTypes: residential, office, industrial, retail, data centres, healthcare" }
  ]
};
