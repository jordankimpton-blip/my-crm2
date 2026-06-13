import type { Topic } from "../curriculum";

export const economicsTopic: Topic = {
  id: "economics",
  title: "Economics",
  emoji: "🌍",
  color: "from-green-500 to-green-700",
  bgGradient: "bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900",
  description: "Micro and macroeconomics, monetary policy, and market structures",
  cfaWeight: "8–12%",
  lessons: [
    {
      id: "econ-1",
      title: "Supply, Demand & Market Structures",
      duration: 5,
      content: [
        "**Why economics matters for investors.** Understanding economics helps you predict which industries will thrive, which companies have pricing power, and how changes in the broader environment (interest rates, inflation, trade policy) will affect your portfolio. Economics is the backdrop against which all investment decisions are made.",
        "**Supply and demand: the foundation.** The NZ housing market is a perfect illustration. When interest rates are low and population grows faster than construction (demand > supply), prices rise. When rates spike and new builds flood the market, prices fall. This same logic — that prices move to balance what buyers want with what sellers offer — governs every market, from oil to semiconductors to Netflix subscriptions.",
        "**Price elasticity: how sensitive are buyers?**\n• **Inelastic demand (|ε| < 1)**: Price rises barely dent demand. Examples: petrol, insulin, cigarettes. People need them regardless of price. Companies with inelastic demand have enormous pricing power — they can raise prices without losing many customers.\n• **Elastic demand (|ε| > 1)**: Even small price rises send customers to competitors. Examples: luxury goods, restaurant meals, flights. These markets are price-sensitive and competitive.\nElasticity = % change in quantity demanded ÷ % change in price. An elasticity of -0.3 means a 10% price rise reduces demand by only 3%.",
        "**Market structures — not all industries compete equally.**\n• **Perfect competition**: Many small firms selling identical products (wheat, copper). No firm has pricing power — you take the market price or you don't sell. Profits tend towards zero long-term.\n• **Monopolistic competition**: Many firms, but each has a slightly differentiated product (cafés, clothing brands). Some pricing power, but competition limits it.\n• **Oligopoly**: A few dominant firms (airlines, supermarkets, telcos). They watch each other closely and often implicitly coordinate on pricing without formal collusion. High margins are common.\n• **Monopoly**: One supplier with no real competition. Extreme pricing power unless regulated.",
        "**Why oligopolies interest investors most.** When an industry has 3-5 dominant players who've been around for decades, profits tend to be stable and high. Think of the big four Australian banks, or the NZ supermarket duopoly (Woolworths + Foodstuffs). They're not going anywhere, demand for their services is inelastic, and new competitors face massive barriers to entry. This is exactly the type of industry structure that generates reliable long-term returns.",
        "**Barriers to entry: the moat around the castle.** Why can't new competitors just enter profitable markets? Common barriers:\n• **Capital requirements**: Building a new airline or oil refinery costs billions\n• **Economies of scale**: Existing giants have lower costs than any newcomer could achieve\n• **Regulation and licensing**: Pharmaceutical approvals, banking licences, spectrum rights\n• **Brand loyalty**: Decades of marketing create switching costs\n• **Network effects**: The more people use a platform, the more valuable it becomes — hard to replicate\nAs an investor, identifying strong barriers to entry is one of the most reliable ways to find businesses that will still be profitable 10-20 years from now."
      ],
      keyPoints: [
        "Inelastic demand = pricing power; elastic demand = price competition — find companies where customers can't easily leave",
        "Oligopolies generate stable, high profits — few competitors, high barriers to entry",
        "Barriers to entry protect long-term profitability: capital, scale, regulation, brand, network effects"
      ]
    },
    {
      id: "econ-2",
      title: "GDP, Inflation & Business Cycles",
      duration: 5,
      content: [
        "**The economy moves in cycles — and so do investment returns.** Understanding where we are in the economic cycle is one of the most powerful inputs to portfolio positioning. In expansions, you want cyclical, growth-oriented assets. In contractions, you want defensives and bonds. Getting this right — even roughly — dramatically improves outcomes.",
        "**GDP: the scorecard of economic activity.** Gross Domestic Product measures the total value of all goods and services produced in a country. It's calculated as:\n**GDP = C + I + G + (X - M)**\n• C = Consumer spending (typically 55-65% of GDP in developed economies)\n• I = Business investment (new factories, equipment, housing)\n• G = Government spending\n• X - M = Net exports (exports minus imports)\nNZ GDP is about NZ$400bn. When GDP grows above trend, the economy is expanding; two consecutive quarters of falling GDP = recession.",
        "**Inflation: why prices matter to investors.** Inflation erodes the real value of cash and fixed returns. At 3% inflation, $100 today buys only $97 worth of goods next year. For investors:\n• **Bad for bonds**: Fixed coupon payments are worth less in real terms\n• **Mixed for equities**: Companies can raise prices (good), but input costs also rise and interest rates tend to increase (bad)\n• **Good for real assets**: Property values and commodity prices tend to rise with inflation\n• **Disastrous for cash**: Sitting in a savings account at 2% while inflation runs at 5% means losing 3% purchasing power every year",
        "**The business cycle — four phases every investor should know.**\n1. **Trough → Expansion**: GDP starts growing, unemployment falls, business confidence rises. This is when cyclical stocks (retail, construction, industrials) begin outperforming.\n2. **Expansion → Peak**: Growth is strong, unemployment is low, inflation starts picking up. Commodities often outperform. Central banks begin raising interest rates.\n3. **Peak → Contraction**: Growth slows or goes negative. Defaults rise. Bonds and defensive equities (utilities, healthcare, consumer staples) hold up better.\n4. **Contraction → Trough**: The bottom. Central banks are cutting rates hard. This is often when forward-looking investors start buying cyclicals again — before the recovery is visible in the data.",
        "**The yield curve: a recession predictor.** The yield curve plots interest rates on government bonds of different maturities. Normally it slopes upward — longer maturities have higher yields because lenders demand compensation for locking up money longer. When the yield curve **inverts** (short-term rates exceed long-term rates), it's historically been one of the most reliable recession indicators — it inverted before every US recession since the 1970s. The inversion happens when investors buy long-term bonds for safety, pushing their prices up and yields down.",
        "**Unemployment: not all joblessness is equal.**\n• **Frictional**: People between jobs by choice (finished one job, looking for a better one). Healthy and normal.\n• **Structural**: Jobs no longer match available skills — a coal miner when the coal industry collapses, or a travel agent in the age of booking apps. Harder to fix — requires retraining.\n• **Cyclical**: Jobs lost because the economy is in recession. This responds to monetary and fiscal stimulus.\n• **Natural rate**: The level of unemployment that exists even in a healthy economy (just frictional + structural). Around 4-5% in most developed economies. When actual unemployment falls below the natural rate, inflation tends to accelerate — the economy is 'overheating'."
      ],
      keyPoints: [
        "GDP = C + I + G + (X-M); two consecutive quarters of negative GDP = recession",
        "Business cycle: trough → expansion → peak → contraction; different assets suit each phase",
        "Inverted yield curve (short rates > long rates) has preceded every major US recession since the 1970s"
      ]
    },
    {
      id: "econ-3",
      title: "Monetary & Fiscal Policy",
      duration: 5,
      content: [
        "**Two levers for managing the economy.** Governments and central banks use two broad sets of tools to smooth economic cycles: monetary policy (controlled by the central bank) and fiscal policy (controlled by the elected government). Understanding both is essential because they directly affect interest rates, inflation, currency values, and ultimately, your investment returns.",
        "**Monetary policy: the Reserve Bank's toolkit.** The Reserve Bank of NZ (RBNZ), like the US Federal Reserve or Bank of England, uses interest rates as its primary tool. When it raises the Official Cash Rate (OCR):\n• Banks pay more to borrow → they charge more on mortgages and business loans\n• Households have less disposable income after higher mortgage payments\n• Businesses borrow less to invest\n• The NZD tends to strengthen as international investors chase higher yields\n→ All of this slows spending and reduces inflation\nConversely, cutting rates stimulates the economy but risks higher inflation.",
        "**How monetary policy affects your investments.** Interest rate changes ripple through every asset class:\n• **Bonds**: Rising rates → bond prices fall (existing bonds with lower coupons become less attractive). Falling rates → bond prices rise.\n• **Equities**: Rising rates increase the discount rate used to value future earnings → stock valuations fall. Also hurts companies with high debt loads.\n• **Property**: Rising rates → higher mortgage costs → fewer buyers → softer prices. Falling rates → the opposite.\n• **Currency**: Higher rates → stronger NZD → NZ exporters like Fonterra get fewer NZD for the same US-dollar revenue.",
        "**Quantitative Easing (QE): the unconventional tool.** When interest rates hit zero and the economy still needs stimulus, central banks have used QE — buying large quantities of government bonds and sometimes other assets directly. This injects money into the financial system, pushing up asset prices and encouraging lending. The RBNZ used QE extensively during COVID. Critics worry it inflates asset bubbles; proponents argue it prevented depression. QE tends to particularly benefit property and equities.",
        "**Fiscal policy: the government's tools.** While the central bank controls interest rates, the elected government controls the budget:\n• **Expansionary fiscal policy**: Increase spending (new infrastructure, benefits, healthcare) OR cut taxes → more money in the economy → stimulus. Creates a budget deficit.\n• **Contractionary fiscal policy**: Cut spending OR raise taxes → takes money out of the economy → slows growth, reduces inflation. Reduces the deficit.\nThe key tension: governments love stimulus (it wins votes) but deficits must eventually be repaid, and large deficits can spook bond markets (they demand higher interest rates to lend to indebted governments).",
        "**The Taylor Rule: a formula for setting interest rates.** Central bankers don't just guess what rate to set — they use frameworks. The Taylor Rule (a well-known guideline) says:\n**Policy rate = Natural rate + 1.5 × (Inflation gap) + 0.5 × (Output gap)**\n• **Inflation gap** = actual inflation minus the target (e.g. if inflation is 5% and target is 2%, the gap is +3%)\n• **Output gap** = how far actual GDP is from potential GDP (positive means economy is 'overheating')\nIf inflation is running well above target, the rule says raise rates aggressively. This is exactly what happened globally in 2022-2023.",
        "**Crowding out: when government borrowing competes with private investment.** When a government borrows heavily, it competes with businesses for available capital. This can push interest rates up, making it more expensive for businesses to borrow and invest — 'crowding out' private investment. In practice, crowding out is more of a concern when the economy is already near full capacity than during recessions, when there's plenty of idle capital."
      ],
      keyPoints: [
        "Central bank raises rates → bonds fall, currencies strengthen, equities re-rate lower, property cools",
        "Fiscal policy: government spending/tax changes; expansionary creates deficits, contractionary reduces them",
        "Taylor Rule: raise rates when inflation exceeds target OR economy overheats; cut when below target or in recession"
      ]
    }
  ],
  quiz: [
    {
      id: "econ-q1",
      question: "GDP = $10tn. Consumer spending = $6.5tn, Business investment = $2tn, Government spending = $2tn, Exports = $1.5tn, Imports = $2tn. What is GDP?",
      options: ["$10.5tn", "$10tn", "$11tn", "$9.5tn"],
      correct: 1,
      explanation: "GDP = C + I + G + (X-M) = 6.5 + 2 + 2 + (1.5 - 2) = 6.5 + 2 + 2 - 0.5 = $10tn. The trade deficit (M > X) reduces GDP."
    },
    {
      id: "econ-q2",
      question: "A central bank raises interest rates. The most direct first-order effect on currency is:",
      options: [
        "The currency weakens due to lower growth expectations",
        "The currency strengthens as foreign capital flows in seeking higher yields",
        "No effect — monetary policy only affects inflation",
        "The currency weakens as bond prices fall"
      ],
      correct: 1,
      explanation: "Higher interest rates attract foreign capital seeking better returns, increasing demand for the currency → appreciation. This is the interest rate parity mechanism."
    },
    {
      id: "econ-q3",
      question: "During a recession, which asset class typically outperforms?",
      options: ["Cyclical equities", "Commodities", "Government bonds", "Small-cap growth stocks"],
      correct: 2,
      explanation: "During recessions, investors flee to safety. Government bonds benefit from lower interest rates (as central banks cut) and flight-to-quality demand. Cyclicals and commodities suffer from reduced demand."
    },
    {
      id: "econ-q4",
      question: "Price elasticity of demand for insulin is -0.1. This means insulin is:",
      options: [
        "Highly elastic — small price rise causes large quantity drop",
        "Inelastic — price rises barely affect quantity demanded",
        "Elastic — consumers are very price sensitive",
        "Unit elastic — proportional response"
      ],
      correct: 1,
      explanation: "|ε| = 0.1 < 1, so demand is inelastic. A 10% price rise only reduces quantity demanded by 1%. Insulin is a necessity with no substitutes — people will pay almost any price."
    },
    {
      id: "econ-q5",
      question: "Structural unemployment refers to:",
      options: [
        "Workers temporarily between jobs",
        "Unemployment caused by recession",
        "Unemployment from technological change causing skills mismatch",
        "Workers who have given up looking for work"
      ],
      correct: 2,
      explanation: "Structural unemployment arises from a fundamental mismatch between workers' skills and available jobs — typically caused by technological change, industry shifts, or globalization. It's harder to fix than cyclical unemployment."
    },
    {
      id: "econ-q6",
      question: "An inverted yield curve (short-term rates > long-term rates) is most commonly interpreted as:",
      options: [
        "A signal of strong economic growth ahead",
        "A leading indicator of recession",
        "A sign that central banks are cutting rates",
        "Normal in high-inflation environments"
      ],
      correct: 1,
      explanation: "An inverted yield curve has preceded every US recession since the 1970s. It occurs when investors buy long-term bonds for safety (pushing long yields down) while short rates remain high due to central bank policy."
    }
  ],
  flashcards: [
    { id: "econ-f1", front: "GDP Expenditure Approach", back: "GDP = C + I + G + (X - M)\nC = Consumer spending (~60% of GDP)\nI = Business investment\nG = Government spending\nX-M = Net exports (trade balance)" },
    { id: "econ-f2", front: "Business Cycle Phases", back: "Trough → Expansion → Peak → Contraction → Trough\nExpansion: buy cyclicals & commodities\nContraction: buy bonds & defensives\nRecession = 2+ consecutive quarters of negative GDP growth" },
    { id: "econ-f3", front: "Price Elasticity of Demand", back: "ε = % change in Qd ÷ % change in Price\n|ε| > 1: Elastic (luxury, substitutes available)\n|ε| < 1: Inelastic (necessities, no substitutes)\nInelastic demand = pricing power = better margins" },
    { id: "econ-f4", front: "Types of Unemployment", back: "Frictional: between jobs by choice (healthy)\nStructural: skills mismatch from tech/industry change\nCyclical: caused by recession\nNatural Rate = Frictional + Structural (~4-5%)" },
    { id: "econ-f5", front: "Monetary vs Fiscal Policy", back: "Monetary: Central bank, interest rates (OCR/FFR)\nFiscal: Government, spending & taxation\nMonetary works faster; fiscal has larger multiplier\nBoth aim to smooth the business cycle" },
    { id: "econ-f6", front: "Inverted Yield Curve", back: "Short-term bond yields > long-term yields\nSignals: recession expected, investors buying long bonds for safety\nPredicted every US recession since 1970s\nTypically leads recession by 6-18 months" }
  ]
};
