import type { Topic } from "../curriculum";

export const quantTopic: Topic = {
  id: "quant",
  title: "Quantitative Methods",
  emoji: "📐",
  color: "from-blue-500 to-blue-700",
  bgGradient: "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
  description: "Time value of money, statistics, probability and financial mathematics",
  cfaWeight: "8–12%",
  lessons: [
    {
      id: "quant-1",
      title: "Time Value of Money",
      duration: 5,
      content: [
        "**The most important idea in all of finance.** Would you rather receive $1,000 today or $1,000 in five years? Today — obviously. But why? Three reasons: (1) you could invest today's money and have more than $1,000 in five years; (2) inflation erodes purchasing power over time; (3) there's always some risk the future payment doesn't arrive. This intuition — that money today is worth more than the same amount in the future — is called the **time value of money**, and it underpins everything from mortgage pricing to company valuations.",
        "**Future Value: how money grows.** If you put $1,000 into a term deposit earning 8% per year, how much do you have after 5 years?\n**FV = PV × (1 + r)ⁿ = $1,000 × (1.08)⁵ = $1,469**\nNotice how this is more than just $1,000 + (5 × $80 = $400). The extra $69 comes from **compound interest** — earning interest on your interest. In year 2 you earn 8% on $1,080, not just $1,000. Over long periods, compounding becomes dramatic: $10,000 at 7% for 30 years grows to $76,123.",
        "**Present Value: working backwards.** You'll receive $50,000 in 10 years. What's it worth today if the discount rate is 6%?\n**PV = FV ÷ (1 + r)ⁿ = $50,000 ÷ (1.06)¹⁰ = $27,920**\nYou'd pay $27,920 today to receive $50,000 in 10 years at a 6% return. This 'discounting' concept is how analysts value entire businesses — estimate future cash flows, then discount them back to today's dollars.",
        "**Annuities: regular payments.** A mortgage, a rental income stream, a salary — these are all annuities (equal payments at regular intervals). The present value formula:\n**PV Annuity = PMT × [1 - (1+r)⁻ⁿ] / r**\nExample: You're offered $500/month for 20 years. At a 5% annual rate (0.417%/month), this stream is worth about $75,940 today. If someone offers to sell you this income stream for $60,000, it's a bargain — it's worth more than that.",
        "**Perpetuity: payments that never stop.** Some investments pay forever (like certain government bonds, or a rental property you never sell). The formula simplifies beautifully:\n**PV Perpetuity = PMT ÷ r**\nExample: An investment pays $3,000/year forever. At a 5% discount rate: PV = $3,000 ÷ 0.05 = **$60,000**. This is also the logic behind valuing a stock using dividends — if a company pays $2/share per year and you require a 4% return, the 'fair value' is $2 ÷ 0.04 = $50/share.",
        "**Effective Annual Rate: the true cost of borrowing.** Banks often advertise a '12% p.a.' rate on a credit card — but charge monthly. When you compound monthly rather than annually, the true annual cost is higher:\n**EAR = (1 + stated rate/m)ᵐ - 1 = (1 + 0.12/12)¹² - 1 = 12.68%**\nThe more frequently interest compounds, the higher the EAR relative to the stated rate. This is why you should always compare EAR when choosing between loan products.",
        "**Real vs nominal rates — what inflation steals.** If your savings account pays 5% and inflation is 3%, your 'real' return is roughly 2% — that's how much actual purchasing power you gained. More precisely:\n**(1 + nominal) = (1 + real) × (1 + inflation)**\nReal rate ≈ 5% - 3% = 2%. This matters enormously for long-term investing: a 6% nominal return in a 4% inflation environment is very different from a 6% return in a 1% inflation environment. Always think in real terms."
      ],
      keyPoints: [
        "FV = PV × (1+r)ⁿ; compounding means interest earns interest — the effect grows dramatically over time",
        "PV = FV ÷ (1+r)ⁿ; discounting is how analysts value future cash flows in today's money",
        "Perpetuity PV = PMT ÷ r; EAR is always higher than stated rate when compounding is more frequent than annual"
      ]
    },
    {
      id: "quant-2",
      title: "Statistics for Investors",
      duration: 5,
      content: [
        "**Why statistics matter in investing.** Investment returns are uncertain — that's the whole point. Statistics gives us tools to describe that uncertainty: how much do returns vary? How likely is a bad year? How do two assets move together? Without these tools, 'risk' is just a vague feeling. With them, it's something you can measure, compare, and manage.",
        "**Measures of central tendency: what's 'typical'?**\n• **Mean (average)**: Add up all returns, divide by the count. Simple, but easily distorted by outliers — one catastrophic year can drag the average down significantly\n• **Median**: The middle value when sorted. More robust — 50% of outcomes are above, 50% below\n• **Mode**: Most frequent value — rarely used in finance\nFor a fund with mostly 8-12% annual returns but one year of -40%, the mean might be 5% but the median might be 9%. Which tells a better story of typical performance? The median.",
        "**Standard deviation: the most important risk measure.** Standard deviation (σ) measures how spread out returns are around the average. A fund with average 10% return and σ of 15% means:\n• About 68% of years will have returns between -5% and +25% (within 1σ)\n• About 95% of years will fall between -20% and +40% (within 2σ)\n• About 99.7% within 3σ (between -35% and +55%)\nA fund with the same 10% average but σ of 5% is far less volatile — 68% of years between 5% and 15%. Same expected return, much smoother ride.",
        "**The normal distribution: the bell curve.** Many financial models assume returns follow a normal distribution — symmetric, with the famous 68-95-99.7 properties. In reality, financial returns are not perfectly normal. They tend to:\n• Have **fat tails** (extreme events happen more often than the normal distribution predicts — think the 2008 financial crisis or COVID crash)\n• Show **negative skew** (losses are more extreme than gains)\nThis matters because models that assume normality will underestimate the probability of severe crashes.",
        "**Skewness: which way is the tail?** Skewness describes asymmetry:\n• **Positive (right) skew**: The tail stretches to the right. Most outcomes are small, but occasionally there are huge wins. Mean > median. Lottery tickets are positively skewed.\n• **Negative (left) skew**: The tail stretches to the left. Most years are decent, but occasional crashes are severe. Mean < median. Equity returns tend to be negatively skewed — normal years look OK, but crashes are dramatic.\nFor investors: negative skew means your 'bad year' is worse than your 'good year' is good. This asymmetry is often underappreciated.",
        "**Correlation: do assets move together?** If Asset A goes up when Asset B goes up, they're positively correlated. If they move in opposite directions, negatively correlated. Correlation (ρ) ranges from -1 to +1:\n• ρ = +1: perfect lockstep — no diversification benefit\n• ρ = 0: completely independent — good diversification\n• ρ = -1: perfect opposites — theoretically you can eliminate all risk\nIn practice, most assets have correlations between 0.2 and 0.8. Crucially, correlations tend to spike towards +1 in market crashes — exactly when you want diversification most. This is a known weakness of diversification strategies.",
        "**Coefficient of Variation: comparing apples to apples.** If Fund A returns 12% with σ of 8%, and Fund B returns 20% with σ of 18%, which has better risk-adjusted performance?\n**CV = σ ÷ mean return**\nFund A: 8/12 = 0.67 risk units per return unit\nFund B: 18/20 = 0.90 risk units per return unit\nFund A is more efficient — you get more return per unit of risk you're accepting. CV lets you compare investments with very different return levels on equal footing."
      ],
      keyPoints: [
        "Standard deviation measures volatility — 68% of outcomes fall within 1σ of the mean, 95% within 2σ",
        "Real returns are negatively skewed with fat tails — crashes are worse than models predict",
        "Correlation ρ < 1 creates diversification benefit; correlations spike during crises when you need protection most"
      ]
    },
    {
      id: "quant-3",
      title: "Probability & Hypothesis Testing",
      duration: 4,
      content: [
        "**Probability: quantifying uncertainty.** Every investment decision is a bet about the future. Probability gives us a rigorous framework for thinking about uncertain outcomes — not 'this might go up' but 'I estimate a 65% probability of a positive return based on the following evidence.' That precision forces clearer thinking and better decisions.",
        "**Expected Value: the probability-weighted outcome.** If there's a 60% chance of earning +12% and a 40% chance of losing 5%:\n**E(R) = 0.60 × 12% + 0.40 × (-5%) = 7.2% - 2% = 5.2%**\nExpected value is the long-run average if you made this bet many times. It doesn't tell you what will happen on any single occasion — you'll never actually earn exactly 5.2% — but it's the best single-number summary of what to expect.",
        "**Conditional probability: updating on new information.** P(A|B) means 'the probability of A given that B has occurred.' Example: 'What's the probability a company defaults on its debt, given it's already missed one interest payment?' The missed payment (B) dramatically changes your estimate of default (A) compared to unconditional default rates. This kind of updating is crucial in credit analysis.",
        "**Bayes' Theorem: the formal way to update beliefs.** When new information arrives, update your prior beliefs using:\nP(A|B) = P(B|A) × P(A) ÷ P(B)\nIn plain English: start with what you believed before (prior), update it based on how likely the new evidence would be if A were true. Bayesian thinking is the foundation of good investment analysis — you have a thesis, new data arrives, and you update accordingly rather than clinging to your original view.",
        "**Hypothesis testing: is this result real or lucky?** Suppose a fund manager claims to have skill. Over 5 years, she beat the market by 3% annually. Is that skill, or luck? Hypothesis testing is the statistical tool to answer this.\n1. **Null hypothesis (H₀)**: The manager has no skill — the 3% is random\n2. **Alternative hypothesis (H₁)**: The manager genuinely has skill\n3. Set a significance level α (usually 5%) — the maximum acceptable probability of falsely rejecting H₀\n4. Calculate whether the observed result is likely enough to have occurred by chance\n5 years of data is actually far too short to determine skill with confidence — you'd need 20+ years to be statistically certain.",
        "**Type I and Type II errors — two ways to be wrong.** In hypothesis testing there are two errors:\n• **Type I (false positive)**: Concluding the manager has skill when they got lucky. Probability = α (your significance level). Too lenient and you hire lucky charlatans.\n• **Type II (false negative)**: Concluding the manager is lucky when they actually have skill. Probability = β. Too strict and you fire genuinely talented managers.\nReducing one type of error increases the other. In finance, Type I errors (believing in false skill) tend to be more costly — you're paying for alpha that isn't there.",
        "**P-value: 'how surprising is this result?'** The p-value answers: 'If the null hypothesis were true, how likely would we be to observe a result this extreme or more extreme?' A p-value of 0.03 means: 'If there were truly no skill, we'd see this result only 3% of the time by chance.' Since 3% < 5% (our threshold), we reject the null — we conclude the manager likely has skill. Lower p-value = stronger evidence against the null hypothesis."
      ],
      keyPoints: [
        "Expected Value = probability-weighted sum of outcomes — the long-run average of a repeated bet",
        "Hypothesis testing: Type I error = false positive (believing luck is skill); Type II = false negative",
        "P-value < significance level (e.g. 5%) → reject the null hypothesis"
      ]
    }
  ],
  quiz: [
    {
      id: "quant-q1",
      question: "What is the future value of $2,000 invested for 3 years at 6% annual interest, compounded annually?",
      options: ["$2,360", "$2,382", "$2,400", "$2,520"],
      correct: 1,
      explanation: "FV = 2,000 × (1.06)³ = 2,000 × 1.191016 = $2,382.03. The power of compounding adds interest on interest each year."
    },
    {
      id: "quant-q2",
      question: "A perpetuity pays $120 per year. If the discount rate is 8%, what is its present value?",
      options: ["$960", "$1,200", "$1,500", "$1,440"],
      correct: 2,
      explanation: "PV of perpetuity = PMT / r = $120 / 0.08 = $1,500. This is the present value of an infinite stream of $120 annual payments."
    },
    {
      id: "quant-q3",
      question: "A fund has a mean annual return of 12% and standard deviation of 8%. Its coefficient of variation is:",
      options: ["0.67", "1.5", "0.96", "96%"],
      correct: 0,
      explanation: "CV = σ / mean = 8% / 12% = 0.667. CV measures risk per unit of return, allowing comparison between investments with different return levels."
    },
    {
      id: "quant-q4",
      question: "A return distribution has negative skewness. This means:",
      options: [
        "There are more frequent small losses",
        "The mean is less than the median, with a long left tail",
        "Returns are symmetric around the mean",
        "The distribution has thin tails"
      ],
      correct: 1,
      explanation: "Negative (left) skew means the distribution has a longer left tail. The mean is pulled below the median by extreme negative values. Most equity return series exhibit negative skewness — crashes are more extreme than booms."
    },
    {
      id: "quant-q5",
      question: "The stated annual interest rate is 10%, compounded quarterly. The Effective Annual Rate (EAR) is:",
      options: ["10.00%", "10.25%", "10.38%", "10.47%"],
      correct: 2,
      explanation: "EAR = (1 + 0.10/4)⁴ - 1 = (1.025)⁴ - 1 = 1.1038 - 1 = 10.38%. Quarterly compounding means interest earns interest 4 times per year."
    },
    {
      id: "quant-q6",
      question: "An analyst rejects the null hypothesis when it is actually true. This is:",
      options: ["A correct decision", "A Type II error", "A Type I error", "A p-value error"],
      correct: 2,
      explanation: "A Type I error (also called a 'false positive') occurs when you reject a true null hypothesis. The probability of this equals the significance level (α). A Type II error is failing to reject a false null hypothesis."
    }
  ],
  flashcards: [
    { id: "quant-f1", front: "Future Value Formula", back: "FV = PV × (1 + r)ⁿ\nWhere r = interest rate per period, n = number of periods\nCompounding: interest earns interest — the effect grows exponentially over time" },
    { id: "quant-f2", front: "Present Value Formula", back: "PV = FV / (1 + r)ⁿ\n'Discounting' future cash flows back to today\nHigher discount rate = lower present value" },
    { id: "quant-f3", front: "PV of a Perpetuity", back: "PV = PMT / r\nExample: $100/year at 5% → PV = $100/0.05 = $2,000\nAlso the basis of dividend-based stock valuation" },
    { id: "quant-f4", front: "Effective Annual Rate (EAR)", back: "EAR = (1 + stated rate/m)ᵐ - 1\nWhere m = compounding periods per year\nAlways ≥ stated rate; use EAR to compare loan products fairly" },
    { id: "quant-f5", front: "Standard Deviation & the 68-95-99.7 Rule", back: "Within 1σ: ~68% of outcomes\nWithin 2σ: ~95% of outcomes\nWithin 3σ: ~99.7% of outcomes\nHigher σ = more volatility = more risk" },
    { id: "quant-f6", front: "Leptokurtic Distribution", back: "Excess kurtosis > 0 → fat tails\nMore extreme events than normal distribution predicts\nFinancial returns are typically leptokurtic — crashes and rallies happen more often than models suggest" }
  ]
};
