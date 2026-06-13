import type { Topic } from "../curriculum";

export const derivativesTopic: Topic = {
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
      title: "Forwards & Futures: Locking in the Future",
      duration: 4,
      content: [
        "**Derivatives: a contract whose value depends on something else.** A derivative doesn't have intrinsic value of its own — its value is derived from an underlying asset (a stock, bond, currency, commodity, interest rate, or index). Derivatives often have a reputation for being exotic or dangerous, but at their core they solve a simple problem: how do you protect yourself from price movements you can't control?",
        "**A forward contract: agree today, transact later.** Imagine you're a NZ dairy farmer. You're going to sell 1 million litres of milk in six months, but you don't know what the price will be. If prices fall, you're in trouble. Solution: sign a forward contract with a buyer today, agreeing to sell at $0.80/litre in six months. You've locked in your revenue — regardless of what actually happens to milk prices. This is a **forward contract**: a private, customisable agreement to buy or sell a specific asset at a specified price on a future date.",
        "**Forwards vs Futures: the key differences.**\n• **Forward contracts** are private OTC (over-the-counter) agreements between two parties. They're customisable (any quantity, any date, any asset) but carry **counterparty risk** — what if the other party can't deliver?\n• **Futures contracts** are standardised, exchange-traded equivalents. The exchange acts as a central counterparty (clearinghouse), eliminating counterparty risk. You put up a margin deposit and gains/losses are settled daily ('mark to market'). You can exit easily by taking an offsetting position.\nIn practice: airlines use oil futures to hedge fuel costs. Farmers use grain futures. Currency traders use FX futures. Investors use equity index futures to quickly adjust market exposure.",
        "**The forward price formula.** How is the fair forward price determined? It's based on the cost of carrying the asset:\n**F = S₀ × (1 + r)ᵀ** (for assets with no income)\nWhere S₀ = spot price, r = risk-free rate, T = time to expiry\nFor a gold futures contract: spot gold = $3,000/oz, risk-free rate = 5%, 1-year contract:\nF = $3,000 × (1.05) = **$3,150**\nThe $150 premium reflects the cost of borrowing money to buy gold today rather than later. If futures trade above $3,150, arbitrageurs would buy gold spot and sell futures, pushing the price back down.",
        "**Three uses of futures: hedge, speculate, or arbitrage.**\n• **Hedging**: Reduce existing risk. An airline with $500m fuel costs next year sells oil futures to lock costs. If oil rises, futures profits offset higher fuel bills.\n• **Speculation**: Take leveraged directional bets. Futures require only a small margin deposit (often 5-10% of contract value) to control a large position — enormous leverage. Gains are magnified, but so are losses.\n• **Arbitrage**: Exploit price discrepancies between markets. If the futures price diverges from the formula above, arbitrageurs trade until it's corrected.\nFutures are genuinely useful risk management tools when used for hedging. The danger lies in speculation without adequate understanding of the leverage involved."
      ],
      keyPoints: [
        "Forward = private OTC agreement, counterparty risk; Futures = exchange-traded, standardised, daily settlement via clearinghouse",
        "Fair forward price = Spot × (1+r)^T, reflecting the cost of carry",
        "Three uses: hedge (reduce risk), speculate (take leveraged views), arbitrage (exploit mispricings)"
      ]
    },
    {
      id: "deriv-2",
      title: "Options: The Right, But Not the Obligation",
      duration: 6,
      content: [
        "**Options are like insurance policies for investments.** Think of a put option the way you think of home insurance: you pay a premium upfront for the right (but not the obligation) to sell your house at a guaranteed price if disaster strikes. If your house is fine, you lose the premium. If disaster strikes, your insurance pays out and limits your loss. Options work the same way — they give you protection against unfavourable price movements while leaving upside open.",
        "**The two types of options.**\n• **Call option**: Gives you the RIGHT (not obligation) to BUY an asset at a specific price (the 'strike price') on or before expiry. You profit when the asset price RISES above the strike.\n• **Put option**: Gives you the RIGHT (not obligation) to SELL an asset at a specific price on or before expiry. You profit when the asset price FALLS below the strike.\nIn both cases, the buyer pays a **premium** to the seller for this right. If the option expires worthless, the buyer loses the premium and the seller keeps it.",
        "**Option payoff profiles — what you make (or lose).**\n• **Long call**: You paid $5 premium for the right to buy a stock at $100. If the stock goes to $120, you profit $15 ($20 gain minus $5 premium). If it stays at $90, you lose only your $5 premium. Maximum loss = premium paid. Upside: unlimited.\n• **Long put**: You paid $4 premium for the right to sell at $100. If the stock crashes to $70, you profit $26 ($30 gain minus $4 premium). Maximum loss = $4 premium. You effectively bought insurance.\n• **Short call**: You received the $5 premium. If the stock rockets to $150, you lose $45. Maximum gain = $5 premium. Maximum loss: unlimited.\n• **Short put**: You received the $4 premium. If the stock crashes to $60, you lose $36. You're essentially agreeing to buy the stock at $100 no matter how low it goes.",
        "**What determines option price? The key inputs.**\n• **Underlying asset price**: Call value rises as asset price rises; put value rises as asset price falls\n• **Strike price**: The right to buy at a lower price is worth more\n• **Time to expiry**: More time = more chance the option ends up profitable = higher value\n• **Volatility (σ)**: The most important driver. Higher volatility → higher option prices, because there's more chance of a large move in your favour. This is why options get expensive before earnings announcements or major events.\n• **Risk-free rate**: Higher rates slightly increase call values (cost of carry) and decrease put values\nThe Black-Scholes formula prices European options using these inputs — it was revolutionary when published in 1973.",
        "**The Greeks: measuring option sensitivity.**\n• **Delta (Δ)**: How much the option price changes for a $1 move in the underlying. A call with delta 0.6 gains $0.60 for every $1 the stock rises. At-the-money options have delta ≈ 0.5.\n• **Gamma (Γ)**: Rate of change of delta. High gamma means delta changes rapidly — the option's behaviour is less predictable.\n• **Vega (ν)**: Sensitivity to volatility. If vega = 0.3, a 1% rise in implied volatility adds $0.30 to option price. Options buyers want high volatility; sellers want low volatility.\n• **Theta (Θ)**: Time decay. Every day that passes, options lose some value (all else equal). Options are wasting assets — sellers collect theta daily; buyers pay it.\n• **Rho (ρ)**: Sensitivity to interest rate changes. Less commonly used.",
        "**Common option strategies for real-world use.**\n• **Covered Call**: Own 100 shares + sell a call option. Collect premium income, but cap your upside. Suits investors who want income and don't mind selling shares at a higher price.\n• **Protective Put**: Own shares + buy a put option. Classic portfolio insurance. Pay premium to guarantee a floor on losses.\n• **Bull Call Spread**: Buy a call at $100 strike, sell a call at $110 strike. Cheaper than buying a call outright — you fund part of the premium by capping upside at $110.\n• **Long Straddle**: Buy a call AND a put at the same strike. Profit if the stock makes a BIG move in EITHER direction. Used before earnings, drug trial results, or major events when direction is uncertain but volatility is expected.",
        "**Put-Call Parity: the no-arbitrage link between options.** For European options:\n**C - P = S - PV(K)**\nWhere C = call price, P = put price, S = spot price, K = strike, PV(K) = present value of strike\nThis relationship must hold — if it doesn't, risk-free arbitrage profits are available, which sophisticated traders would immediately exploit until prices correct. It means knowing three of these values lets you derive the fourth, and it underlies much of options market-making."
      ],
      keyPoints: [
        "Call = right to buy (profits if price rises); Put = right to sell (profits if price falls); buyer pays premium, has limited downside",
        "Volatility is the key option pricing input — high vol = expensive options; Theta = daily time decay buyers pay",
        "Protective put = portfolio insurance; Covered call = income strategy that caps upside"
      ]
    },
    {
      id: "deriv-3",
      title: "Swaps & Risk Management Applications",
      duration: 4,
      content: [
        "**Swaps: exchanging one payment stream for another.** A swap is an agreement between two parties to exchange a series of cash flows based on different references. The most common is the **interest rate swap**: one party pays a fixed rate, the other pays a floating rate on the same notional principal. No principal actually changes hands — only the net interest payments are exchanged.",
        "**Why would a company use an interest rate swap?** Imagine a NZ company has borrowed $50m at a floating rate (OCR + 1.5%) — so their interest costs go up whenever the Reserve Bank raises rates. They're worried about rising rates squeezing their cash flows. Solution: enter a swap where they pay a fixed rate of 5.5% and receive the floating rate. Now:\n• They pay floating on their bank loan (goes to the bank)\n• They receive floating from the swap (nets off)\n• They pay fixed 5.5% on the swap\nNet result: fixed cost of 5.5% — certainty achieved. The company has converted floating-rate debt into synthetic fixed-rate debt.",
        "**Other types of swaps.**\n• **Currency swap**: Exchange principal AND interest in two different currencies. Used when a company can borrow cheaply in one currency but needs another. A NZ company might issue bonds in USD (because US investors offer better rates) and swap back to NZD, paying NZD interest and receiving USD.\n• **Credit Default Swap (CDS)**: The 'insurance' derivative. Protection buyer pays periodic premiums; protection seller pays out if a specific bond defaults. CDS spreads indicate market-implied default probability — they spiked during the GFC as banks' default risk soared.\n• **Total Return Swap**: One party receives the total return (price + income) of an asset; the other receives a fixed or floating rate. Used to gain synthetic exposure without owning the asset directly.",
        "**Value at Risk (VaR): quantifying the worst-case loss.** Risk managers need to answer: 'How much could we lose?' VaR provides a probabilistic answer:\n**1-day 99% VaR of $5m** means: 'We are 99% confident our daily loss will not exceed $5m. On 1 in 100 trading days, we expect to lose more than $5m.'\nVaR is widely used by banks and investment firms to size positions and report risk to regulators. Its weakness: VaR tells you nothing about what happens in that 1% tail — losses could be $6m or $600m. The 2008 crisis exposed this limitation catastrophically.",
        "**Real-world risk management: how companies use derivatives.**\n• **Airlines**: Buy oil futures and call options to cap fuel costs. Qantas and Air NZ hedge 50-80% of fuel needs 12-18 months out.\n• **Exporters** (Fonterra, Fisher & Paykel Healthcare): Sell USD forward contracts to lock in NZD revenue from international sales. Protects against NZD appreciation.\n• **Banks**: Use interest rate swaps to match the duration of assets (mortgages) to liabilities (deposits). Without swaps, a rate spike could create enormous losses.\n• **Portfolio managers**: Buy index put options to protect against market crashes; use futures to quickly adjust sector exposures without selling underlying shares.\nThe common thread: derivatives allow risk to be isolated and transferred to parties better able to bear it — that's their genuine economic purpose."
      ],
      keyPoints: [
        "Interest rate swap: exchange fixed for floating payments on notional principal — converts floating debt to synthetic fixed",
        "CDS = credit insurance: buyer pays premiums, seller pays if reference bond defaults; spreads reflect implied default probability",
        "VaR: maximum expected loss at given confidence level — useful but ignores tail severity beyond the threshold"
      ]
    }
  ],
  quiz: [
    {
      id: "deriv-q1",
      question: "A gold miner will sell gold in 6 months and wants to lock in today's price. The best derivative strategy is:",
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
        "Futures are standardised exchange-traded contracts; forwards are OTC customised agreements",
        "Forwards are always more liquid than futures",
        "Futures carry more counterparty risk than forwards"
      ],
      correct: 1,
      explanation: "Futures are standardised, exchange-traded, and cleared through a clearinghouse (eliminating counterparty risk) with daily settlement. Forwards are private, OTC, customised agreements with counterparty risk and no daily settlement."
    },
    {
      id: "deriv-q5",
      question: "A company has floating-rate debt and enters a 'pay fixed, receive floating' interest rate swap. The net result is:",
      options: [
        "Synthetic fixed-rate debt exposure",
        "No change — floating exposure remains",
        "Elimination of all interest rate risk",
        "Synthetic equity exposure"
      ],
      correct: 0,
      explanation: "Floating-rate debt (pay floating) + Pay fixed/receive floating swap → the floating payments cancel, leaving the company effectively paying fixed. This converts floating exposure to synthetic fixed-rate debt."
    },
    {
      id: "deriv-q6",
      question: "Options lose value each day as expiry approaches (all else equal). This is described by:",
      options: ["Delta decay", "Vega", "Theta (time decay)", "Gamma"],
      correct: 2,
      explanation: "Theta measures time decay — the daily erosion in an option's value as it approaches expiry. Sellers of options benefit from theta; buyers pay for it. This is why options are often described as 'wasting assets.'"
    }
  ],
  flashcards: [
    { id: "deriv-f1", front: "Call vs Put Option", back: "Call: RIGHT to BUY at strike price — profits when price rises above strike\nPut: RIGHT to SELL at strike price — profits when price falls below strike\nBuyer pays premium (limited downside = premium paid)\nSeller receives premium (unlimited downside risk)" },
    { id: "deriv-f2", front: "The Option Greeks", back: "Delta: $ sensitivity to $1 move in underlying (0 to 1 for calls)\nGamma: rate of change of delta\nVega: sensitivity to volatility changes (buyers want high vega)\nTheta: daily time decay (sellers collect this)\nRho: sensitivity to interest rates" },
    { id: "deriv-f3", front: "Futures vs Forward", back: "Futures: Exchange-traded, standardised, daily mark-to-market, clearinghouse (no counterparty risk), margin required\nForwards: OTC, customisable, no daily settlement, counterparty risk, no margin" },
    { id: "deriv-f4", front: "Interest Rate Swap", back: "Pay-fixed/receive-floating: converts floating debt to synthetic fixed\nPay-floating/receive-fixed: converts fixed debt to synthetic floating\nNotional principal NOT exchanged — only net interest payments\nUsed by companies to manage interest rate exposure" },
    { id: "deriv-f5", front: "Common Option Strategies", back: "Protective put: own shares + buy put = portfolio insurance\nCovered call: own shares + sell call = income, caps upside\nBull call spread: buy lower strike + sell higher strike = cheap bullish bet\nLong straddle: buy call + put = profits from big move either way" },
    { id: "deriv-f6", front: "Value at Risk (VaR)", back: "Maximum expected loss at a given confidence level over a time period\n1-day 99% VaR = $5m → 99% of days loss ≤ $5m\nWeakness: doesn't describe severity of losses beyond the threshold\nWidely used by banks for risk management and regulatory reporting" }
  ]
};
