import type { Topic } from "../curriculum";

export const equityTopic: Topic = {
  id: "equity",
  title: "Equity Investments",
  emoji: "📈",
  color: "from-red-500 to-red-700",
  bgGradient: "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900",
  description: "Stock markets, equity analysis and valuation methods",
  cfaWeight: "10–12%",
  lessons: [
    {
      id: "equity-1",
      title: "What Owning a Share Actually Means",
      duration: 4,
      content: [
        "**Owning a share is owning a piece of a real business.** When you buy Apple stock, you're not buying a ticker symbol or a price chart — you're buying a proportional ownership stake in a company with real products, employees, factories, and cash flows. If Apple earns $100bn profit and you own 0.0001% of the shares, you're entitled to $100,000 of those earnings (though they may be reinvested rather than paid out). This ownership perspective — thinking like a business owner rather than a trader — is the foundation of intelligent investing.",
        "**Common vs preferred shares.**\n• **Common stock**: The standard share most people think of. You get voting rights (elect the board), participate in growth, and receive dividends if declared. You're last in line if the company goes bankrupt — after employees, suppliers, bondholders, and preferred shareholders.\n• **Preferred stock**: Pays a fixed dividend (like a bond), is senior to common stock in bankruptcy, but usually has no voting rights. Popular with institutional investors seeking income with some safety.\n• **ADRs (American Depositary Receipts)**: Foreign shares bundled and traded on US exchanges in USD. Lets US investors own companies like NZ's Fisher & Paykel Healthcare or Australia's BHP without dealing with foreign brokers.",
        "**How stock markets work.** There are two types of markets:\n• **Primary market**: A company issues NEW shares to raise capital — through an IPO (Initial Public Offering) or a secondary offering. The money goes to the company.\n• **Secondary market**: Existing shareholders trade their shares with other investors on exchanges like the NZX, ASX, or NYSE. The company gets nothing from these trades.\nMost of what we talk about when we say 'the stock market' is secondary market activity. When you buy 100 shares of Meridian Energy on the NZX, you're buying from another investor — not from Meridian.",
        "**Order types: how trades actually happen.**\n• **Market order**: Buy/sell immediately at whatever the current price is. Fast, but you might get a worse price than expected if the stock is thinly traded.\n• **Limit order**: You specify the maximum price you'll pay (buy) or minimum you'll accept (sell). Better price control, but the order may not execute if the market doesn't reach your limit.\n• **Short selling**: Borrow shares, sell them, then buy them back later (hopefully cheaper) and return them. Profit from price declines. Risk: theoretically unlimited, since there's no ceiling on how high a price can go.",
        "**Market efficiency — can you beat the market?** The Efficient Market Hypothesis (EMH) says that prices reflect all available information, so it's impossible to consistently outperform. Three forms:\n• **Weak form**: Past prices can't predict future prices — technical analysis (chart reading) is useless. Most evidence supports this.\n• **Semi-strong form**: All public information is already in prices — reading annual reports won't give you an edge. Controversial — some evidence for and against.\n• **Strong form**: Even insider information is reflected in prices. Almost certainly false (insider trading does work, which is why it's illegal).\nThe practical implication: it's very hard to beat the market consistently after fees, which is why index funds have gained popularity.",
        "**Growth vs value investing: two schools of thought.**\n• **Growth investing**: Buy companies with rapidly growing revenues and earnings, even at high valuations. Amazon traded at 100x earnings for years — and rewarded patient growth investors enormously. The risk: if growth disappoints, the stock re-rates sharply lower.\n• **Value investing**: Buy companies trading below their intrinsic value — cheap relative to earnings, assets, or cash flows. Wait for the market to recognise the mispricing. Made famous by Benjamin Graham and Warren Buffett. The risk: cheap stocks are often cheap for good reasons ('value traps').\nMost successful investors blend both: they want quality businesses at reasonable prices — not just any cheap stock."
      ],
      keyPoints: [
        "Owning shares = owning a piece of a real business; think like an owner, not a trader",
        "Primary market = new shares → company gets cash; Secondary market = existing shares trading between investors",
        "Semi-strong EMH: public information is in prices — consistently beating the market is very hard after fees"
      ]
    },
    {
      id: "equity-2",
      title: "How to Value a Stock",
      duration: 6,
      content: [
        "**Valuation: what should you pay?** Every investment decision is implicitly a valuation judgement. When you buy a stock, you're saying 'this is worth more than what I'm paying.' Valuation gives that judgement rigour. There are three broad approaches: income-based (value = PV of future cash flows), market-based (value = what similar companies trade for), and asset-based (value = underlying net assets). Most professional analysts use all three.",
        "**The P/E ratio: finance's most used yardstick.** Price-to-Earnings = share price ÷ earnings per share. A P/E of 20 means you're paying $20 for every $1 of current annual earnings. How to interpret it:\n• Higher P/E = market expects faster future growth, or perceives the business as lower risk\n• Lower P/E = slower expected growth, or higher perceived risk\nApple trades at ~28x P/E. The NZX50 averages around 20-25x. A bank might trade at 10-12x. A fast-growing software company at 50-100x. Context matters enormously — never compare P/Es across different industries.",
        "**Other common multiples.**\n• **P/B (Price-to-Book)**: Price ÷ Book value per share. Useful for banks and asset-heavy businesses. P/B < 1 means the market values the company below its net assets — either a bargain or the assets are impaired.\n• **EV/EBITDA**: Enterprise Value ÷ EBITDA. Enterprise Value = Market Cap + Net Debt. This metric is capital-structure neutral — it doesn't matter whether the company funds itself with debt or equity. Useful for comparing companies with very different balance sheets.\n• **EV/Revenue**: Used for early-stage or unprofitable growth companies. A startup with no earnings can still be valued at 5x revenue if growth is fast enough.",
        "**The Dividend Discount Model (DDM): valuing an income stream.** A share is worth the present value of all future dividends. For a company growing dividends at a constant rate (the Gordon Growth Model):\n**P = D₁ ÷ (r - g)**\nWhere D₁ = next year's expected dividend, r = required return, g = sustainable growth rate\nExample: Meridian Energy pays $0.25/share dividend, you require 8% return, dividends grow at 3%:\nP = $0.25 ÷ (0.08 - 0.03) = $0.25 ÷ 0.05 = **$5.00**\nIf Meridian trades at $4.50, it looks cheap. At $6.00, expensive. The DDM only works for stable dividend-payers — it falls apart for growth companies that pay no dividends.",
        "**DCF (Discounted Cash Flow): the gold standard.** Instead of dividends, use the actual free cash flows the business generates:\n1. Forecast FCF for 5-10 years (hard, requires judgement)\n2. Estimate a terminal value: TV = FCF_final × (1+g) ÷ (WACC - g)\n3. Discount everything back at the company's cost of capital (WACC)\n4. Subtract net debt → equity value\nThe problem: DCF is highly sensitive to inputs. Change the discount rate from 10% to 9% on a long-duration business and the value jumps 20-30%. This is why analysts use multiple methods rather than relying solely on DCF.",
        "**Sustainable Growth Rate: how fast can a company grow without extra capital?**\n**SGR = ROE × Retention Ratio**\n(Retention Ratio = 1 - dividend payout ratio)\nExample: BakeCo earns 20% ROE and retains 70% of earnings (pays out 30% as dividends):\nSGR = 20% × 0.70 = **14%**\nThis is the growth rate BakeCo can sustain from internal resources alone — without issuing new shares or taking on more debt. If management promises 25% growth but the SGR is only 14%, they'll need external funding to deliver — a red flag for sustainability.",
        "**Relative valuation: what are comparable companies worth?** Rather than building a DCF model, analysts often look at how similar businesses trade:\n1. Identify a group of comparable companies ('comps')\n2. Calculate their valuation multiples (P/E, EV/EBITDA, etc.)\n3. Apply those multiples to your target company's metrics\nExample: BakeCo earns $1.8m EBITDA. Food companies trade at 10x EV/EBITDA. Implied EV = $18m. Subtract net debt $2.2m → equity value ≈ $15.8m. If BakeCo is being sold for $12m, it looks cheap. At $22m, expensive. The weakness: if the whole sector is overvalued, relative valuation misses it."
      ],
      keyPoints: [
        "P/E = price paid per $1 of earnings; higher P/E reflects higher expected growth or lower risk",
        "Gordon Growth Model: P = D₁ ÷ (r - g); works for stable dividend-paying companies",
        "SGR = ROE × retention ratio — the growth a company can self-fund without diluting shareholders"
      ]
    },
    {
      id: "equity-3",
      title: "Industry Analysis & Competitive Advantage",
      duration: 4,
      content: [
        "**Not all industries are equally attractive.** Two businesses can have identical management quality but very different long-term profit potential depending on the industry they operate in. A brilliant manager running an airline will still earn mediocre returns; a mediocre manager running a monopoly toll road will likely do fine. Understanding industry structure is as important as understanding individual companies.",
        "**Porter's Five Forces: the framework for industry analysis.** Developed by Harvard professor Michael Porter, this model says industry profitability is determined by five competitive forces:\n1. **Threat of new entrants**: How easy is it for new competitors to enter?\n2. **Bargaining power of suppliers**: Can suppliers squeeze margins by raising prices?\n3. **Bargaining power of buyers**: Can customers demand lower prices?\n4. **Threat of substitutes**: Can customers switch to a different product that meets the same need?\n5. **Intensity of rivalry**: How aggressively do existing competitors compete on price?\nStronger forces → lower industry profitability. Weak forces → industry participants can sustain high margins.",
        "**Applying the Five Forces: airlines vs software.**\nAirlines: Low barriers to entry (planes can be leased), powerful buyers (price-comparison sites), powerful fuel suppliers, intense price rivalry, easy-to-compare substitutes (trains, video calls). Result: notoriously poor long-term returns despite huge revenues.\nEnterprise software (SAP, Oracle): High switching costs (customers are locked in once implemented), no close substitutes, moderate rivalry, customers who can't afford to switch. Result: consistently high margins and returns for decades.",
        "**Economic moats: sustainable competitive advantages.** Warren Buffett's most important concept. A 'moat' is what stops competitors from eroding your above-average profits. Five types:\n• **Cost advantage**: Produce cheaper than anyone else. Walmart's scale lets it extract better supplier terms than any competitor.\n• **Switching costs**: Customers find it expensive or risky to leave. You're not going to rip out the SAP system your whole company runs on.\n• **Network effects**: Each additional user makes the product more valuable for all users. Visa becomes more useful the more merchants accept it.\n• **Intangible assets**: Brands (Coca-Cola), patents (pharmaceutical companies), regulatory licences (banks, airports)\n• **Efficient scale**: Natural monopoly in a niche where one or two suppliers serve the whole market economically (local hospital, regional airport)",
        "**The industry life cycle: different stages, different investments.**\n1. **Pioneer**: High R&D, losses, few competitors, huge uncertainty. Venture capital territory.\n2. **Growth**: Revenue expanding fast, margins improving, competition entering. Growth investors love this stage.\n3. **Shakeout**: Competition intensifies, weaker players fail, consolidation. Difficult period to navigate.\n4. **Maturity**: Stable market share, predictable cash flows, dividends common. Value investors often find opportunities here.\n5. **Decline**: Volume falls, technology disrupts, cost-cutting focus. Avoid unless you're a specialist in turnarounds.",
        "**Connecting competitive analysis to valuation.** A company with a wide economic moat deserves a higher valuation multiple because:\n• Profits are more predictable (lower risk → lower discount rate → higher value)\n• Competition is less likely to erode margins (longer period of above-normal returns)\n• Management quality matters less (the moat does the work)\nConversely, a business in a commoditised industry with no moat should trade at a discount even if current profits look fine — those profits will be competed away. This is why Coca-Cola historically traded at 20-25x earnings while a generic food manufacturer might trade at 8-10x."
      ],
      keyPoints: [
        "Porter's Five Forces determines industry profit potential — strong forces compress margins regardless of management quality",
        "Moats: cost advantage, switching costs, network effects, intangible assets, efficient scale",
        "Wide moat businesses deserve higher multiples: more predictable profits, more durable competitive position"
      ]
    }
  ],
  quiz: [
    {
      id: "equity-q1",
      question: "A stock's next expected dividend is $3.00. Required return = 12%, expected growth rate = 4%. Using the Gordon Growth Model, fair value is:",
      options: ["$25", "$37.50", "$30", "$43.75"],
      correct: 1,
      explanation: "GGM: P = D₁ / (r - g) = $3.00 / (0.12 - 0.04) = $3.00 / 0.08 = $37.50. This is the present value of a growing perpetuity of dividends."
    },
    {
      id: "equity-q2",
      question: "EV/EBITDA is preferred over P/E when comparing companies because:",
      options: [
        "It's simpler to calculate",
        "It's unaffected by differences in capital structure and tax rates",
        "It always gives a lower valuation",
        "It incorporates growth expectations better"
      ],
      correct: 1,
      explanation: "EV/EBITDA is capital structure neutral (Enterprise Value includes debt) and pre-tax, making it better for comparing companies with different debt levels or tax situations. P/E varies with leverage and tax rates."
    },
    {
      id: "equity-q3",
      question: "A company has ROE = 15% and pays out 40% of earnings as dividends. Its sustainable growth rate is:",
      options: ["6%", "9%", "12%", "15%"],
      correct: 1,
      explanation: "SGR = ROE × (1 - payout ratio) = 15% × (1 - 0.40) = 15% × 0.60 = 9%. This is the growth rate the company can sustain without changing its capital structure."
    },
    {
      id: "equity-q4",
      question: "Which of the following best represents an 'economic moat'?",
      options: [
        "A company with the most employees in its sector",
        "A software company whose customers face significant switching costs",
        "A company with the highest revenue in its market",
        "A business with low capital expenditure requirements"
      ],
      correct: 1,
      explanation: "Switching costs create a durable competitive advantage — once customers integrate a software solution into their operations, leaving is costly. This allows pricing power above marginal cost. Size and revenue don't inherently create moats."
    },
    {
      id: "equity-q5",
      question: "Semi-strong form market efficiency implies:",
      options: [
        "Technical analysis can generate excess returns",
        "Only insider information can generate excess returns",
        "No public information analysis generates consistent excess returns",
        "All investors have equal information"
      ],
      correct: 2,
      explanation: "Semi-strong EMH states that all publicly available information is already incorporated in stock prices. Therefore, fundamental analysis based on public information cannot consistently generate excess risk-adjusted returns."
    },
    {
      id: "equity-q6",
      question: "In the industry life cycle, which stage typically has the highest and most stable profit margins?",
      options: ["Pioneer/Introduction", "Growth", "Maturity", "Decline"],
      correct: 2,
      explanation: "Mature industries often have the highest and most stable margins. Competitive dynamics have stabilised, there are fewer competitors, and efficient producers have scale advantages. Growth stage has expanding margins but still significant investment needs."
    }
  ],
  flashcards: [
    { id: "equity-f1", front: "Gordon Growth Model", back: "P = D₁ ÷ (r - g)\nD₁ = next year's expected dividend\nr = required return (cost of equity)\ng = constant sustainable growth rate\nOnly valid when g < r and dividend is stable" },
    { id: "equity-f2", front: "Enterprise Value (EV)", back: "EV = Market Cap + Net Debt (Total Debt − Cash)\nRepresents total value of the business to ALL capital providers\nUsed in EV/EBITDA, EV/EBIT, EV/Revenue\nCapital-structure neutral: debt vs equity doesn't affect EV" },
    { id: "equity-f3", front: "Porter's Five Forces", back: "1. Threat of new entrants\n2. Supplier bargaining power\n3. Buyer bargaining power\n4. Threat of substitutes\n5. Intensity of rivalry\nMore intense forces = lower industry profitability" },
    { id: "equity-f4", front: "Types of Economic Moats", back: "Cost advantage (scale, process)\nSwitching costs (lock-in)\nNetwork effects (more users = more value)\nIntangible assets (brand, patents, licences)\nEfficient scale (natural monopoly in niche)\nSource: Morningstar/Buffett framework" },
    { id: "equity-f5", front: "P/E vs EV/EBITDA", back: "P/E: Equity value only; affected by debt level & tax rate\nEV/EBITDA: Whole firm value; capital-structure neutral\nUse EV/EBITDA to compare companies with different debt levels\nUse P/E for quick screening within same sector" },
    { id: "equity-f6", front: "Sustainable Growth Rate (SGR)", back: "SGR = ROE × Retention Ratio\nRetention Ratio = 1 − Dividend Payout Ratio\nMaximum growth achievable without new equity issuance or increasing leverage\nPromised growth above SGR requires external financing" }
  ]
};
