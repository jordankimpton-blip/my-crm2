import type { Topic } from "../curriculum";

export const portfolioTopic: Topic = {
  id: "portfolio",
  title: "Portfolio Management",
  emoji: "🎛️",
  color: "from-cyan-500 to-cyan-700",
  bgGradient: "bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900",
  description: "Modern Portfolio Theory, CAPM, risk management and performance",
  cfaWeight: "5–8%",
  lessons: [
    {
      id: "port-1",
      title: "Modern Portfolio Theory: Don't Put All Your Eggs in One Basket",
      duration: 5,
      content: [
        "**The single most important insight in investing.** In 1952, Harry Markowitz published a paper that changed finance forever. His key insight: it's not just about the return of individual assets — it's about how they behave together. By combining assets that don't move in perfect lockstep, you can reduce the risk of your portfolio without sacrificing expected return. This is **diversification**, and it's the only genuine 'free lunch' in finance.",
        "**Why diversification works: correlation is the key.** Imagine two assets:\n• Asset A: average 10% return, 20% standard deviation\n• Asset B: average 10% return, 20% standard deviation\nIf you held only A or only B, you'd have the same risk and return. But if A and B don't move together (low correlation), a 50/50 portfolio has the same expected return (10%) but LOWER risk than either asset alone. The maths works because losses in A are sometimes offset by gains in B and vice versa.",
        "**Portfolio return and risk — the maths.**\n**Portfolio return** = simple weighted average of individual returns:\nE(Rp) = w₁ × E(R₁) + w₂ × E(R₂)\n**Portfolio variance** (2 assets) is not a simple average — correlation matters:\nσ²p = w₁²σ₁² + w₂²σ₂² + 2 × w₁ × w₂ × σ₁ × σ₂ × ρ₁₂\nThe third term (containing ρ, the correlation) is the diversification benefit. When ρ = +1 (perfect correlation): no benefit. When ρ = -1 (perfect negative correlation): you can theoretically eliminate all portfolio risk. Real-world correlations sit between -0.3 and +0.9 for most asset pairs.",
        "**The Efficient Frontier: maximum return for each level of risk.** When you plot all possible portfolios on a risk-return chart, the upper boundary — the combination that gives the highest return for each level of risk — is called the **efficient frontier**. Any portfolio below the frontier is 'inefficient' — you could get more return for the same risk, or the same return for less risk. Rational investors should only hold portfolios on the efficient frontier.",
        "**Systematic vs unsystematic risk: what can you diversify away?**\n• **Unsystematic (idiosyncratic) risk**: Company-specific events — a CEO scandal, a product recall, losing a major contract. This risk can be eliminated through diversification. Own 20-30 companies across different industries and company-specific events become noise.\n• **Systematic (market) risk**: Economy-wide events — recessions, interest rate rises, geopolitical shocks. This affects ALL assets and cannot be diversified away. You're always exposed to it simply by being invested.\nCritically: **only systematic risk earns a risk premium.** Since unsystematic risk is freely diversifiable, rational markets don't reward you for carrying it. This is why single-stock portfolios are inefficient — you bear more risk than you're compensated for.",
        "**How many stocks do you need?** Research shows that about 20-30 carefully selected stocks from different industries eliminates most unsystematic risk. Beyond 30-40 stocks, the marginal diversification benefit is minimal — you're just replicating the index. This supports the case for either well-diversified active funds OR index funds — but not concentrated 3-5 stock portfolios unless you have genuine edge on each holding."
      ],
      keyPoints: [
        "Diversification: combining low-correlation assets reduces portfolio risk without reducing expected return",
        "Efficient frontier: the set of portfolios offering max return for each risk level — only hold portfolios on this boundary",
        "Systematic risk cannot be diversified away; unsystematic risk can — only systematic risk earns a return premium"
      ]
    },
    {
      id: "port-2",
      title: "CAPM: Pricing Risk in Financial Markets",
      duration: 5,
      content: [
        "**If only systematic risk earns a premium, how do we measure it?** Modern Portfolio Theory told us that only market risk (systematic risk) matters for pricing. The Capital Asset Pricing Model (CAPM) takes this further and gives us a specific formula for what return we should expect from any investment, based on its exposure to that systematic market risk.",
        "**The CAPM formula.**\n**E(R) = Rf + β × (Rm - Rf)**\n• **Rf** = Risk-free rate (e.g. NZ 10-year government bond yield, currently ~4.5%)\n• **β (Beta)** = The asset's sensitivity to market movements\n• **(Rm - Rf)** = The **Equity Risk Premium** — the extra return the market delivers above the risk-free rate. Historically about 5-7% for developed markets.\nInterpretation: You start with the risk-free rate (what you'd earn with zero risk), then add compensation for the systematic risk you're bearing (β × market premium).",
        "**Beta: measuring systematic risk exposure.**\n• **β = 1**: The asset moves in line with the market. If the market rises 10%, the stock rises 10%.\n• **β > 1**: Amplifies market moves. A stock with β = 1.5 rises 15% when the market rises 10%, but falls 15% when the market falls 10%. Common in technology, small-caps, financials.\n• **β < 1**: Dampens market moves. A stock with β = 0.5 only rises 5% when the market rises 10%. Common in utilities, healthcare, consumer staples — 'defensive' stocks.\n• **β < 0**: Moves against the market. Gold sometimes exhibits this. Rare for equities.\n**β = Covariance(stock, market) ÷ Variance(market)**",
        "**CAPM in practice: a worked example.** You're analysing a NZ electricity company with β = 0.7:\n• Rf = 4.5% (NZ government bond)\n• Equity Risk Premium = 6%\n• CAPM expected return = 4.5% + 0.7 × 6% = 4.5% + 4.2% = **8.7%**\nThis is your hurdle rate. If you build a DCF model and get a fair value of $8.50 per share, but the stock trades at $7.00 — implying you'd earn more than 8.7% — CAPM says it's undervalued. At $10.00, overvalued relative to the risk-adjusted return it offers.",
        "**Alpha: the measure of manager skill.** The Security Market Line (SML) plots every asset's CAPM-expected return against its beta. Assets ON the line are fairly priced. Assets ABOVE the line are underpriced — they offer more return than their beta warrants. Assets BELOW are overpriced.\n**Alpha (α) = Actual Return − CAPM Expected Return**\nPositive alpha: the manager generated returns above what beta alone explains. This is what active managers claim to do — identify assets above the SML. The problem: most active managers fail to generate persistent positive alpha after fees, which is why passive index funds have grown so dramatically.",
        "**CAPM limitations: it's a model, not reality.** CAPM is built on simplifying assumptions (all investors have the same views, can borrow/lend at the risk-free rate, no taxes or transaction costs, perfectly divisible assets) that don't hold in reality. Empirical problems:\n• Small-cap stocks historically outperform large-cap stocks with similar betas\n• 'Value' stocks (cheap relative to book value) outperform 'growth' stocks\n• Momentum — last year's winners tend to keep winning short-term\nThese **anomalies** suggest beta doesn't capture all priced risk factors, leading to the development of multi-factor models.",
        "**Fama-French Three-Factor Model: extending CAPM.** Eugene Fama and Kenneth French showed that three factors explain most of the variation in stock returns:\n1. **Market factor**: Same as CAPM beta — exposure to overall market returns\n2. **SMB (Small Minus Big)**: Small-cap stocks earn higher returns than large-caps — a 'size premium'\n3. **HML (High Minus Low)**: High book-to-market (value) stocks outperform low book-to-market (growth) stocks — a 'value premium'\nSubsequent research added Momentum, Profitability, and Investment factors (Fama-French Five-Factor Model). Factor investing ('smart beta') is now a large industry built on systematically harvesting these premia."
      ],
      keyPoints: [
        "CAPM: E(R) = Rf + β × (Rm - Rf); beta measures systematic risk; higher beta = higher required return",
        "Alpha = actual return minus CAPM expected return; positive alpha = manager outperformed on risk-adjusted basis",
        "Fama-French adds size (SMB) and value (HML) factors to explain returns that CAPM misses"
      ]
    },
    {
      id: "port-3",
      title: "Performance Measurement: Is the Manager Worth It?",
      duration: 4,
      content: [
        "**The fundamental question in active investing.** Active managers charge more than index funds. To justify those fees, they must generate sufficient risk-adjusted outperformance. Performance measurement gives us the tools to objectively answer: did this manager add value, get lucky, or underperform on a risk-adjusted basis?",
        "**Sharpe Ratio: return per unit of total risk.**\n**Sharpe Ratio = (Portfolio Return − Risk-free Rate) ÷ Portfolio Standard Deviation**\nExample: Fund A returns 14% with 18% std dev. Rf = 4%.\nSharpe = (14% − 4%) ÷ 18% = **0.56**\nHigher Sharpe is better — more return earned per unit of risk taken. This ratio is appropriate when the portfolio represents the investor's entire investment universe (e.g., a total portfolio).",
        "**Treynor Ratio: return per unit of systematic risk only.**\n**Treynor Ratio = (Portfolio Return − Rf) ÷ Beta**\nExample: Fund B returns 12% with beta 0.8. Rf = 4%.\nTreynor = (12% − 4%) ÷ 0.8 = **10%**\nUse Treynor (not Sharpe) when the portfolio is one component of a larger diversified portfolio — because unsystematic risk is diversified away at the total portfolio level, only systematic risk (beta) should be measured.",
        "**Jensen's Alpha: pure outperformance.**\n**Jensen's Alpha = Actual Return − CAPM Expected Return**\nIf CAPM says this fund should return 11% given its beta, and it actually returned 14%:\nAlpha = 14% − 11% = **+3%**\nThis 3% is the value added beyond what market exposure (beta) explains. Positive and persistent alpha is evidence of manager skill. Most managers produce positive gross alpha but negative net alpha after fees — which is why active management is so hard to justify.",
        "**Information Ratio: consistency of alpha.**\n**Information Ratio = Alpha ÷ Tracking Error**\nTracking Error = standard deviation of the difference between portfolio and benchmark returns.\nA manager who consistently beats the benchmark by 1.5% (low tracking error) has a higher IR than one who beats by 2% but with wild swings (high tracking error). IR measures skill AND consistency — professional investors consider IR above 0.5 impressive, above 1.0 exceptional.",
        "**Time-weighted vs money-weighted returns: two very different stories.**\n• **Time-Weighted Return (TWR)**: Eliminates the effect of external cash flows (deposits/withdrawals the manager doesn't control). Measures the manager's investment skill in isolation.\n• **Money-Weighted Return (MWR/IRR)**: Reflects the actual investor experience — accounts for the size and timing of cash flows. If you invested more money right before a market crash, your MWR is much worse than TWR.\n**GIPS (Global Investment Performance Standards)** require TWR for fund performance presentation — because investors comparing managers should see returns that aren't distorted by cash flow timing.",
        "**Brinson Attribution: where did the returns come from?** Attribution analysis decomposes a portfolio's excess return (vs benchmark) into:\n• **Allocation effect**: Did the manager over/underweight the right sectors? (e.g., overweighting tech before a tech rally)\n• **Selection effect**: Within each sector, did the manager pick better stocks than the benchmark?\n• **Interaction effect**: The combined impact of allocation and selection decisions\nTotal excess return = Allocation + Selection + Interaction\nThis tells you specifically WHERE a manager adds (or destroys) value — crucial for deciding whether to keep investing with them."
      ],
      keyPoints: [
        "Sharpe = return per unit of total risk (use for whole portfolio); Treynor = per unit of systematic risk (use for one component)",
        "Jensen's Alpha = actual return minus CAPM expected; positive, persistent alpha is evidence of genuine skill",
        "TWR measures manager skill; MWR measures investor experience — GIPS requires TWR for fund reporting"
      ]
    }
  ],
  quiz: [
    {
      id: "port-q1",
      question: "Portfolio A: Return 15%, Std Dev 20%, Rf = 4%. Portfolio B: Return 12%, Std Dev 14%, Rf = 4%. Which has a better Sharpe Ratio?",
      options: ["Portfolio A: Sharpe 0.55", "Portfolio B: Sharpe 0.57", "They are equal", "Portfolio A: Sharpe 0.75"],
      correct: 1,
      explanation: "Sharpe A = (15-4)/20 = 0.55. Sharpe B = (12-4)/14 = 0.571. Portfolio B has a better Sharpe ratio despite lower absolute return — it generates more return per unit of total risk taken."
    },
    {
      id: "port-q2",
      question: "A stock has Beta = 1.5, Risk-free rate = 4%, Market Return = 10%. CAPM expected return is:",
      options: ["9%", "13%", "15%", "11%"],
      correct: 1,
      explanation: "E(R) = Rf + β × (Rm - Rf) = 4% + 1.5 × (10% - 4%) = 4% + 9% = 13%. A beta of 1.5 means the stock amplifies market moves by 50%."
    },
    {
      id: "port-q3",
      question: "Adding more diversified stocks to a portfolio primarily reduces:",
      options: [
        "Systematic (market) risk",
        "Unsystematic (company-specific) risk",
        "Both equally",
        "Expected return"
      ],
      correct: 1,
      explanation: "Diversification eliminates unsystematic (company-specific) risk. Research shows 20-30 diversified stocks removes most of it. Systematic risk (market-wide) cannot be diversified away — it's the residual risk of any equity portfolio."
    },
    {
      id: "port-q4",
      question: "A manager achieves 14% return vs CAPM expectation of 11%. Jensen's Alpha is:",
      options: ["-3%", "+3%", "14%", "+11%"],
      correct: 1,
      explanation: "Alpha = Actual Return - CAPM Expected Return = 14% - 11% = +3%. Positive alpha indicates the manager generated returns above what is explained by the market risk (beta) taken — evidence of skill (or luck in the short term)."
    },
    {
      id: "port-q5",
      question: "For reporting fund performance under GIPS, the required return metric is:",
      options: [
        "Money-weighted return (IRR)",
        "Time-weighted return",
        "Simple arithmetic return",
        "Geometric mean of annual returns"
      ],
      correct: 1,
      explanation: "GIPS requires time-weighted returns because it eliminates the distorting effect of client cash flows (which the manager doesn't control). This allows fair comparison between managers."
    },
    {
      id: "port-q6",
      question: "The Fama-French Three-Factor model adds which two factors to the market (beta) factor?",
      options: [
        "Momentum and value",
        "Size (SMB) and value (HML)",
        "Quality and low volatility",
        "Profitability and investment"
      ],
      correct: 1,
      explanation: "Fama-French adds SMB (Small Minus Big — small-cap premium) and HML (High Minus Low book-to-market — value premium) to the CAPM market factor. These factors explain return variations that CAPM alone cannot."
    }
  ],
  flashcards: [
    { id: "port-f1", front: "CAPM Formula", back: "E(R) = Rf + β × (Rm − Rf)\nRf = risk-free rate\nβ = beta (systematic risk exposure)\n(Rm − Rf) = equity risk premium (~5-7% historically)\nHigher beta = higher required return" },
    { id: "port-f2", front: "Sharpe vs Treynor Ratio", back: "Sharpe = (R − Rf) ÷ σ (total risk)\n→ Use when portfolio IS the investor's total portfolio\nTreynor = (R − Rf) ÷ β (systematic risk)\n→ Use when portfolio is one component of a diversified portfolio" },
    { id: "port-f3", front: "Beta Interpretation", back: "β = 1: moves with market\nβ > 1: amplifies moves (tech, small-caps, financials)\nβ < 1: defensive (utilities, healthcare, staples)\nβ = Cov(stock, market) ÷ Var(market)" },
    { id: "port-f4", front: "Systematic vs Unsystematic Risk", back: "Systematic: market-wide risk, cannot diversify away → earns risk premium\nUnsystematic: company-specific, CAN diversify away → no risk premium\n20-30 diversified stocks removes most unsystematic risk\nIndex funds eliminate virtually all unsystematic risk" },
    { id: "port-f5", front: "Fama-French Three-Factor Model", back: "Return = α + β₁(Market) + β₂(SMB) + β₃(HML)\nSMB = Small Minus Big (size premium)\nHML = High Minus Low book/market (value premium)\nExplains anomalies that CAPM cannot" },
    { id: "port-f6", front: "Jensen's Alpha", back: "α = Actual Return − CAPM Expected Return\nPositive α = outperformed on risk-adjusted basis\nNegative α = underperformed\nPersistent positive alpha after fees = evidence of genuine manager skill (rare)" }
  ]
};
