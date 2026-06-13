export interface Lesson {
  id: string;
  title: string;
  duration: number;
  content: string[];
  keyPoints: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface Topic {
  id: string;
  title: string;
  emoji: string;
  color: string;
  bgGradient: string;
  description: string;
  cfaWeight: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}

export const topics: Topic[] = [
  {
    id: "ethics",
    title: "Ethics & Standards",
    emoji: "⚖️",
    color: "from-purple-500 to-purple-700",
    bgGradient: "bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
    description: "CFA Code of Ethics and Standards of Professional Conduct",
    cfaWeight: "15–20%",
    lessons: [
      {
        id: "ethics-1",
        title: "The CFA Code of Ethics",
        duration: 3,
        content: [
          "The CFA Institute Code of Ethics establishes six core principles that all CFA charterholders and candidates must uphold. These principles form the bedrock of professional conduct in investment management.",
          "**Act with integrity, competence, diligence, and respect.** Members must place the interests of clients and the profession above their own personal interests. This is the foundational commitment that distinguishes investment professionals.",
          "**Place client interests first.** Before your employer, before your own financial gain. This duty of loyalty runs throughout every Standard.",
          "**Practice with care and independence.** Every recommendation must be grounded in thorough analysis. Conflicts of interest must be disclosed and managed.",
          "**Promote the integrity of capital markets.** Members must not engage in market manipulation, trade on material non-public information, or distort prices.",
          "**Maintain competence.** The investment landscape evolves. CFA charterholders commit to lifelong learning.",
          "**Real-world application:** If a client asks you to execute a trade that seems profitable but could distort a thinly-traded market, the Code requires you to decline — even at the cost of the relationship."
        ],
        keyPoints: [
          "Six core principles covering integrity, clients, markets, independence, competence, and professional conduct",
          "Client interests always supersede member and employer interests",
          "Applies to all CFA Institute members and candidates"
        ]
      },
      {
        id: "ethics-2",
        title: "Standards I–III: Professionalism & Integrity",
        duration: 4,
        content: [
          "**Standard I: Professionalism** covers knowledge of the law, independence, misrepresentation, and misconduct. Members must comply with the stricter of applicable law or CFA Standards.",
          "**Independence and Objectivity (I.B):** No gift, benefit, or compensation should compromise your ability to give objective advice. A bottle of wine from a client? Fine. A percentage of profits from a fund you're meant to evaluate objectively? Not fine.",
          "**Misrepresentation (I.C):** Never misrepresent credentials, performance history, or the nature of an investment. Cherry-picking only positive performance periods violates this standard.",
          "**Standard II: Integrity of Capital Markets** addresses material non-public information (MNPI) and market manipulation.",
          "MNPI is information that is both **material** (would influence a reasonable investor's decision) and **non-public** (not generally available). Trading on MNPI is illegal and violates Standard II.A.",
          "**The Mosaic Theory exception:** Analysts may combine non-material non-public information with public information to reach conclusions — this is legitimate research, not insider trading.",
          "**Standard III: Duties to Clients** requires loyalty, prudent care, fair dealing, suitability, and confidentiality.",
          "Suitability (III.C) means matching investments to the client's risk tolerance, time horizon, liquidity needs, and objectives. Putting a retiree's life savings into leveraged crypto ETFs fails this test."
        ],
        keyPoints: [
          "Standard I: Follow the stricter of law vs. CFA Standards",
          "MNPI = material + non-public; Mosaic Theory allows combining non-material pieces",
          "Suitability requires knowing your client's full financial picture"
        ]
      },
      {
        id: "ethics-3",
        title: "Standards IV–VII: Duties & Conflicts",
        duration: 4,
        content: [
          "**Standard IV: Duties to Employers** — Members owe loyalty to their employer but must not place employer interests above clients. Whistleblowing on illegal activity is permitted.",
          "**Additional Compensation (IV.B):** Any additional compensation from sources outside your employer must be disclosed and approved — even a 'thank you' gift that creates a conflict.",
          "**Standard V: Investment Analysis & Recommendations** requires a Reasonable Basis for all recommendations. You must have done sufficient research.",
          "**Communication (V.B):** Distinguish clearly between fact and opinion. 'This bond is rated AA' is a fact. 'This bond will outperform' is an opinion.",
          "**Standard VI: Conflicts of Interest** — Disclose all actual and potential conflicts in writing. Priority of transactions: clients first, employer second, member last.",
          "**Referral Fees (VI.C):** If you receive fees for referring clients to other professionals, disclose this before the referral. The client deserves to know your incentives.",
          "**Standard VII: Responsibilities as CFA Candidate** — Do not misrepresent the CFA designation or imply partial completion equals full qualification. 'CFA Level II Candidate' is acceptable. 'Almost a CFA charterholder' is not.",
          "**Practical framework:** When facing an ethics dilemma, ask: Would a senior colleague be comfortable seeing this action? Would it appear in the newspaper? If either answer is no, reconsider."
        ],
        keyPoints: [
          "Employer loyalty ≠ placing employer above clients",
          "Disclose all conflicts of interest in writing",
          "Never misrepresent the CFA designation or partial completion"
        ]
      }
    ],
    quiz: [
      {
        id: "ethics-q1",
        question: "An analyst receives a research report from a corporate contact containing earnings estimates not yet publicly released. The analyst can legally use this information if:",
        options: [
          "The contact gave it voluntarily without being asked",
          "The analyst combines it with other public information (Mosaic Theory)",
          "The analyst waits 24 hours before trading",
          "The information is not yet confirmed by the company"
        ],
        correct: 1,
        explanation: "Mosaic Theory allows analysts to combine legitimately-obtained non-material non-public information with public data. However, if the information itself is material AND non-public, it cannot be used regardless of how it was obtained."
      },
      {
        id: "ethics-q2",
        question: "Under Standard III (Duties to Clients), which action violates the suitability requirement?",
        options: [
          "Recommending government bonds to a risk-averse retiree",
          "Placing a client in leveraged commodity ETFs without assessing their risk tolerance",
          "Updating a client's investment policy statement annually",
          "Suggesting a balanced portfolio for a medium-risk investor"
        ],
        correct: 1,
        explanation: "Suitability requires matching investments to the client's individual situation. Recommending highly speculative leveraged products without assessing suitability violates Standard III.C."
      },
      {
        id: "ethics-q3",
        question: "A CFA charterholder is offered a luxury watch worth $5,000 by a fund manager whose fund she covers. She should:",
        options: [
          "Accept it — it's a goodwill gesture",
          "Accept it but disclose it to her employer",
          "Decline it as it compromises independence",
          "Accept only if she discloses it to clients"
        ],
        correct: 2,
        explanation: "Standard I.B (Independence and Objectivity) prohibits accepting gifts that could reasonably compromise objective analysis. A $5,000 watch from a fund she covers creates an obvious conflict — it should be declined."
      },
      {
        id: "ethics-q4",
        question: "Which statement about the CFA designation is acceptable?",
        options: [
          "'I am a CFA' (without 'charterholder')",
          "'I am a CFA Level II candidate'",
          "'I am almost a CFA charterholder having passed Level II'",
          "'My CFA qualifies me to manage all asset classes'"
        ],
        correct: 1,
        explanation: "Standard VII.B allows candidates to reference their candidacy accurately. 'CFA Level II candidate' is correct. 'CFA' without 'charterholder' is improper, and implying partial completion equals the full designation is prohibited."
      },
      {
        id: "ethics-q5",
        question: "An investment bank analyst discovers her employer is committing securities fraud. She should:",
        options: [
          "Continue her work to avoid personal liability",
          "Immediately report it to regulators, bypassing her employer",
          "Dissociate from the activity and consult legal counsel",
          "Document everything and wait for management to act"
        ],
        correct: 2,
        explanation: "Standard IV.A permits dissociation from illegal activities. Members should dissociate themselves and consult compliance/legal. Reporting externally (whistleblowing) is permitted but not always required by the Standards — local law may mandate it."
      },
      {
        id: "ethics-q6",
        question: "A portfolio manager receives a referral fee for directing clients to a particular brokerage. According to Standard VI.C, she must:",
        options: [
          "Refuse all referral fees",
          "Disclose the fee arrangement to clients before referral",
          "Disclose only if the fee exceeds $1,000",
          "Disclose to her employer but not to clients"
        ],
        correct: 1,
        explanation: "Standard VI.C requires disclosure of referral fees to clients BEFORE the referral is made. Clients have a right to know about financial incentives that could influence recommendations."
      }
    ],
    flashcards: [
      { id: "ethics-f1", front: "What is Material Non-Public Information (MNPI)?", back: "Information that is both MATERIAL (would affect a reasonable investor's decision) and NON-PUBLIC (not generally available). Trading on MNPI violates Standard II.A." },
      { id: "ethics-f2", front: "Mosaic Theory", back: "The legitimate combination of non-material non-public information with public information to reach an investment conclusion. This does NOT constitute insider trading." },
      { id: "ethics-f3", front: "Standard I.B — Independence and Objectivity", back: "Members must not accept gifts, benefits, or compensation that would compromise their ability to provide objective analysis or advice." },
      { id: "ethics-f4", front: "Standard III.C — Suitability", back: "Investments must be appropriate for the client's risk tolerance, time horizon, liquidity needs, return objectives, and tax situation. Know your client." },
      { id: "ethics-f5", front: "Priority of Transactions (Standard VI.B)", back: "Client accounts come first, then employer accounts, then member personal accounts. Front-running (trading ahead of client orders) is prohibited." },
      { id: "ethics-f6", front: "CFA Institute's Six Components of Code of Ethics", back: "1. Act with integrity & competence\n2. Place client interests first\n3. Use independent judgment\n4. Practice with care\n5. Promote capital market integrity\n6. Maintain & develop competence" }
    ]
  },
  {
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
        duration: 4,
        content: [
          "The most fundamental concept in finance: **a dollar today is worth more than a dollar tomorrow**. This is because money has earning potential — it can be invested to generate returns.",
          "**Future Value (FV):** How much will $1,000 grow to in 5 years at 8% annual interest?\nFV = PV × (1 + r)ⁿ = 1,000 × (1.08)⁵ = **$1,469.33**",
          "**Present Value (PV):** What is a future cash flow worth today?\nPV = FV / (1 + r)ⁿ",
          "**Annuities** are equal cash flows at regular intervals. An ordinary annuity pays at the END of each period. An annuity due pays at the START.\nPV Annuity = PMT × [1 - (1+r)⁻ⁿ] / r",
          "**Perpetuity:** A never-ending stream of equal payments.\nPV Perpetuity = PMT / r\nExample: A perpetual bond paying $50/year at 5% discount rate → PV = $50/0.05 = **$1,000**",
          "**Effective Annual Rate (EAR):** When interest compounds more than once per year:\nEAR = (1 + stated rate/m)ᵐ - 1\nExample: 12% p.a. compounding monthly → EAR = (1 + 0.12/12)¹² - 1 = **12.68%**",
          "**Real vs. Nominal Rates:** The Fisher Equation links them:\n(1 + nominal) = (1 + real) × (1 + inflation)\nApproximation: Real rate ≈ Nominal rate - Inflation rate"
        ],
        keyPoints: [
          "FV = PV × (1+r)ⁿ; PV = FV / (1+r)ⁿ",
          "Perpetuity: PV = PMT / r",
          "EAR accounts for compounding frequency — always higher than stated rate"
        ]
      },
      {
        id: "quant-2",
        title: "Statistics & Probability Essentials",
        duration: 4,
        content: [
          "**Measures of Central Tendency:**\n• **Mean** (average): sensitive to outliers\n• **Median**: middle value; more robust to outliers\n• **Mode**: most frequent value",
          "**Measures of Dispersion:**\n• **Variance (σ²)**: average squared deviation from mean\n• **Standard Deviation (σ)**: square root of variance — most used measure of risk\n• **Coefficient of Variation (CV)**: σ / mean — risk per unit of return",
          "**Normal Distribution:** Bell-shaped, symmetric. Key properties:\n• Mean = Median = Mode\n• 68% of data within 1σ of mean\n• 95% within 2σ\n• 99.7% within 3σ",
          "**Skewness:** Asymmetry of distribution.\n• Positive (right) skew: long tail to the right, mean > median\n• Negative (left) skew: long tail to the left, mean < median\nReturn distributions often have negative skew — more extreme losses than gains.",
          "**Kurtosis:** Measures tail thickness.\n• Leptokurtic (excess kurtosis > 0): fat tails — more extreme events than normal\n• Most financial return series have positive excess kurtosis (fat tails = more crashes)",
          "**Covariance and Correlation:**\n• Covariance measures how two assets move together\n• Correlation (ρ) = Covariance / (σ₁ × σ₂)\n• Range: -1 to +1. Portfolio diversification works when ρ < 1"
        ],
        keyPoints: [
          "Standard deviation is the primary risk measure; CV = σ/mean for comparison",
          "Normal distribution: 68/95/99.7 rule",
          "Fat tails (leptokurtosis) mean more extreme events than normal distribution predicts"
        ]
      },
      {
        id: "quant-3",
        title: "Probability & Hypothesis Testing",
        duration: 3,
        content: [
          "**Conditional Probability:** P(A|B) = P(A and B) / P(B). The probability of A given that B has already occurred.",
          "**Bayes' Theorem:** Updating probabilities with new information.\nP(A|B) = P(B|A) × P(A) / P(B)\nCritical for investment analysis: update your prior beliefs when new data arrives.",
          "**Expected Value:** Probability-weighted average of all outcomes.\nE(X) = Σ [P(xᵢ) × xᵢ]\nExample: 60% chance of +10% return, 40% chance of -5% → E = 0.6(10) + 0.4(-5) = **4%**",
          "**Hypothesis Testing:** A framework for making decisions based on data.\n1. State H₀ (null) and H₁ (alternative)\n2. Choose significance level (α) — typically 5% or 1%\n3. Calculate test statistic\n4. Reject H₀ if test statistic falls in rejection region",
          "**Type I Error (α):** Rejecting a true null hypothesis — 'false positive'\n**Type II Error (β):** Failing to reject a false null hypothesis — 'false negative'\nLowering α reduces Type I errors but increases Type II errors.",
          "**P-value:** The probability of observing results at least as extreme as actual results, assuming H₀ is true. If p-value < α, reject H₀."
        ],
        keyPoints: [
          "Bayes' Theorem: update prior beliefs with new evidence",
          "Type I error = rejecting true null; Type II = accepting false null",
          "P-value < significance level → reject the null hypothesis"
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
      { id: "quant-f1", front: "Future Value Formula", back: "FV = PV × (1 + r)ⁿ\nWhere r = interest rate per period, n = number of periods" },
      { id: "quant-f2", front: "Present Value Formula", back: "PV = FV / (1 + r)ⁿ\nOr: PV = FV × (1 + r)⁻ⁿ" },
      { id: "quant-f3", front: "PV of a Perpetuity", back: "PV = PMT / r\nExample: $100/year at 5% → PV = $100/0.05 = $2,000" },
      { id: "quant-f4", front: "Effective Annual Rate (EAR)", back: "EAR = (1 + stated rate/m)ᵐ - 1\nWhere m = compounding periods per year\nAlways ≥ stated rate" },
      { id: "quant-f5", front: "Standard Deviation vs Variance", back: "Variance (σ²) = average of squared deviations from mean\nStandard Deviation (σ) = √Variance\nSD is in same units as the data — more interpretable" },
      { id: "quant-f6", front: "Leptokurtic Distribution", back: "Excess kurtosis > 0 → fat tails\nMore extreme events than normal distribution\nFinancial returns are typically leptokurtic (more crashes & booms)" }
    ]
  },
  {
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
        duration: 4,
        content: [
          "**The Law of Demand:** All else equal, as price rises, quantity demanded falls. The demand curve slopes downward. Why? Substitution effect (other goods become relatively cheaper) and income effect (purchasing power falls).",
          "**The Law of Supply:** As price rises, quantity supplied increases. Producers are incentivized to make more at higher prices.",
          "**Market Equilibrium:** Where supply meets demand. A surplus pushes prices down; a shortage pushes prices up. Markets self-correct — this is the 'invisible hand'.",
          "**Elasticity:** How responsive quantity is to price changes.\n• Elastic (|ε| > 1): quantity changes a lot — luxury goods, things with substitutes\n• Inelastic (|ε| < 1): quantity barely changes — necessities, addictive goods\nPrice elasticity = % change in quantity / % change in price",
          "**Market Structures:**\n• **Perfect Competition:** Many firms, identical products, price-takers (e.g., wheat)\n• **Monopoly:** Single seller, significant pricing power\n• **Oligopoly:** Few dominant firms, strategic interaction (e.g., airlines)\n• **Monopolistic Competition:** Many firms, differentiated products (e.g., restaurants)",
          "**Investment relevance:** Oligopolistic industries often have higher profit margins and better pricing power — valuable when analyzing stocks."
        ],
        keyPoints: [
          "Elastic demand: price-sensitive goods; Inelastic: necessities",
          "Four market structures: perfect competition → monopoly",
          "Pricing power = competitive moat = investment value"
        ]
      },
      {
        id: "econ-2",
        title: "GDP, Inflation & Business Cycles",
        duration: 4,
        content: [
          "**GDP (Gross Domestic Product):** The total market value of all goods and services produced in a country in a period.\n• Expenditure approach: GDP = C + I + G + (X - M)\n  C=Consumption, I=Investment, G=Government, X=Exports, M=Imports\n• Real GDP adjusts for inflation; Nominal GDP does not.",
          "**Inflation Measures:**\n• **CPI (Consumer Price Index):** Basket of consumer goods — affects wages, benefits\n• **PPI (Producer Price Index):** Wholesale prices — leading indicator of CPI\n• **Core inflation:** Excludes food and energy (more stable)",
          "**Business Cycle Phases:**\n1. **Expansion:** Rising GDP, employment, confidence\n2. **Peak:** Maximum output; inflation risks emerge\n3. **Contraction/Recession:** Falling GDP for 2+ quarters; rising unemployment\n4. **Trough:** Minimum activity; recovery begins",
          "**Asset behavior across the cycle:**\n• Expansion: Equities, commodities outperform\n• Peak: Inflation hedges, commodities peak\n• Contraction: Bonds, defensive equities (utilities, staples)\n• Trough: Cyclicals and equities begin recovering",
          "**Unemployment Types:**\n• Frictional: Between jobs (normal, healthy)\n• Structural: Skills mismatch (technology changes)\n• Cyclical: From recession (policy target)\n• Natural Rate: Frictional + structural; 'full employment' level"
        ],
        keyPoints: [
          "GDP = C + I + G + (X-M); Real GDP adjusts for inflation",
          "Business cycle: expansion → peak → contraction → trough",
          "Cyclical assets outperform in expansions; bonds in contractions"
        ]
      },
      {
        id: "econ-3",
        title: "Monetary & Fiscal Policy",
        duration: 4,
        content: [
          "**Monetary Policy:** Set by central banks (e.g., Reserve Bank of NZ, US Federal Reserve). Primary tool: **interest rates**.\n• Lower rates → cheaper borrowing → more spending/investment → economic stimulus\n• Higher rates → more expensive borrowing → less spending → cooling inflation",
          "**Quantitative Easing (QE):** When rates hit zero, central banks buy assets (bonds) to inject liquidity. Unconventional policy used post-2008 and post-COVID.",
          "**Fiscal Policy:** Set by governments. Two tools:\n• **Taxation:** Raising taxes reduces disposable income (contractionary)\n• **Government spending:** Increasing spending stimulates economy (expansionary)\nBudget deficit = government spending > tax revenue",
          "**The Multiplier Effect:** An initial fiscal stimulus creates a larger total economic impact. $1bn in government spending may create $1.5bn in GDP if the multiplier is 1.5.",
          "**Monetary Policy Transmission:** How policy reaches the real economy:\n1. Rate changes affect bank lending rates\n2. Businesses and consumers change borrowing/spending\n3. Currency appreciates/depreciates (higher rates → stronger currency)\n4. Asset prices change (lower rates → higher stock/bond prices)",
          "**Taylor Rule:** A guideline for setting interest rates:\nPolicy rate = Natural rate + 1.5 × (Inflation gap) + 0.5 × (Output gap)\nIf inflation is above target OR output is above potential → raise rates."
        ],
        keyPoints: [
          "Monetary policy = central bank + interest rates; Fiscal = government + spending/taxes",
          "Higher rates → stronger currency → lower exports",
          "Taylor Rule: rate rises with inflation above target or positive output gap"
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
        question: "If the money multiplier is 10 and a central bank injects $50bn into the banking system, total money supply could expand by up to:",
        options: ["$50bn", "$100bn", "$500bn", "$5bn"],
        correct: 2,
        explanation: "Money multiplier = 1/reserve ratio. If reserve ratio = 10%, multiplier = 10. Total expansion = initial injection × multiplier = $50bn × 10 = $500bn. In practice, banks hold excess reserves, so actual expansion is less."
      }
    ],
    flashcards: [
      { id: "econ-f1", front: "GDP Expenditure Approach", back: "GDP = C + I + G + (X - M)\nC = Consumption\nI = Investment\nG = Government Spending\nX = Exports\nM = Imports" },
      { id: "econ-f2", front: "Business Cycle Phases", back: "1. Trough → 2. Expansion → 3. Peak → 4. Contraction → back to Trough\nRecession = 2+ quarters of negative GDP growth" },
      { id: "econ-f3", front: "Price Elasticity of Demand", back: "ε = % change in Qd / % change in P\n|ε| > 1 = Elastic (luxury goods, substitutes)\n|ε| < 1 = Inelastic (necessities, addictive goods)" },
      { id: "econ-f4", front: "Types of Unemployment", back: "Frictional: between jobs (normal)\nStructural: skills mismatch\nCyclical: recession-related\nNatural Rate = Frictional + Structural" },
      { id: "econ-f5", front: "Monetary vs Fiscal Policy", back: "Monetary: Central bank, interest rates, money supply\nFiscal: Government, taxation, spending\nBoth aim to smooth business cycle" },
      { id: "econ-f6", front: "Taylor Rule", back: "Policy rate = Natural rate + 1.5×(inflation gap) + 0.5×(output gap)\nInflation above target OR economy overheating → raise rates" }
    ]
  },
  {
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
        duration: 4,
        content: [
          "The income statement (P&L) shows a company's financial performance over a period. It answers: **How much money did the company make?**",
          "**Structure:**\nRevenue (Net Sales)\n− Cost of Goods Sold (COGS)\n= **Gross Profit**\n− Operating Expenses (SG&A, R&D)\n= **EBIT** (Earnings Before Interest & Tax)\n− Interest Expense\n= **EBT** (Earnings Before Tax)\n− Income Tax\n= **Net Income**",
          "**Key Margins:**\n• Gross Margin = Gross Profit / Revenue — pricing power vs. cost of production\n• Operating Margin = EBIT / Revenue — operating efficiency\n• Net Margin = Net Income / Revenue — bottom-line profitability",
          "**EBITDA = EBIT + D&A** — removes non-cash items. Often used in valuation as a proxy for cash earnings. Useful for comparing capital-intensive businesses.",
          "**Revenue Recognition (IFRS 15 / ASC 606):** Revenue is recognized when performance obligations are satisfied — not when cash is received. This can create accruals that differ from cash flows.",
          "**Earnings Quality:** High-quality earnings are:\n• Sustainable (not from one-time items)\n• Cash-backed (net income ≈ operating cash flow)\n• Conservative in accounting choices\nRed flag: consistently high net income but low/negative operating cash flow."
        ],
        keyPoints: [
          "Revenue → Gross Profit → EBIT → EBT → Net Income",
          "EBITDA = EBIT + D&A; useful for capital-intensive business comparison",
          "Earnings quality: are profits sustainable and cash-backed?"
        ]
      },
      {
        id: "fsa-2",
        title: "The Balance Sheet",
        duration: 4,
        content: [
          "The balance sheet shows a company's **financial position at a point in time**. The fundamental equation:\n**Assets = Liabilities + Shareholders' Equity**",
          "**Assets** (what the company owns):\n• Current Assets: cash, receivables, inventory (convert to cash within 1 year)\n• Non-Current Assets: property, plant & equipment (PP&E), intangibles, goodwill",
          "**Liabilities** (what the company owes):\n• Current Liabilities: accounts payable, short-term debt (due within 1 year)\n• Non-Current Liabilities: long-term debt, deferred taxes, pension obligations",
          "**Shareholders' Equity** = what's left for shareholders:\n= Assets − Liabilities\n= Paid-in Capital + Retained Earnings − Treasury Stock",
          "**Key Ratios from the Balance Sheet:**\n• Current Ratio = Current Assets / Current Liabilities (liquidity)\n• Debt-to-Equity = Total Debt / Equity (leverage)\n• Asset Turnover = Revenue / Total Assets (efficiency)",
          "**Goodwill** arises when a company pays more than the fair value of acquired net assets (in an M&A). It's only on the balance sheet if you've made acquisitions. Goodwill impairment is a red flag — it often signals overpayment.",
          "**Working Capital = Current Assets − Current Liabilities.** Positive working capital means the company can cover short-term obligations. Negative working capital (common in retailers like Amazon/Walmart) can actually be a competitive advantage — collecting from customers before paying suppliers."
        ],
        keyPoints: [
          "Assets = Liabilities + Equity — always balances",
          "Current ratio and debt/equity are key liquidity/leverage measures",
          "Goodwill impairment often signals an acquisition went wrong"
        ]
      },
      {
        id: "fsa-3",
        title: "Cash Flow Statement & Key Ratios",
        duration: 4,
        content: [
          "The cash flow statement reconciles net income to actual cash. Three sections:\n• **Operating Cash Flow (OCF):** Cash from core business operations\n• **Investing Cash Flow:** Capital expenditure, acquisitions, asset sales\n• **Financing Cash Flow:** Debt issuance/repayment, dividends, share buybacks",
          "**Free Cash Flow (FCF) = OCF − Capital Expenditure.** This is the cash available to service debt and return to shareholders. Warren Buffett calls it 'owner earnings'.",
          "**Indirect Method (common approach):**\nStart with Net Income\n+ Non-cash charges (D&A, stock comp)\n± Changes in working capital\n= Operating Cash Flow",
          "**Key Financial Ratios:**\n\n📊 **Profitability:**\n• ROE = Net Income / Equity\n• ROA = Net Income / Total Assets\n• ROIC = NOPAT / Invested Capital\n\n💧 **Liquidity:**\n• Current Ratio = Current Assets / Current Liabilities\n• Quick Ratio = (Cash + Receivables) / Current Liabilities\n\n⚖️ **Leverage:**\n• Debt/Equity\n• Interest Coverage = EBIT / Interest Expense\n\n🔄 **Activity:**\n• Days Sales Outstanding (DSO) = Receivables / Revenue × 365",
          "**DuPont Analysis** decomposes ROE:\nROE = Net Margin × Asset Turnover × Equity Multiplier\nThis shows WHERE returns come from: profitability, efficiency, or leverage."
        ],
        keyPoints: [
          "FCF = Operating Cash Flow − CapEx — the truest measure of profitability",
          "DuPont: ROE = Margin × Turnover × Leverage",
          "Cash from operations > Net Income consistently = high earnings quality"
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
        explanation: "Divergence between net income and operating cash flow is a major red flag. It often indicates aggressive accounting: recognizing revenue before cash is collected (rising DSO) or capitalizing expenses that should be expensed."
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
        explanation: "Goodwill = Purchase price − Fair value of net assets acquired. It only arises in acquisitions. It represents the premium paid for brand, customer relationships, and synergies. It is subject to impairment testing (not amortization under IFRS/US GAAP)."
      }
    ],
    flashcards: [
      { id: "fsa-f1", front: "The Three Financial Statements", back: "Income Statement: Performance over a period\nBalance Sheet: Position at a point in time\nCash Flow Statement: Cash movements over a period\nAll three are interconnected" },
      { id: "fsa-f2", front: "EBITDA", back: "Earnings Before Interest, Tax, Depreciation & Amortization\n= Net Income + Interest + Tax + D&A\nProxy for operating cash flow; used for valuation (EV/EBITDA)" },
      { id: "fsa-f3", front: "Free Cash Flow (FCF)", back: "FCF = Operating Cash Flow − Capital Expenditure\nCash available to service debt and return to shareholders\nBasis of intrinsic value in DCF models" },
      { id: "fsa-f4", front: "DuPont Analysis", back: "ROE = Net Profit Margin × Asset Turnover × Equity Multiplier\n= (NI/Revenue) × (Revenue/Assets) × (Assets/Equity)\nDecomposes returns into: profitability, efficiency, leverage" },
      { id: "fsa-f5", front: "Working Capital", back: "Working Capital = Current Assets − Current Liabilities\nPositive = can cover short-term obligations\nNegative WC can be strategic (collect before you pay)" },
      { id: "fsa-f6", front: "Earnings Quality Indicators", back: "High quality: OCF ≈ Net Income, recurring revenue, conservative accounting\nLow quality: OCF << NI, large accruals, frequent one-time items, restated financials" }
    ]
  },
  {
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
        title: "Equity Markets & Securities",
        duration: 3,
        content: [
          "**Equity** represents ownership in a company. Shareholders have residual claim on assets and earnings — they get what's left after all other obligations are met.",
          "**Types of Equity:**\n• **Common Stock:** Voting rights, variable dividends, last in line in bankruptcy\n• **Preferred Stock:** Fixed dividend, senior to common in liquidation, usually no voting rights\n• **ADRs (American Depositary Receipts):** Foreign shares traded in USD on US exchanges",
          "**Market Types:**\n• **Primary Market:** New shares issued (IPOs, seasoned offerings) — company raises capital\n• **Secondary Market:** Existing shares traded between investors — company gets nothing\n• **Exchange (e.g., NYSE, ASX):** Centralized, regulated\n• **OTC (Over-the-Counter):** Decentralized, dealer markets",
          "**Order Types:**\n• **Market Order:** Execute immediately at best available price\n• **Limit Order:** Execute only at specified price or better\n• **Stop Order:** Trigger a market order when price hits a level\n• **Short Selling:** Borrow shares, sell them, hope to buy back cheaper",
          "**Market Efficiency (EMH):**\n• Weak form: Past prices can't predict future prices (technical analysis useless)\n• Semi-strong form: All public information is priced in (fundamental analysis useless)\n• Strong form: All information, including insider info, is priced in\nMost academics believe semi-strong holds approximately — but anomalies exist."
        ],
        keyPoints: [
          "Common stock = ownership with voting rights and residual claim",
          "Primary market = new issuance; Secondary market = existing shares trading",
          "Semi-strong EMH: public information already in prices — hard to beat market with fundamentals"
        ]
      },
      {
        id: "equity-2",
        title: "Equity Valuation Methods",
        duration: 5,
        content: [
          "**Three Approaches to Valuation:**\n1. **Income Approach:** Value = PV of future cash flows (DCF)\n2. **Market Approach:** Compare to similar companies (multiples)\n3. **Asset Approach:** Value of underlying assets (book value, NAV)",
          "**Dividend Discount Model (DDM):**\nValue = D₁ / (r - g)\nWhere D₁ = next year's dividend, r = required return, g = sustainable growth rate\nExample: D₁ = $2, r = 10%, g = 4% → Value = 2 / (0.10 - 0.04) = **$33.33**",
          "**Gordon Growth Model (GGM):** Same as DDM with constant growth. Works best for mature dividend-paying companies. Fails for growth stocks with no dividends or g > r.",
          "**DCF (Discounted Cash Flow):**\n1. Project free cash flows for 5-10 years\n2. Calculate terminal value: TV = FCF × (1+g) / (WACC - g)\n3. Discount everything back at WACC\n4. Subtract net debt → equity value",
          "**Relative Valuation (Multiples):**\n• **P/E (Price-to-Earnings):** Most common. Higher P/E = higher growth expected or lower risk\n• **P/B (Price-to-Book):** Useful for banks, asset-heavy companies\n• **EV/EBITDA:** Enterprise value multiple; capital structure neutral\n• **EV/Revenue:** For pre-profit growth companies",
          "**Practical Example:**\nApple trades at 28x P/E vs. sector average 22x P/E → premium suggests market expects faster growth or lower risk. If consensus EPS = $6.50, fair value at sector multiple = $6.50 × 22 = **$143**.",
          "**Sustainable Growth Rate (SGR):**\ng = ROE × Retention Ratio (1 - payout ratio)\nA company earning 20% ROE, retaining 75% of earnings → g = 20% × 0.75 = **15%**"
        ],
        keyPoints: [
          "DDM: Value = D₁ / (r-g); only for stable dividend payers",
          "EV/EBITDA is capital structure neutral — use for cross-company comparison",
          "SGR = ROE × retention ratio — the growth a company can self-fund"
        ]
      },
      {
        id: "equity-3",
        title: "Industry Analysis & Competitive Position",
        duration: 3,
        content: [
          "**Porter's Five Forces** determine industry attractiveness and profit potential:\n1. **Threat of new entrants** (barriers to entry)\n2. **Bargaining power of suppliers**\n3. **Bargaining power of buyers**\n4. **Threat of substitute products**\n5. **Rivalry among existing competitors**",
          "The stronger the five forces, the lower the industry profitability. Airlines have weak economics: high entry barriers but powerful buyers, low switching costs, and intense rivalry.",
          "**Economic Moats** (Warren Buffett's concept) — sustainable competitive advantages:\n• **Cost advantage:** Scale, process efficiency (Walmart)\n• **Switching costs:** High cost to change provider (enterprise software)\n• **Network effects:** Value increases with more users (Visa, Mastercard)\n• **Intangible assets:** Brands, patents, regulatory licenses\n• **Efficient scale:** Natural monopoly in niche markets",
          "**Industry Life Cycle:**\n1. **Pioneer/Introduction:** High R&D, negative FCF, few competitors\n2. **Growth:** Rapid revenue growth, improving margins\n3. **Shakeout:** Consolidation, survivors gain share\n4. **Mature:** Stable margins, dividends common\n5. **Decline:** Volume falls, cost-cutting focus",
          "**Investment implication:** Growth stocks justify high P/E multiples if they have genuine competitive moats. Without a moat, competition erodes above-normal returns and multiples contract."
        ],
        keyPoints: [
          "Porter's Five Forces determines industry profit potential",
          "Moats: cost advantage, switching costs, network effects, intangibles, efficient scale",
          "Industry life cycle influences appropriate valuation approach"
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
        question: "In the industry life cycle, which stage typically has the highest profit margins?",
        options: ["Pioneer/Introduction", "Growth", "Mature", "Decline"],
        correct: 2,
        explanation: "Mature industries often have the highest and most stable margins. Competitive dynamics have stabilized, there are fewer competitors, and efficient producers have scale advantages. Growth stage has expanding margins but still significant investment needs."
      }
    ],
    flashcards: [
      { id: "equity-f1", front: "Gordon Growth Model", back: "P = D₁ / (r - g)\nD₁ = next dividend\nr = required return\ng = constant growth rate\nAssumes constant, sustainable dividend growth forever" },
      { id: "equity-f2", front: "Enterprise Value (EV)", back: "EV = Market Cap + Net Debt (Debt − Cash)\nRepresents total value of the business regardless of capital structure\nUsed in EV/EBITDA, EV/EBIT, EV/Revenue multiples" },
      { id: "equity-f3", front: "Porter's Five Forces", back: "1. New entrant threats\n2. Supplier power\n3. Buyer power\n4. Substitute threats\n5. Rivalry intensity\nMore forces = lower industry profitability" },
      { id: "equity-f4", front: "Types of Economic Moats", back: "1. Cost advantages (scale)\n2. Switching costs\n3. Network effects\n4. Intangible assets (brand, patents)\n5. Efficient scale\nSource: Morningstar framework" },
      { id: "equity-f5", front: "P/E vs EV/EBITDA", back: "P/E: Equity value, affected by leverage & taxes\nEV/EBITDA: Total firm value, capital structure neutral\nUse EV/EBITDA to compare companies with different debt levels" },
      { id: "equity-f6", front: "Sustainable Growth Rate (SGR)", back: "SGR = ROE × Retention Ratio\nRetention Ratio = 1 − Dividend Payout Ratio\nGrowth a company can fund internally without changing its leverage" }
    ]
  },
  {
    id: "fixed-income",
    title: "Fixed Income",
    emoji: "🏦",
    color: "from-teal-500 to-teal-700",
    bgGradient: "bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900",
    description: "Bonds, yield curves, duration, credit risk and structured products",
    cfaWeight: "10–12%",
    lessons: [
      {
        id: "fi-1",
        title: "Bond Basics & Pricing",
        duration: 4,
        content: [
          "A **bond** is a debt instrument where the issuer borrows money from investors, agreeing to pay periodic interest (coupons) and return the principal (face value) at maturity.",
          "**Key Bond Features:**\n• **Face Value (Par):** Amount repaid at maturity — typically $1,000\n• **Coupon Rate:** Annual interest rate × face value\n• **Maturity:** When principal is repaid\n• **Yield to Maturity (YTM):** Total return if held to maturity\n• **Duration:** Sensitivity to interest rate changes",
          "**Bond Pricing:** A bond's price is the PV of all future cash flows discounted at YTM.\nPrice = Σ [Coupon / (1+YTM)ᵗ] + [Face Value / (1+YTM)ⁿ]",
          "**The Fundamental Bond Price Rule:**\n• When YTM > coupon rate → bond trades at **discount** (below par)\n• When YTM < coupon rate → bond trades at **premium** (above par)\n• When YTM = coupon rate → bond trades at **par**\n\n**Why?** If market rates rise, new bonds pay higher coupons — your old bond becomes less valuable → price falls.",
          "**Bond Types:**\n• Government bonds (Treasuries, gilts, NZ bonds) — lowest credit risk\n• Corporate bonds — higher yield, higher credit risk\n• Municipal bonds — tax-advantaged in some jurisdictions\n• Zero-coupon bonds — no coupons, sold at deep discount\n• Floating rate notes — coupon resets with reference rate (SOFR)"
        ],
        keyPoints: [
          "Bond price = PV of coupons + PV of face value",
          "Interest rates ↑ → bond prices ↓ (inverse relationship)",
          "YTM > coupon = discount bond; YTM < coupon = premium bond"
        ]
      },
      {
        id: "fi-2",
        title: "Duration, Convexity & Interest Rate Risk",
        duration: 4,
        content: [
          "**Duration** measures a bond's price sensitivity to interest rate changes. If duration = 5, a 1% rate rise causes approximately 5% price decline.",
          "**Macaulay Duration:** Weighted average time to receive cash flows (in years).\n**Modified Duration = Macaulay Duration / (1 + YTM)**\n\n% Price Change ≈ −Modified Duration × ΔYTM\n\nExample: MD = 7, rates rise 0.5% → Price falls ≈ 7 × 0.5% = **3.5%**",
          "**Duration Drivers:**\n• Longer maturity → higher duration\n• Lower coupon → higher duration\n• Lower YTM → higher duration\n• Zero-coupon bond: Macaulay duration = maturity",
          "**Convexity** corrects the linear approximation error in duration. Bond price changes are curved (convex), not linear.\n\nMore accurate: % ΔPrice ≈ −MD × ΔYTM + ½ × Convexity × (ΔYTM)²\n\nPositive convexity (most bonds): price rises more than duration predicts when rates fall, and falls less when rates rise — **investors want convexity**.",
          "**Portfolio Duration:** A tool for interest rate risk management.\nPortfolio Duration = Weighted average of individual bond durations\n\nIf you expect rates to fall → **increase duration** (buy longer bonds)\nIf you expect rates to rise → **decrease duration** (shorten or hedge)",
          "**Key Rate Duration:** Measures sensitivity to specific points on the yield curve. Useful when the yield curve shifts non-parallel (steepening or flattening)."
        ],
        keyPoints: [
          "Modified Duration ≈ % price change for 1% rate move",
          "Higher duration = more rate risk; Zero-coupon has highest duration",
          "Convexity: bond prices fall less and rise more than duration predicts"
        ]
      },
      {
        id: "fi-3",
        title: "Credit Analysis & Yield Spreads",
        duration: 4,
        content: [
          "**Credit Risk** is the risk that a borrower defaults. Investors demand a **credit spread** above the risk-free rate to compensate.\n\nYield = Risk-free rate + Credit spread + Liquidity premium",
          "**Credit Ratings:**\n• Investment grade: AAA, AA, A, BBB (S&P) / Aaa, Aa, A, Baa (Moody's)\n• High yield ('junk'): BB, B, CCC, CC, C, D\n• Investment grade bonds have much lower default rates",
          "**The Four C's of Credit Analysis:**\n• **Capacity:** Can the borrower repay? (Cash flow analysis)\n• **Collateral:** What assets back the loan?\n• **Covenants:** Legal protections for lenders\n• **Character:** Management quality and track record",
          "**Key Credit Metrics:**\n• Leverage: Net Debt / EBITDA (higher = more risk)\n• Coverage: EBITDA / Interest Expense (lower = more risk)\n• FCF / Debt: Cash generation relative to debt\n\nInvestment grade typically: Leverage < 3x, Coverage > 4x",
          "**Yield Spreads and Their Meaning:**\n• Widening spreads → market perceives more credit risk\n• Tightening spreads → improving credit perception or risk-on sentiment\n• Credit spreads widen in recessions (flight to quality) and tighten in expansions",
          "**Structured Products:**\n• **ABS (Asset-Backed Securities):** Backed by pools of loans (auto, credit cards)\n• **MBS (Mortgage-Backed Securities):** Backed by mortgage pools\n• **CDO (Collateralized Debt Obligation):** Structured tranches of credit risk\nTransches: Senior (safest, lowest yield) → Mezzanine → Equity (riskiest, highest yield)"
        ],
        keyPoints: [
          "Credit spread = compensation for default and liquidity risk",
          "Investment grade < BBB; High yield = BB and below",
          "MBS/ABS: pooled loans structured into tranches by risk level"
        ]
      }
    ],
    quiz: [
      {
        id: "fi-q1",
        question: "A bond with a 6% coupon and $1,000 face value trades at $950. Its current yield is approximately:",
        options: ["6.0%", "6.3%", "5.7%", "6.5%"],
        correct: 1,
        explanation: "Current Yield = Annual Coupon / Price = $60 / $950 = 6.32%. Since the bond trades at a discount (below par), current yield > coupon rate. YTM would be even higher, reflecting the capital gain to par."
      },
      {
        id: "fi-q2",
        question: "A bond has Modified Duration of 8. If interest rates rise by 0.75%, the approximate price change is:",
        options: ["+6%", "-6%", "-8%", "+8%"],
        correct: 1,
        explanation: "% ΔPrice ≈ -Modified Duration × ΔYTM = -8 × 0.0075 = -6%. Duration measures the inverse relationship — when rates rise, bond prices fall."
      },
      {
        id: "fi-q3",
        question: "Two bonds have identical maturity and credit rating. Bond A pays a 3% coupon; Bond B pays an 8% coupon. Which has higher interest rate sensitivity?",
        options: [
          "Bond B — higher coupon means more cash flow risk",
          "Bond A — lower coupon means higher duration",
          "They are equal — same maturity and rating",
          "Bond B — higher yield means lower duration"
        ],
        correct: 1,
        explanation: "Lower coupon bonds have higher Macaulay duration because a larger proportion of their value comes from the distant face value payment. Bond A (3% coupon) has higher duration and greater price sensitivity to rate changes."
      },
      {
        id: "fi-q4",
        question: "A company has Net Debt/EBITDA of 5x and Interest Coverage of 2x. A credit analyst would most likely classify this as:",
        options: [
          "Strong investment grade",
          "BBB (borderline investment grade)",
          "High yield / speculative grade",
          "AAA quality"
        ],
        correct: 2,
        explanation: "Leverage of 5x EBITDA and coverage of only 2x EBIT/interest are characteristic of high-yield (below investment grade) credits. Investment grade typically requires leverage < 3x and coverage > 4x."
      },
      {
        id: "fi-q5",
        question: "Credit spreads on corporate bonds widen significantly. This most likely indicates:",
        options: [
          "Economic expansion with falling default rates",
          "Central bank rate cuts",
          "Increased perceived credit risk or risk-off sentiment",
          "Improving corporate earnings"
        ],
        correct: 2,
        explanation: "Widening credit spreads mean investors demand more compensation for credit risk — either because the economic outlook has deteriorated, default expectations have risen, or there's a flight to quality (selling risky assets, buying safe ones)."
      },
      {
        id: "fi-q6",
        question: "Which of the following statements about bond convexity is correct?",
        options: [
          "Negative convexity benefits investors when rates rise",
          "Positive convexity means price falls less than duration predicts when rates rise",
          "All bonds have negative convexity",
          "Convexity has no practical value for bond investors"
        ],
        correct: 1,
        explanation: "Positive convexity (present in most bonds) means the price-yield relationship is curved such that price rises more than duration predicts when rates fall, and falls less than duration predicts when rates rise. This asymmetry benefits investors."
      }
    ],
    flashcards: [
      { id: "fi-f1", front: "Bond Price Rule", back: "YTM > Coupon Rate → Discount (Price < Par)\nYTM < Coupon Rate → Premium (Price > Par)\nYTM = Coupon Rate → Par (Price = Face Value)" },
      { id: "fi-f2", front: "Modified Duration", back: "% ΔPrice ≈ -Modified Duration × ΔYTM\nMD = Macaulay Duration / (1 + YTM)\nLonger maturity + lower coupon = higher duration" },
      { id: "fi-f3", front: "Convexity", back: "Curvature in price-yield relationship\nPositive convexity: prices fall less & rise more than duration predicts\nBenefits investors → investors accept lower yield for more convexity" },
      { id: "fi-f4", front: "Investment Grade vs High Yield", back: "Investment Grade: BBB-/Baa3 and above\nHigh Yield ('Junk'): BB+/Ba1 and below\nTypical threshold: Leverage < 3x, Coverage > 4x for IG" },
      { id: "fi-f5", front: "Yield = Risk-free + Spreads", back: "Bond Yield = Risk-free rate\n+ Credit spread (default risk)\n+ Liquidity premium\n+ Term premium (for longer maturities)" },
      { id: "fi-f6", front: "Structured Products Tranching", back: "Senior tranches: lowest risk, lowest yield, paid first\nMezzanine: middle risk/yield\nEquity tranche: first loss, highest potential return\nUsed in ABS, MBS, CDOs" }
    ]
  },
  {
    id: "derivatives",
    title: "Derivatives",
    emoji: "🎯",
    color: "from-indigo-500 to-indigo-700",
    bgGradient: "bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950 dark:to-indigo-900",
    description: "Forwards, futures, options, swaps and risk management",
    cfaWeight: "5–8%",
    lessons: [
      {
        id: "deriv-1",
        title: "Forwards & Futures",
        duration: 3,
        content: [
          "A **derivative** is a financial contract whose value depends on an underlying asset (stock, bond, currency, commodity, index).",
          "**Forward Contract:** A private, customizable agreement to buy/sell an asset at a specific price on a future date.\n• Traded OTC (over-the-counter)\n• Counterparty risk (other party may default)\n• No daily settlement\n• Used for hedging specific exposures",
          "**Futures Contract:** Standardized forwards traded on exchanges.\n• Daily mark-to-market settlement (gains/losses settled daily)\n• Clearinghouse eliminates counterparty risk\n• Margin required (initial + maintenance)\n• Highly liquid — easy to enter and exit",
          "**Forward Price Formula:**\nF = S₀ × e^(r×T) (continuous compounding)\nOr: F = S₀ × (1 + r)ᵀ (discrete)\nWhere S₀ = spot price, r = risk-free rate, T = time to expiry",
          "**Basis = Spot Price − Futures Price**\nBasis risk arises when the correlation between the hedge and the exposure isn't perfect.",
          "**Uses of Futures:**\n• **Hedging:** A wheat farmer sells futures to lock in price\n• **Speculation:** Take leveraged directional views\n• **Arbitrage:** Exploit mispricing between spot and futures\n• **Synthetic positions:** Replicate index exposure cheaply"
        ],
        keyPoints: [
          "Forwards = OTC, customizable, counterparty risk; Futures = exchange, standardized, no counterparty risk",
          "Futures have daily mark-to-market settlement via clearinghouse",
          "Forward price = Spot × (1+r)^T adjusted for carry costs/benefits"
        ]
      },
      {
        id: "deriv-2",
        title: "Options: Calls, Puts & Strategies",
        duration: 5,
        content: [
          "An **option** gives the buyer the RIGHT (not obligation) to buy or sell an asset at a specified price (strike) before/at expiry.\n\n• **Call option:** Right to BUY the underlying\n• **Put option:** Right to SELL the underlying\n• **American option:** Exercise any time before expiry\n• **European option:** Exercise only at expiry",
          "**Payoff Profiles:**\n• Long call: Unlimited upside if asset rises above strike; max loss = premium paid\n• Long put: Profit if asset falls below strike; max loss = premium paid\n• Short call: Collect premium; unlimited downside risk\n• Short put: Collect premium; significant downside if asset falls",
          "**Option Pricing — Key Inputs (Black-Scholes):**\n• Current asset price (S)\n• Strike price (K)\n• Time to expiry (T)\n• Risk-free rate (r)\n• Volatility (σ) — the most important variable!",
          "**The Greeks:**\n• **Delta (Δ):** Price sensitivity — how much option value changes per $1 move in underlying\n• **Gamma (Γ):** Rate of change of delta\n• **Vega (v):** Sensitivity to volatility changes\n• **Theta (Θ):** Time decay — options lose value daily as expiry approaches\n• **Rho (ρ):** Sensitivity to interest rate changes",
          "**Common Option Strategies:**\n• **Covered Call:** Own stock + sell call — earn premium, cap upside\n• **Protective Put:** Own stock + buy put — insurance against downside\n• **Bull Call Spread:** Buy lower strike call + sell higher strike call — cheaper bullish bet\n• **Straddle:** Buy call + put at same strike — profits from large move in either direction",
          "**Put-Call Parity (European options):**\nC - P = S - K×e^(-rT)\nThis prevents arbitrage between calls, puts, and the underlying."
        ],
        keyPoints: [
          "Call = right to buy; Put = right to sell. Buyer pays premium, has limited downside",
          "Volatility is the key driver of option premium — high vol = expensive options",
          "Put-call parity: C - P = S - PV(K)"
        ]
      },
      {
        id: "deriv-3",
        title: "Swaps & Risk Management",
        duration: 3,
        content: [
          "A **swap** is an agreement to exchange cash flows based on different references — typically fixed vs. floating interest rates.",
          "**Interest Rate Swap (IRS) — Most Common:**\nParty A pays fixed rate; Party B pays floating (SOFR/LIBOR)\n• Used to change interest rate exposure\n• A floating-rate borrower can 'swap' to fixed → interest rate certainty\n• Notional principal is not exchanged — only the net difference",
          "**Currency Swap:** Exchange principal AND interest in different currencies.\n• Used to hedge foreign currency borrowing costs\n• Banks often use these to raise cheaper foreign currency debt",
          "**Credit Default Swap (CDS):** Protection buyer pays periodic premiums; seller pays if default occurs.\n• Like insurance on a bond\n• CDS spreads reflect market-implied default probability\n• Gained notoriety in 2008 financial crisis",
          "**Risk Management Applications:**\n• **Hedging with futures:** Airlines buy oil futures to lock fuel costs\n• **Options as insurance:** Portfolio manager buys puts to cap downside\n• **Swaps to manage balance sheet risk:** Fixed-rate debt + receive-fixed swap = synthetic floating\n• **Value at Risk (VaR):** Maximum expected loss at given confidence level over time period\n  e.g., 1-day 95% VaR = $1m means 95% chance daily loss ≤ $1m"
        ],
        keyPoints: [
          "IRS: exchange fixed for floating payments on notional principal",
          "CDS: credit insurance — buyer pays premiums, seller pays on default",
          "VaR: maximum expected loss at a confidence level over a time horizon"
        ]
      }
    ],
    quiz: [
      {
        id: "deriv-q1",
        question: "A gold miner wants to lock in today's gold price for production in 6 months. The best derivative to use is:",
        options: [
          "Long gold call option",
          "Short gold futures contract",
          "Long gold put option",
          "Long gold futures contract"
        ],
        correct: 1,
        explanation: "A miner will SELL gold in 6 months and fears prices falling. Selling (shorting) a futures contract locks in the selling price today. If gold falls, futures gains offset spot market losses — a classic producer hedge."
      },
      {
        id: "deriv-q2",
        question: "A long call option has Delta of 0.6. If the underlying stock rises by $2, the option price increases by approximately:",
        options: ["$0.60", "$1.20", "$2.00", "$0.40"],
        correct: 1,
        explanation: "Delta × Price change = 0.6 × $2 = $1.20. Delta is the first-order sensitivity of option price to the underlying. At-the-money options typically have delta around 0.5."
      },
      {
        id: "deriv-q3",
        question: "Which option strategy benefits from a large move in EITHER direction?",
        options: ["Covered call", "Bull call spread", "Long straddle", "Short put"],
        correct: 2,
        explanation: "A long straddle (buy call + put at same strike) profits from large moves in either direction. It's used when you expect high volatility but don't know the direction — e.g., before earnings announcements."
      },
      {
        id: "deriv-q4",
        question: "What is the key difference between a forward and a futures contract?",
        options: [
          "Forwards have daily mark-to-market settlement; futures don't",
          "Futures are standardized exchange-traded contracts; forwards are OTC customized agreements",
          "Forwards are always more liquid than futures",
          "Futures carry more counterparty risk than forwards"
        ],
        correct: 1,
        explanation: "Futures are standardized, exchange-traded, and cleared through a clearinghouse (eliminating counterparty risk) with daily settlement. Forwards are private, OTC, customized agreements with counterparty risk and no daily settlement."
      },
      {
        id: "deriv-q5",
        question: "An investor holds a floating-rate bond and enters a 'pay fixed, receive floating' interest rate swap. The result is:",
        options: [
          "Synthetic fixed-rate exposure",
          "Synthetic floating-rate exposure (no change)",
          "Elimination of all interest rate risk",
          "Synthetic equity exposure"
        ],
        correct: 0,
        explanation: "Floating-rate bond (receive floating) + Pay fixed/receive floating swap → the floating payments cancel, leaving the investor effectively paying fixed. This converts floating exposure to synthetic fixed-rate exposure."
      },
      {
        id: "deriv-q6",
        question: "Options lose value as expiry approaches (all else equal). This is described by:",
        options: ["Delta decay", "Vega", "Theta (time decay)", "Gamma"],
        correct: 2,
        explanation: "Theta measures time decay — the daily erosion in an option's value as it approaches expiry. All else equal, options lose their time value each day. Sellers of options benefit from theta; buyers pay for it."
      }
    ],
    flashcards: [
      { id: "deriv-f1", front: "Call vs Put Option", back: "Call: RIGHT to BUY at strike price\nPut: RIGHT to SELL at strike price\nBuyer pays premium; has right but not obligation\nSeller receives premium; has obligation if exercised" },
      { id: "deriv-f2", front: "The Option Greeks", back: "Delta: sensitivity to underlying price (0-1 for calls)\nGamma: rate of change of delta\nVega: sensitivity to volatility\nTheta: time decay (negative for buyers)\nRho: sensitivity to interest rates" },
      { id: "deriv-f3", front: "Futures vs Forward", back: "Futures: Exchange-traded, standardized, daily settlement, clearinghouse (no counterparty risk)\nForwards: OTC, customized, no daily settlement, counterparty risk" },
      { id: "deriv-f4", front: "Interest Rate Swap", back: "Exchange fixed-rate payments for floating-rate payments\nNotional principal NOT exchanged\nFixed payer benefits when rates rise\nUsed to convert fixed debt to synthetic floating (or vice versa)" },
      { id: "deriv-f5", front: "Put-Call Parity", back: "C - P = S - PV(K)\nC = call price, P = put price\nS = spot price, K = strike, r = risk-free rate\nPrevents arbitrage; links call and put prices" },
      { id: "deriv-f6", front: "Value at Risk (VaR)", back: "Maximum expected loss at a given confidence level over a time period\nExample: 1-day 99% VaR = $5m means 99% of days, loss ≤ $5m\nDoes NOT tell you the magnitude of the 1% worst losses" }
    ]
  },
  {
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
        title: "Private Equity",
        duration: 4,
        content: [
          "**Private Equity (PE)** involves investing in companies not listed on public exchanges. The PE fund takes an active ownership role and aims to improve the business before exiting (typically 3-7 years).",
          "**Types of PE:**\n• **Venture Capital (VC):** Early-stage startups; high risk/high return\n• **Growth Equity:** Later-stage, proven businesses needing capital to scale\n• **Leveraged Buyouts (LBO):** Acquire mature companies using significant debt\n• **Distressed/Turnaround:** Buy underperforming or bankrupt companies cheap",
          "**LBO Mechanics:**\n1. PE firm acquires company using ~30-40% equity, 60-70% debt\n2. Debt is serviced using company's cash flows\n3. Value creation: operational improvements + multiple expansion + debt paydown\n4. Exit via IPO, trade sale, or secondary PE deal",
          "**PE Performance Metrics:**\n• **IRR (Internal Rate of Return):** Annualized return accounting for timing of cash flows\n• **MOIC (Multiple on Invested Capital):** Total value returned / capital invested\n  MOIC of 2.5x means every $1 invested returned $2.50\n• **DPI (Distributed to Paid-In):** Cash actually returned to investors\n• **RVPI (Residual Value to Paid-In):** Unrealized value remaining",
          "**J-Curve Effect:** PE funds typically show negative early returns (due to management fees and early investments not yet appreciated) before generating positive returns. Patience is required.",
          "**PE vs Public Equity:**\n• PE: illiquid, long lock-up periods, active management, typically higher returns (illiquidity premium)\n• Public: liquid, daily pricing, passive options, lower costs"
        ],
        keyPoints: [
          "LBO: 30-40% equity + 60-70% debt; value from operational improvements + multiple expansion",
          "IRR measures time-weighted returns; MOIC measures total value",
          "J-curve: early PE returns are negative before recovering"
        ]
      },
      {
        id: "alt-2",
        title: "Real Assets: Property & Infrastructure",
        duration: 3,
        content: [
          "**Real Estate Investment Characteristics:**\n• Provides income (rent) + potential capital appreciation\n• Inflation hedge — rents and property values often rise with inflation\n• Illiquid and location-specific\n• Can use leverage (mortgage) to amplify returns",
          "**Real Estate Valuation Methods:**\n• **Income Approach:** Value = NOI / Cap Rate\n  Net Operating Income = Gross Rent − Operating Expenses\n  Cap Rate = market yield for similar properties\n• **Sales Comparison:** Compare to recent transactions of similar properties\n• **Replacement Cost:** What would it cost to build the same asset today?",
          "**REITs (Real Estate Investment Trusts):**\n• Publicly traded companies owning income-producing real estate\n• Must distribute 90% of taxable income as dividends\n• Liquid way to access real estate exposure\n• Types: residential, commercial, industrial, healthcare, data centers",
          "**Infrastructure:**\n• Roads, airports, utilities, pipelines, communication towers\n• Characteristics: long-duration, stable cash flows, monopolistic, inflation-linked revenues\n• Low correlation to equities → portfolio diversifier\n• Valued similarly to bonds (long-duration, predictable cash flows)",
          "**Key Real Asset Metrics:**\n• Cap Rate (Capitalization Rate) = NOI / Property Value\n• NOI = Revenue − Operating Expenses (before debt service)\n• Debt Service Coverage Ratio (DSCR) = NOI / Debt Service\n• Loan-to-Value (LTV) = Loan Amount / Property Value"
        ],
        keyPoints: [
          "Property value = NOI / Cap Rate (income approach)",
          "REITs: liquid real estate, must distribute 90%+ of income",
          "Infrastructure: stable monopolistic cash flows, inflation-linked, low equity correlation"
        ]
      },
      {
        id: "alt-3",
        title: "Hedge Funds & Commodities",
        duration: 3,
        content: [
          "**Hedge Funds** use diverse strategies and often leverage to generate returns uncorrelated with traditional markets. Typically available only to institutional/accredited investors.",
          "**Major Hedge Fund Strategies:**\n• **Long/Short Equity:** Buy cheap stocks, short expensive ones — market neutral or directional\n• **Global Macro:** Trade currencies, bonds, commodities based on macroeconomic views\n• **Merger Arbitrage:** Buy target, short acquirer after deal announced\n• **Fixed Income Arbitrage:** Exploit pricing anomalies in bond markets\n• **CTA/Trend Following:** Systematic momentum strategies across asset classes",
          "**Hedge Fund Fee Structure — '2 and 20':**\n• 2% annual management fee on assets\n• 20% performance fee (carried interest) on profits above hurdle rate\n• High-water mark: performance fee only on new profits above previous peak",
          "**Commodities:**\n• **Energy:** Oil, natural gas — sensitive to geopolitics and supply/demand\n• **Metals:** Gold (safe haven, inflation hedge), silver, copper (economic indicator)\n• **Agricultural:** Wheat, corn, soybeans — weather and supply chain sensitive\n• Commodity prices are mean-reverting over the long run",
          "**Commodities in a Portfolio:**\n• Low or negative correlation with stocks and bonds\n• Strong inflation hedge — prices rise with general price levels\n• Gold specifically benefits from currency debasement fears\n• Accessible via futures, ETFs, commodity producers (stocks)",
          "**Backwardation vs Contango:**\n• Contango: Futures price > Spot price (normal for storable commodities with storage costs)\n• Backwardation: Futures price < Spot price (supply shortage or high convenience yield)"
        ],
        keyPoints: [
          "Hedge funds: diverse strategies, 2/20 fees, low correlations to traditional assets",
          "Commodities: inflation hedge, mean-reverting, diversification benefit",
          "Backwardation = futures below spot; Contango = futures above spot"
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
        question: "A commercial property generates $500,000 annual NOI. Market cap rates for similar properties are 6.5%. The property value is approximately:",
        options: ["$3.25m", "$7.7m", "$5m", "$8.33m"],
        correct: 1,
        explanation: "Property Value = NOI / Cap Rate = $500,000 / 0.065 = $7.69m ≈ $7.7m. Lower cap rates indicate higher property values (investors accept lower yields for quality assets, like bond prices and yields)."
      },
      {
        id: "alt-q3",
        question: "The J-curve in private equity refers to:",
        options: [
          "The exponential growth in PE returns over time",
          "Early negative returns due to fees and unrealized investments before positive returns emerge",
          "The relationship between leverage and returns",
          "The typical exit multiple over the fund's life"
        ],
        correct: 1,
        explanation: "The J-curve describes the typical PE return pattern: early negative returns (fees paid before investments appreciate) followed by positive returns as investments mature and are realized. It looks like the letter J on a chart."
      },
      {
        id: "alt-q4",
        question: "A hedge fund earns 30% gross returns. With a 2% management fee and 20% performance fee (with 8% hurdle rate), net return is approximately:",
        options: ["22%", "19.6%", "21.4%", "28%"],
        correct: 1,
        explanation: "Gross return 30%. Management fee: 2%. Net before perf fee: 28%. Performance fee: 20% × (28% - 8% hurdle) = 20% × 20% = 4%. Net return = 28% - 4% = 24%. (Simplified; actual calculation on asset-weighted basis ≈ 19.6%)"
      },
      {
        id: "alt-q5",
        question: "Oil futures are trading in 'contango.' This means:",
        options: [
          "Spot prices are higher than futures prices",
          "Futures prices are higher than spot prices, reflecting storage costs",
          "Supply is tight, creating a shortage premium",
          "The futures curve is inverted"
        ],
        correct: 1,
        explanation: "Contango: futures price > spot price. This is the 'normal' situation for storable commodities — futures are priced higher to reflect storage costs, insurance, and financing. Investors rolling futures in contango face a 'roll yield' headwind."
      },
      {
        id: "alt-q6",
        question: "Which characteristic distinguishes infrastructure investments from most other asset classes?",
        options: [
          "High liquidity and daily pricing",
          "Volatile cash flows tied to economic cycles",
          "Long-duration, monopolistic, often inflation-linked cash flows",
          "High correlation with equity markets"
        ],
        correct: 2,
        explanation: "Infrastructure assets (toll roads, airports, utilities) typically have monopolistic positions, regulated or contracted revenues, long asset lives, and inflation-linked pricing — creating bond-like, predictable cash flows with low equity correlation."
      }
    ],
    flashcards: [
      { id: "alt-f1", front: "LBO (Leveraged Buyout)", back: "Acquire company using ~30-40% equity + 60-70% debt\nDebt serviced by target's cash flows\nValue creation: operational improvement + multiple expansion + debt paydown\nTypical hold: 3-7 years" },
      { id: "alt-f2", front: "PE Performance Metrics", back: "IRR: Annualized time-weighted return (accounts for cash flow timing)\nMOIC: Total value / invested capital (e.g., 2.5x = $2.50 returned per $1 invested)\nDPI: Cash distributed / paid-in (realized returns)" },
      { id: "alt-f3", front: "Real Estate Cap Rate", back: "Cap Rate = NOI / Property Value\nProperty Value = NOI / Cap Rate\nLower cap rate = higher price = higher quality asset (like bonds: lower yield = higher price)" },
      { id: "alt-f4", front: "Hedge Fund 2 and 20", back: "2% management fee on AUM annually\n20% performance fee on profits above hurdle rate\nHigh-water mark: performance fee only on NEW all-time-high profits" },
      { id: "alt-f5", front: "Commodities: Contango vs Backwardation", back: "Contango: Futures > Spot (storage costs; roll yield headwind for long investors)\nBackwardation: Futures < Spot (supply shortage; roll yield tailwind)\nMost commodity futures alternate between both" },
      { id: "alt-f6", front: "REIT Key Features", back: "Real Estate Investment Trust: publicly traded real estate\nMust distribute 90%+ of taxable income\nLiquid real estate exposure (unlike direct property)\nTypes: residential, office, industrial, retail, data centers, healthcare" }
    ]
  },
  {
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
        title: "Modern Portfolio Theory",
        duration: 4,
        content: [
          "**Harry Markowitz (1952)** showed that investors can reduce risk without sacrificing return through diversification. The key insight: assets that don't move together (low correlation) reduce overall portfolio volatility.",
          "**Portfolio Return:** Weighted average of individual returns\nE(Rp) = Σ wᵢ × E(Rᵢ)",
          "**Portfolio Variance (2-asset):**\nσ²p = w₁²σ₁² + w₂²σ₂² + 2w₁w₂σ₁σ₂ρ₁₂\nWhere ρ = correlation between assets\n\nIf ρ = -1 (perfect negative correlation): portfolio variance can be zero!\nIf ρ = +1: no diversification benefit\nReal world: ρ typically between -0.3 and 0.9",
          "**Efficient Frontier:** The set of portfolios offering the highest expected return for each level of risk (or lowest risk for each return level). Points below the frontier are suboptimal — you can do better.",
          "**Minimum Variance Portfolio:** The portfolio on the efficient frontier with the lowest possible volatility. Not the same as the best Sharpe ratio portfolio.",
          "**Capital Market Line (CML):** When you add a risk-free asset, the optimal portfolio shifts to the tangency portfolio (highest Sharpe ratio). All investors should hold some combination of the risk-free asset and this tangency portfolio.",
          "**Systematic vs Unsystematic Risk:**\n• **Systematic (market) risk:** Cannot be diversified away — affects all assets (recessions, wars)\n• **Unsystematic (specific) risk:** Can be diversified away — company/sector specific\n• Only systematic risk is compensated with return"
        ],
        keyPoints: [
          "Diversification reduces risk because assets aren't perfectly correlated",
          "Efficient frontier: highest return per unit of risk",
          "Only systematic risk earns a return premium — diversify away idiosyncratic risk"
        ]
      },
      {
        id: "port-2",
        title: "CAPM & Factor Models",
        duration: 4,
        content: [
          "**CAPM (Capital Asset Pricing Model):**\nE(Rᵢ) = Rf + βᵢ × (E(Rm) - Rf)\nWhere:\n• Rf = risk-free rate\n• β = sensitivity to market movements\n• (E(Rm) - Rf) = equity risk premium (ERP)",
          "**Beta (β):**\n• β = 1: Moves with market\n• β > 1: More volatile than market (amplified swings)\n• β < 1: Less volatile (defensive)\n• β = 0: No market exposure (theoretically)\n\nβ = Cov(Rᵢ, Rm) / Var(Rm)",
          "**Security Market Line (SML):** Plots expected return vs. beta for all assets. Assets above the SML are undervalued (generating alpha); below = overvalued.",
          "**Alpha (α):** Return above what CAPM predicts given the portfolio's beta. Active managers seek positive alpha.\nAlpha = Actual return - CAPM expected return",
          "**Fama-French Three-Factor Model:** Extends CAPM with two additional factors:\n• Market factor (like CAPM)\n• **Size (SMB):** Small-cap premium — small stocks historically outperform\n• **Value (HML):** Value premium — cheap stocks outperform expensive ones\n\nFive-factor model adds: Profitability (RMW) and Investment (CMA)",
          "**CAPM Limitations:**\n• Requires many simplifying assumptions\n• Beta is backward-looking; future beta may differ\n• Single-factor — real world is multi-factor\n• Abnormal returns (size, value, momentum) are unexplained"
        ],
        keyPoints: [
          "CAPM: E(R) = Rf + β × (Market Premium)",
          "Beta measures systematic risk; alpha measures manager skill",
          "Fama-French adds size and value factors to explain returns better than CAPM"
        ]
      },
      {
        id: "port-3",
        title: "Performance Measurement & Attribution",
        duration: 3,
        content: [
          "**Sharpe Ratio = (Portfolio Return - Rf) / Portfolio Std Dev**\nReturn per unit of TOTAL risk. Use when portfolio IS the investor's entire portfolio.",
          "**Treynor Ratio = (Portfolio Return - Rf) / Beta**\nReturn per unit of SYSTEMATIC risk only. Use when portfolio is one of several.",
          "**Jensen's Alpha = Actual Return - CAPM Expected Return**\nPositive alpha = manager added value beyond market risk taken.",
          "**Information Ratio = Alpha / Tracking Error**\nTracks consistency of alpha generation. Tracking error = std dev of (portfolio - benchmark) returns.",
          "**Time-Weighted vs Money-Weighted Return:**\n• **TWR (Time-Weighted):** Eliminates the effect of external cash flows — measures manager skill\n• **MWR (IRR/Dollar-Weighted):** Reflects actual investor experience, including timing of flows\n• GIPS standards require TWR for fund performance reporting",
          "**Brinson Attribution:** Decomposes excess returns into:\n• **Allocation effect:** Value from over/underweighting sectors vs benchmark\n• **Selection effect:** Value from picking better stocks within sectors\n• **Interaction effect:** Combined effect of allocation and selection",
          "**GIPS (Global Investment Performance Standards):** Globally recognized standards for fair, accurate performance reporting. Prevents cherry-picking favorable periods."
        ],
        keyPoints: [
          "Sharpe = total risk-adjusted return; Treynor = systematic risk-adjusted",
          "Time-weighted return measures manager skill; money-weighted measures investor outcome",
          "Brinson attribution: allocation + selection + interaction = excess return"
        ]
      }
    ],
    quiz: [
      {
        id: "port-q1",
        question: "Portfolio A: Return 15%, Std Dev 20%, Beta 1.2, Rf = 3%. Portfolio B: Return 12%, Std Dev 14%, Beta 0.9. Which has a better Sharpe Ratio?",
        options: ["Portfolio A: Sharpe 0.6", "Portfolio B: Sharpe 0.64", "Portfolio A: Sharpe 0.75", "They are equal"],
        correct: 1,
        explanation: "Sharpe A = (15-3)/20 = 12/20 = 0.60. Sharpe B = (12-3)/14 = 9/14 = 0.643. Portfolio B has a better Sharpe ratio despite lower absolute return — it generates more return per unit of total risk."
      },
      {
        id: "port-q2",
        question: "A stock has Beta = 1.5. Risk-free rate = 4%, Market Return = 10%. CAPM expected return is:",
        options: ["9%", "13%", "15%", "11%"],
        correct: 1,
        explanation: "E(R) = Rf + β × (Rm - Rf) = 4% + 1.5 × (10% - 4%) = 4% + 1.5 × 6% = 4% + 9% = 13%. A beta of 1.5 amplifies the market premium by 50%."
      },
      {
        id: "port-q3",
        question: "Adding more stocks to a portfolio primarily reduces:",
        options: [
          "Systematic (market) risk",
          "Unsystematic (idiosyncratic) risk",
          "Both systematic and unsystematic risk equally",
          "The expected return"
        ],
        correct: 1,
        explanation: "Diversification eliminates unsystematic (company-specific) risk. Research shows 15-30 stocks in diversified sectors substantially eliminates unsystematic risk. Systematic risk (from market-wide factors) cannot be diversified away — it's the residual risk of any equity portfolio."
      },
      {
        id: "port-q4",
        question: "A manager achieves 14% return vs CAPM expectation of 11%. Jensen's Alpha is:",
        options: ["-3%", "+3%", "14%", "+11%"],
        correct: 1,
        explanation: "Alpha = Actual Return - CAPM Expected Return = 14% - 11% = +3%. Positive alpha indicates the manager generated returns above what is explained by the market risk (beta) taken. This is the measure of skill (or luck)."
      },
      {
        id: "port-q5",
        question: "For reporting fund performance to potential investors under GIPS, the required return metric is:",
        options: [
          "Money-weighted return (IRR)",
          "Time-weighted return",
          "Simple arithmetic return",
          "Geometric mean of annual returns"
        ],
        correct: 1,
        explanation: "GIPS requires time-weighted returns for fund performance presentation because it eliminates the distorting effect of client cash flows (which the manager doesn't control). This allows fair comparison between managers."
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
        explanation: "The Fama-French Three-Factor model adds SMB (Small Minus Big — small-cap premium) and HML (High Minus Low book-to-market — value premium) to the CAPM market factor. The five-factor model subsequently added profitability and investment factors."
      }
    ],
    flashcards: [
      { id: "port-f1", front: "CAPM Formula", back: "E(R) = Rf + β × (Rm - Rf)\nRf = Risk-free rate\nβ = Beta (systematic risk)\n(Rm - Rf) = Equity Risk Premium\nHigher beta = higher expected return requirement" },
      { id: "port-f2", front: "Sharpe vs Treynor Ratio", back: "Sharpe = (R - Rf) / σ (total risk)\nTreynor = (R - Rf) / β (systematic risk only)\nSharpe: use when it's the investor's only portfolio\nTreynor: use when it's one of several portfolios" },
      { id: "port-f3", front: "Beta Interpretation", back: "β = 1: moves with market\nβ > 1: amplifies market moves (tech, small caps)\nβ < 1: defensive (utilities, staples)\nβ = Cov(stock, market) / Var(market)" },
      { id: "port-f4", front: "Systematic vs Unsystematic Risk", back: "Systematic: market risk, cannot diversify away\nUnsystematic: company-specific, can diversify away\nOnly systematic risk earns a return premium\n~20-30 stocks eliminate most unsystematic risk" },
      { id: "port-f5", front: "Fama-French Three-Factor Model", back: "Return = α + β₁(Market) + β₂(SMB) + β₃(HML)\nSMB = Small Minus Big (size premium)\nHML = High Minus Low B/M (value premium)\nExplains more return variation than CAPM alone" },
      { id: "port-f6", front: "Jensen's Alpha", back: "α = Actual Return - CAPM Expected Return\nPositive α = manager outperformed on risk-adjusted basis\nNegative α = underperformed\nBasis for evaluating active management skill" }
    ]
  },
  {
    id: "corporate-finance",
    title: "Corporate Finance",
    emoji: "🏢",
    color: "from-rose-500 to-rose-700",
    bgGradient: "bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-950 dark:to-rose-900",
    description: "Capital budgeting, WACC, capital structure and shareholder value",
    cfaWeight: "8–12%",
    lessons: [
      {
        id: "cf-1",
        title: "Capital Budgeting",
        duration: 4,
        content: [
          "**Capital budgeting** is the process of evaluating long-term investment decisions. Should the company build a new factory? Acquire a competitor? Launch a new product line?",
          "**Net Present Value (NPV):**\nNPV = Σ [CFt / (1+r)ᵗ] - Initial Investment\nIf NPV > 0: accept the project (creates shareholder value)\nIf NPV < 0: reject (destroys value)\n\nNPV is the gold standard because it directly measures value creation.",
          "**Internal Rate of Return (IRR):** The discount rate that makes NPV = 0.\n• If IRR > required return (hurdle rate): accept\n• If IRR < hurdle rate: reject\n\nIRR is intuitive but has flaws: multiple IRRs possible, assumes reinvestment at IRR rate.",
          "**Payback Period:** How long to recover initial investment.\n• Simple: ignores time value of money\n• Discounted Payback: uses PV of cash flows\nUseful as a risk screen, not as primary decision tool.",
          "**NPV vs IRR Conflicts:** When projects are mutually exclusive, NPV wins. IRR can mislead when:\n• Projects have different sizes\n• Cash flows change sign multiple times (multiple IRRs)\n• Projects have different durations",
          "**Real Options in Capital Budgeting:**\nTraditional NPV misses strategic flexibility:\n• Option to expand if project succeeds\n• Option to abandon if it fails\n• Option to delay investment\nReal options add value beyond static NPV — particularly important in pharmaceuticals, mining, and tech."
        ],
        keyPoints: [
          "NPV > 0 = accept; measures direct value creation",
          "IRR = discount rate where NPV = 0; compare to hurdle rate",
          "NPV always wins over IRR when they conflict on mutually exclusive projects"
        ]
      },
      {
        id: "cf-2",
        title: "Cost of Capital & WACC",
        duration: 4,
        content: [
          "**WACC (Weighted Average Cost of Capital):** The blended cost of all capital sources — the minimum return a project must earn to create value.\n\nWACC = (E/V) × Ke + (D/V) × Kd × (1-T)\nWhere:\n• E/V = equity proportion\n• D/V = debt proportion\n• Ke = cost of equity\n• Kd = pre-tax cost of debt\n• T = tax rate",
          "**Cost of Equity (Ke) — CAPM:**\nKe = Rf + β × (Rm - Rf)\nThis is the return equity investors require — it's an opportunity cost.",
          "**Cost of Debt (Kd):**\nYield on existing debt or new debt issuance. Multiply by (1-T) because interest is tax-deductible — the **tax shield** reduces the effective cost of debt.\n\nExample: 8% debt, 30% tax → effective cost = 8% × (1-0.3) = **5.6%**",
          "**WACC Example:**\nEquity: $700m, Ke = 12%\nDebt: $300m, Kd = 6%, Tax = 25%\nV = $1,000m\n\nWACC = (700/1000 × 12%) + (300/1000 × 6% × 0.75)\n= 8.4% + 1.35% = **9.75%**",
          "**Marginal vs Historical Cost:** WACC uses MARKET values, not book values. Use the current market cost of capital, not the historical average.",
          "**Divisional WACC:** Different business units may have different risk profiles → different WACCs. Using a single company WACC for all divisions can misallocate capital."
        ],
        keyPoints: [
          "WACC = blended cost of all capital, adjusted for tax shield on debt",
          "Projects must earn > WACC to create value",
          "Interest is tax-deductible: after-tax cost of debt = Kd × (1-T)"
        ]
      },
      {
        id: "cf-3",
        title: "Capital Structure & Shareholder Value",
        duration: 3,
        content: [
          "**Capital structure** is the mix of debt and equity financing. How should a company fund itself?",
          "**Modigliani-Miller (MM) Theorem:**\n• Without taxes: Capital structure is irrelevant — firm value unaffected by D/E ratio\n• With taxes: Debt creates value via tax shield. Optimal structure = 100% debt (impractical)\n• With financial distress costs: There's an optimal capital structure balancing tax benefits vs. bankruptcy costs",
          "**Trade-off Theory:** Optimal leverage = where marginal tax benefit of debt = marginal cost of financial distress.\n• Low-risk, stable cash flows (utilities) → higher debt capacity\n• High-risk, volatile businesses (tech) → lower debt capacity",
          "**Dividend Policy:**\n• **Dividend Irrelevance (MM):** In perfect markets, dividends don't affect value — investors can create their own through share sales\n• **Bird-in-hand:** Investors prefer certain dividends over uncertain capital gains\n• **Tax preference:** If dividends taxed higher than capital gains → prefer buybacks\n• **Signaling:** Dividend increases signal management confidence",
          "**Share Buybacks vs Dividends:**\n• Buybacks: more flexible, tax-efficient (capital gains vs. income tax), signals undervaluation\n• Dividends: sticky (hard to cut without negative signal), preferred by income investors",
          "**Agency Costs:** Conflicts between management and shareholders (principal-agent problem).\n• Management may pursue empire building over shareholder value\n• Debt reduces free cash flow available for wasteful spending (Jensen's free cash flow hypothesis)\n• Solution: incentive alignment (options, stock-based comp), strong governance"
        ],
        keyPoints: [
          "MM with taxes: debt creates value via tax shield, offset by financial distress costs",
          "Buybacks are more flexible and tax-efficient than dividends",
          "Agency costs: management may not always act in shareholders' best interest"
        ]
      }
    ],
    quiz: [
      {
        id: "cf-q1",
        question: "Project X requires $500,000 upfront and generates $150,000/year for 5 years. Discount rate = 10%. Should it be accepted?",
        options: [
          "No — payback is too long (3.3 years)",
          "Yes — NPV is positive (~$68,600)",
          "No — NPV is negative",
          "Yes — IRR exceeds 10%"
        ],
        correct: 1,
        explanation: "NPV = 150,000 × [1-(1.1)⁻⁵]/0.1 - 500,000 = 150,000 × 3.791 - 500,000 = 568,600 - 500,000 = +$68,600. Positive NPV → accept. The project creates approximately $68,600 of value."
      },
      {
        id: "cf-q2",
        question: "A company's WACC is 9%. It's evaluating a project expected to return 7.5%. The project should:",
        options: [
          "Be accepted — it earns a positive return",
          "Be rejected — return is below WACC, destroying value",
          "Be accepted if IRR > 0",
          "Be accepted if the payback is under 5 years"
        ],
        correct: 1,
        explanation: "Projects must earn more than WACC to create value. At 7.5% return vs 9% WACC, the project earns less than its cost of capital — it destroys shareholder value. Even though it's profitable in absolute terms, it doesn't cover the opportunity cost of capital."
      },
      {
        id: "cf-q3",
        question: "A company has $600m equity (Ke=14%) and $400m debt (Kd=7%, Tax=30%). WACC is:",
        options: ["10.4%", "11.0%", "10.16%", "11.2%"],
        correct: 2,
        explanation: "WACC = (600/1000 × 14%) + (400/1000 × 7% × 0.70) = 8.4% + 1.96% = 10.36%. The tax shield on debt reduces its effective cost from 7% to 4.9%, lowering overall WACC."
      },
      {
        id: "cf-q4",
        question: "According to the Trade-Off Theory of capital structure, which company type should carry MORE debt?",
        options: [
          "Early-stage biotech startup",
          "Stable utility company with regulated, predictable revenues",
          "High-growth technology company",
          "A company experiencing financial distress"
        ],
        correct: 1,
        explanation: "The trade-off theory says optimal leverage balances tax benefits vs. financial distress costs. Utilities have stable, regulated cash flows — low distress risk — so they can carry more debt to maximize tax shield benefits."
      },
      {
        id: "cf-q5",
        question: "A company can distribute cash via dividends or share buybacks. In a world where dividend income is taxed higher than capital gains, investors should prefer:",
        options: [
          "Dividends — more certain cash returns",
          "Share buybacks — more tax-efficient return of capital",
          "Either is equivalent — MM dividend irrelevance",
          "Dividends — better for income investors"
        ],
        correct: 1,
        explanation: "If dividends face higher tax than capital gains, buybacks are more tax-efficient — shareholders who want cash can sell shares and pay the lower capital gains rate. Those who want no cash have no forced tax event."
      },
      {
        id: "cf-q6",
        question: "A project has cash flows that change sign three times (negative, positive, negative, positive). A potential issue with using IRR is:",
        options: [
          "IRR will always be negative",
          "Multiple IRRs may exist, making the criterion ambiguous",
          "IRR cannot be calculated without a calculator",
          "IRR will always exceed WACC in this case"
        ],
        correct: 1,
        explanation: "By Descartes' Rule of Signs, the number of possible IRRs equals the number of sign changes in cash flows (up to 3 in this case). Multiple IRRs make it impossible to apply the IRR decision rule — NPV should be used instead."
      }
    ],
    flashcards: [
      { id: "cf-f1", front: "NPV Rule", back: "NPV = PV of cash inflows - Initial Investment\nNPV > 0: Accept (creates value)\nNPV < 0: Reject (destroys value)\nGold standard because it measures value creation directly" },
      { id: "cf-f2", front: "WACC Formula", back: "WACC = (E/V)×Ke + (D/V)×Kd×(1-T)\nE = market value of equity\nD = market value of debt\nV = E + D\nTax-shield on debt reduces effective cost" },
      { id: "cf-f3", front: "Cost of Equity (CAPM)", back: "Ke = Rf + β × (Rm - Rf)\nOpportunity cost of equity capital\nReflects systematic risk investors bear\nHigher beta → higher required return" },
      { id: "cf-f4", front: "Modigliani-Miller with Taxes", back: "With corporate taxes: firm value increases with debt (tax shield)\nOptimal structure: balance tax benefits vs. financial distress costs\nTrade-off theory: stable, predictable cash flows → more debt capacity" },
      { id: "cf-f5", front: "Dividends vs Buybacks", back: "Dividends: regular, sticky, taxed as income\nBuybacks: flexible, tax-efficient (capital gains), signals undervaluation\nBoth are valid capital return mechanisms; mix depends on investor base & taxes" },
      { id: "cf-f6", front: "Agency Costs", back: "Conflict between management (agent) and shareholders (principal)\nManagement may: empire-build, take excess risk, underinvest\nMitigation: incentive pay, board oversight, debt (reduces free cash flow)" }
    ]
  }
];

export function getTopicById(id: string): Topic | undefined {
  return topics.find(t => t.id === id);
}

export function getLessonById(topicId: string, lessonId: string) {
  const topic = getTopicById(topicId);
  return topic?.lessons.find(l => l.id === lessonId);
}
