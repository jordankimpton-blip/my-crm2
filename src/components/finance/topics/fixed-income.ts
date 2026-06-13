import type { Topic } from "../curriculum";

export const fixedIncomeTopic: Topic = {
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
      title: "What Is a Bond and How Is It Priced?",
      duration: 5,
      content: [
        "**Think of a bond as a formal IOU.** When a government or company needs to borrow money, instead of going to a bank they can issue bonds — essentially borrowing directly from investors. You lend them $1,000 today; they promise to pay you regular interest (the 'coupon') every 6 or 12 months, and return your $1,000 at the end (the 'maturity date'). Bonds are the backbone of the global financial system — the bond market is actually larger than the stock market.",
        "**The key terms every bond investor needs.**\n• **Face Value (Par)**: The amount repaid at maturity — typically $1,000 per bond\n• **Coupon Rate**: The annual interest rate applied to face value. A 5% coupon on $1,000 = $50/year\n• **Maturity**: When you get your principal back — could be 2 years or 30 years\n• **Yield to Maturity (YTM)**: The total annualised return if you hold the bond to maturity, accounting for both coupon payments AND any gain/loss from buying at a price different from face value\n• **Price**: What you pay in the market today — may be above or below $1,000",
        "**The golden rule: bond prices and yields move in opposite directions.** This is the single most important relationship in fixed income, and it confuses many beginners. Here's the intuition:\nImagine you own a bond paying 5%. Then market interest rates rise to 7%. New bonds now pay 7%. Your old 5% bond is less attractive — nobody wants it at full price. So the price of your bond falls until its effective yield equals 7%.\nConversely, if rates fall to 3%, your 5% bond is suddenly very attractive — its price rises.\n**Rate up → price down. Rate down → price up. Always.**",
        "**Bond pricing: the present value of all future cash flows.** A bond's fair price is simply the PV of every coupon payment plus the PV of the final principal repayment:\n**Price = Σ [Coupon ÷ (1+YTM)ᵗ] + [Face Value ÷ (1+YTM)ⁿ]**\nExample: $1,000 bond, 6% coupon, 3 years, YTM = 8%:\n• PV of coupons: $60/1.08 + $60/1.08² + $60/1.08³ = $55.56 + $51.44 + $47.63 = $154.63\n• PV of principal: $1,000/1.08³ = $793.83\n• **Price = $948.46** (below par because YTM > coupon — a discount bond)",
        "**Three types of price positions.**\n• **Discount bond**: Price < $1,000; YTM > coupon rate. You buy cheap and profit from the price rising to $1,000 at maturity.\n• **Premium bond**: Price > $1,000; YTM < coupon rate. You pay a premium for the high coupon, but the price gradually declines towards $1,000.\n• **Par bond**: Price = $1,000; YTM = coupon rate. No capital gain or loss — pure coupon income.\nAs a bond approaches maturity, its price pulls towards $1,000 regardless of where it started — this is called **pull to par**.",
        "**Types of bonds: a spectrum of risk.**\n• **Government bonds** (NZ Government Bonds, US Treasuries, UK Gilts): Lowest credit risk — governments can raise taxes or print money. The benchmark 'risk-free' rate.\n• **Corporate bonds**: Companies borrowing money. Higher yield than government bonds to compensate for credit risk. Quality varies enormously.\n• **Zero-coupon bonds**: No coupon payments — issued at a deep discount and redeemed at face value. The entire return is the price appreciation. Very sensitive to interest rates.\n• **Floating rate notes**: Coupon resets periodically based on a benchmark rate (e.g. SOFR + 1.5%). Less interest rate risk but return is variable.\n• **Inflation-linked bonds** (NZ Inflation Indexed Bonds): Principal adjusts with CPI — protects against inflation eroding real returns."
      ],
      keyPoints: [
        "Bond = IOU: regular coupon payments + face value at maturity",
        "Rates up → bond prices down; rates down → bond prices up — always the inverse relationship",
        "Discount bond: price < par (YTM > coupon); Premium bond: price > par (YTM < coupon)"
      ]
    },
    {
      id: "fi-2",
      title: "Duration, Convexity & Interest Rate Risk",
      duration: 5,
      content: [
        "**Duration: measuring interest rate sensitivity.** We know bond prices fall when rates rise — but by how much? That depends on duration. A bond with duration of 7 will lose approximately 7% of its value if interest rates rise by 1%. A bond with duration of 2 will lose only about 2%. Duration is the single most useful number for understanding a bond's risk profile.",
        "**Macaulay Duration: the intuitive definition.** Macaulay Duration is the weighted-average time until you receive the bond's cash flows. A 5-year bond paying high coupons has a Macaulay Duration of, say, 4.2 years — because you receive a lot of value early (coupon payments) and don't have to wait the full 5 years for most of your money. A zero-coupon bond has Macaulay Duration exactly equal to its maturity — all cash comes at the end.\n**Modified Duration = Macaulay Duration ÷ (1 + YTM)**\nThis is the practical risk measure.",
        "**Using Modified Duration to estimate price changes.**\n**% Price Change ≈ −Modified Duration × Change in Yield**\nExample: A bond has Modified Duration of 6. Yields rise by 0.5% (50 basis points):\nPrice change ≈ −6 × 0.005 = **−3%**\nIf the bond was worth $100,000, it's now worth approximately $97,000. This approximation works well for small rate changes; it becomes less accurate for large moves (that's where convexity comes in).",
        "**What drives duration? Four key rules.**\n1. **Longer maturity → higher duration**: A 30-year bond is far more sensitive than a 2-year bond. You're waiting decades for your money.\n2. **Lower coupon → higher duration**: Lower coupons mean less cash received early. More of the bond's value comes from the distant face value payment.\n3. **Lower yield → higher duration**: Mathematically, lower discount rates give more weight to distant cash flows.\n4. **Zero-coupon bond → highest possible duration**: No coupons at all — every cent comes at maturity. A 20-year zero-coupon bond has duration of exactly 20 years.\nPractical implication: if you think interest rates will fall, buy long-duration bonds — they'll rise the most. If you expect rate rises, shorten duration aggressively.",
        "**Convexity: why duration is only an approximation.** Duration assumes a straight-line relationship between price and yield changes. In reality, the relationship is curved — **convex**. This matters because:\n• When rates fall: actual price rise is MORE than duration predicts (the curve bends upward)\n• When rates rise: actual price fall is LESS than duration predicts (the curve bends upward)\nThis asymmetry is good for bondholders — the surprise is always pleasant. Investors with more convexity do better in volatile rate environments, which is why they're willing to accept lower yields for more convex bonds.",
        "**Managing a bond portfolio's interest rate risk.** Portfolio managers use duration as a strategic tool:\n• **View: rates will fall** → Increase portfolio duration (buy longer bonds, sell shorter ones). A 1% rate fall on a 10-year duration portfolio = +10% return.\n• **View: rates will rise** → Decrease duration (buy short-term bonds or use interest rate futures to 'short' duration). Protects against price declines.\n• **Duration matching (immunisation)**: Match the duration of assets to the duration of liabilities — used by pension funds and insurance companies to protect against rate moves in both directions.\nTypical investment grade bond fund: 5-7 year modified duration. Short-term bond fund: 1-3 years. Long-duration bond fund: 15-20 years."
      ],
      keyPoints: [
        "Modified Duration ≈ % price change for a 1% rate move; higher duration = more interest rate risk",
        "Longer maturity + lower coupon + lower yield = higher duration",
        "Positive convexity: price rises more than duration predicts when rates fall, falls less when rates rise"
      ]
    },
    {
      id: "fi-3",
      title: "Credit Risk, Spreads & Structured Products",
      duration: 5,
      content: [
        "**Credit risk: will they actually pay you back?** Government bonds carry minimal credit risk (developed-world governments rarely default). Corporate bonds carry more — the company might go bankrupt before repaying you. Investors demand extra yield to take on that credit risk. This extra yield above the risk-free government bond rate is called the **credit spread**.\n**Bond Yield = Risk-free rate + Credit spread + Liquidity premium**\nIf a 10-year NZ government bond yields 4.5%, and a 10-year corporate bond from a solid company yields 6%, the credit spread is 1.5% (150 basis points).",
        "**Credit ratings: shorthand for creditworthiness.** Rating agencies (S&P, Moody's, Fitch) assess the likelihood of default:\n• **Investment Grade** (safest): AAA, AA, A, BBB (S&P) / Aaa, Aa, A, Baa (Moody's)\n• **High Yield / 'Junk'** (riskier): BB, B, CCC, CC, C, D\nThe boundary matters enormously: many institutions are legally prohibited from holding below-investment-grade bonds. When a company is downgraded from BBB to BB ('fallen angel'), forced selling by institutional investors often causes a sharp price drop — creating opportunities for distressed debt investors.",
        "**The four C's of credit analysis.** Before lending money (buying a bond), assess:\n1. **Capacity**: Can the company actually repay? Look at cash flow coverage, leverage ratios, business stability\n2. **Collateral**: What assets back the loan if they default? Secured bonds have claims on specific assets; unsecured bonds don't\n3. **Covenants**: Legal protections built into the bond — restrictions on taking on more debt, selling key assets, paying dividends\n4. **Character**: Is management trustworthy and conservative? Track record of treating bondholders fairly?\nCredit analysts spend most of their time on Capacity — building detailed financial models to stress-test whether cash flows can service debt under various scenarios.",
        "**Key credit metrics for investment-grade assessment.**\n• **Net Debt/EBITDA**: How many years of operating earnings would it take to repay all debt? Below 2x = very safe. 3-4x = moderate. Above 5x = high yield territory.\n• **Interest Coverage (EBITDA/Interest)**: How many times over can the company cover its interest bill? Above 4x = comfortable. Below 2x = danger zone.\n• **Free Cash Flow/Debt**: How much cash does the company generate relative to debt? Higher = faster ability to deleverage.\nA downgrade from investment grade to high yield can cost a company hundreds of millions in extra interest costs — management teams work hard to maintain ratings thresholds.",
        "**Credit spreads as market signals.** Spreads don't just reflect individual company risk — they move with market sentiment:\n• **Spreads widening** (rising): Market perceiving more risk. Often happens during recessions, financial stress, or when a specific sector faces problems.\n• **Spreads tightening** (falling): Risk appetite improving. Investors comfortable lending at lower premiums.\n2008 financial crisis: investment grade spreads went from ~100bps to 600bps. COVID March 2020: from ~120bps to 400bps in weeks, then back within months. Watching credit spreads is one of the best real-time indicators of financial market stress.",
        "**Structured products: turning loan pools into securities.** Banks bundle thousands of individual loans and repackage them into securities — this is 'securitisation':\n• **ABS (Asset-Backed Securities)**: Backed by pools of auto loans, credit card receivables, student loans\n• **MBS (Mortgage-Backed Securities)**: Backed by pools of home mortgages\n• **CDO (Collateralised Debt Obligation)**: Repackaged tranches of other bonds or loans\nThe pool is split into **tranches** with different risk/return profiles:\n• **Senior tranche**: Gets paid first from pool cash flows. Lowest risk, lowest yield (often AAA rated).\n• **Mezzanine**: Gets paid after senior. Moderate risk, moderate yield.\n• **Equity/Junior tranche**: Gets paid last — absorbs first losses. Highest risk, highest potential return.\nThis technology created the 2008 crisis when mortgage quality was misrepresented — but when used properly, securitisation efficiently channels capital to borrowers."
      ],
      keyPoints: [
        "Credit spread = yield above risk-free rate to compensate for default and liquidity risk; widens in stress, tightens in bull markets",
        "Investment grade: BBB/Baa and above; high yield: BB/Ba and below — the boundary matters for institutional mandates",
        "Securitisation tranches: senior (lowest risk) → mezzanine → equity (first loss, highest return)"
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
      explanation: "Lower coupon bonds have higher Macaulay Duration because a larger proportion of their value comes from the distant face value payment. Bond A (3% coupon) has higher duration and greater price sensitivity to rate changes."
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
      explanation: "Leverage of 5x EBITDA and coverage of only 2x are characteristic of high-yield (below investment grade) credits. Investment grade typically requires leverage < 3x and coverage > 4x."
    },
    {
      id: "fi-q5",
      question: "Corporate bond credit spreads widen significantly. This most likely indicates:",
      options: [
        "Economic expansion with falling default rates",
        "Central bank rate cuts",
        "Increased perceived credit risk or risk-off sentiment",
        "Improving corporate earnings"
      ],
      correct: 2,
      explanation: "Widening credit spreads mean investors demand more compensation for credit risk — either because the economic outlook has deteriorated, default expectations have risen, or there's a flight to quality."
    },
    {
      id: "fi-q6",
      question: "Which statement about bond convexity is correct?",
      options: [
        "Negative convexity benefits investors when rates rise",
        "Positive convexity means price falls less than duration predicts when rates rise",
        "All bonds have negative convexity",
        "Convexity has no practical value for bond investors"
      ],
      correct: 1,
      explanation: "Positive convexity (present in most bonds) means the price-yield relationship is curved such that price rises more than duration predicts when rates fall, and falls less when rates rise. This asymmetry benefits investors."
    }
  ],
  flashcards: [
    { id: "fi-f1", front: "Bond Price Rule", back: "YTM > Coupon Rate → Discount bond (Price < Par)\nYTM < Coupon Rate → Premium bond (Price > Par)\nYTM = Coupon Rate → Par bond (Price = Face Value)\nAs maturity approaches, price pulls towards par ('pull to par')" },
    { id: "fi-f2", front: "Modified Duration", back: "% ΔPrice ≈ −Modified Duration × ΔYTM\nMD = Macaulay Duration ÷ (1 + YTM)\nLonger maturity + lower coupon = higher duration = more rate risk" },
    { id: "fi-f3", front: "Convexity", back: "Curvature in price-yield relationship\nPositive convexity: price rises MORE than duration predicts when rates fall; falls LESS when rates rise\nInvestors accept lower yield for bonds with more convexity" },
    { id: "fi-f4", front: "Investment Grade vs High Yield", back: "Investment Grade: BBB−/Baa3 and above\nHigh Yield ('Junk'): BB+/Ba1 and below\nTypical IG thresholds: Net Debt/EBITDA < 3x, Coverage > 4x\n'Fallen angel' = downgraded from IG to HY → forced selling" },
    { id: "fi-f5", front: "Credit Spread", back: "Bond Yield = Risk-free rate + Credit spread + Liquidity premium\nWider spread = more perceived risk\nSpreads widen in recessions/crises, tighten in expansions\nWatching spreads = real-time financial stress indicator" },
    { id: "fi-f6", front: "Securitisation Tranches", back: "Senior: first paid, lowest risk, lowest yield (often AAA)\nMezzanine: middle risk/yield\nEquity/Junior: first loss, highest risk, highest potential return\nUsed in ABS (auto/credit card loans), MBS (mortgages), CDOs" }
  ]
};
