import type { Topic } from "../curriculum";

export const corporateFinanceTopic: Topic = {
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
      title: "Capital Budgeting: How Companies Decide to Invest",
      duration: 5,
      content: [
        "**Every major company investment is a capital budgeting decision.** Should Air NZ buy more planes? Should Fonterra build a new processing facility in Waikato? Should a software company acquire a competitor? These decisions commit large amounts of capital for many years and have profound consequences for shareholders. Capital budgeting is the rigorous framework companies use to evaluate whether an investment creates or destroys value.",
        "**Net Present Value (NPV): the gold standard.** NPV answers: 'Does this investment create value for shareholders?' It does so by discounting all future cash flows back to today and comparing the result to the upfront cost:\n**NPV = Σ [CFt ÷ (1+r)ᵗ] − Initial Investment**\nIf NPV > 0: Accept the project — it creates value above and beyond the cost of capital\nIf NPV < 0: Reject the project — it destroys value\nNPV is the gold standard because it directly measures value creation in today's dollars and accounts properly for timing and risk.",
        "**NPV worked example.** BakeCo is considering a new oven that costs $200,000 and will generate $60,000/year in additional profit for 4 years. Discount rate = 10%:\n• PV of cash flows = $60,000 × [1-(1.10)⁻⁴]/0.10 = $60,000 × 3.170 = $190,197\n• NPV = $190,197 − $200,000 = **−$9,803**\nReject — the new oven destroys $9,803 of value. The cash flows don't justify the investment at a 10% hurdle rate. If the discount rate were 8%: PV = $60,000 × 3.312 = $198,720 → NPV = −$1,280 — still reject, but closer.",
        "**Internal Rate of Return (IRR): the break-even return.** IRR is the discount rate at which NPV = zero — the investment's 'break-even' rate of return:\n• If IRR > required return (hurdle rate): Accept\n• If IRR < hurdle rate: Reject\nFor the BakeCo example, IRR ≈ 7.7% (which is below the 10% hurdle, consistent with NPV being negative). IRR is intuitive — 'this investment returns 7.7% annually' — but it has important flaws:\n• Multiple IRRs possible when cash flows change sign more than once\n• Assumes reinvestment of interim cash flows at the IRR rate (often unrealistic)\n• Can mislead when comparing mutually exclusive projects of different sizes",
        "**Payback Period: simple but incomplete.** How long until you recover your initial investment? BakeCo's oven: $200,000 ÷ $60,000/year = 3.33 years.\nPayback is easy to calculate and understand, which is why many businesses use it as a quick screen. But it has fatal flaws:\n• Ignores time value of money (a dollar in year 3 is treated the same as year 1)\n• Ignores all cash flows after the payback period (misses long-term value)\nUse payback as a rough risk gauge (short payback = lower risk) but never as the primary decision criterion. NPV is always superior.",
        "**When NPV and IRR conflict: NPV wins.** Sometimes NPV and IRR give different answers for mutually exclusive projects. For example:\nProject A: NPV $50,000, IRR 25%\nProject B: NPV $80,000, IRR 18%\nIRR says pick A; NPV says pick B. The correct answer is B — NPV measures absolute value creation. IRR might be higher for A because it's a smaller investment, but B actually creates more value for shareholders. When methods conflict on mutually exclusive projects, always follow NPV.",
        "**Real options: the value NPV misses.** Standard NPV treats investments as now-or-never decisions. Real options recognise that investments often come with embedded strategic flexibility:\n• **Option to expand**: If a pilot project succeeds, you invest more\n• **Option to abandon**: If the project fails, you can exit and recover some value\n• **Option to delay**: Waiting for better information has value — markets may change\nReal option value = NPV of static investment + Value of flexibility. In volatile, uncertain industries (mining exploration, pharmaceutical R&D, tech platforms), the real option value can easily exceed the static NPV — which is why companies make investments that look negative on basic NPV analysis."
      ],
      keyPoints: [
        "NPV > 0 = accept (creates value); NPV < 0 = reject (destroys value) — always the primary decision criterion",
        "IRR = the discount rate where NPV = 0; compare to hurdle rate — but NPV wins when they conflict",
        "Real options add value beyond static NPV: flexibility to expand, abandon, or delay has economic worth"
      ]
    },
    {
      id: "cf-2",
      title: "WACC: The Minimum Acceptable Return",
      duration: 5,
      content: [
        "**Every company has a cost of capital.** BakeCo funds itself with a mix of debt (borrowed from banks) and equity (shareholders' capital). Both have a cost: the bank charges interest; shareholders expect a return on their investment. The **Weighted Average Cost of Capital (WACC)** blends these costs proportionally — it's the minimum return any investment must earn to create value. Invest below WACC and you're destroying shareholder wealth, even if the project is nominally profitable.",
        "**The WACC formula.**\n**WACC = (E÷V) × Ke + (D÷V) × Kd × (1−T)**\nWhere:\n• E = market value of equity\n• D = market value of debt\n• V = E + D (total capital)\n• Ke = cost of equity\n• Kd = pre-tax cost of debt\n• T = corporate tax rate\nThe (1−T) tax adjustment is crucial: interest on debt is tax-deductible, which means the government effectively subsidises debt — making its real cost lower than the face rate.",
        "**Cost of debt: straightforward.** The cost of debt is simply the yield on the company's borrowings — what rate do lenders charge? For BakeCo with a 7% bank loan and 28% tax rate:\nAfter-tax cost of debt = 7% × (1 − 0.28) = **5.04%**\nThe tax shield on interest payments reduces the effective cost from 7% to 5.04%. This is why profitable companies with stable cash flows deliberately use some debt — the tax benefit is real.",
        "**Cost of equity: what shareholders require (CAPM).** Equity is more expensive than debt for two reasons: shareholders bear more risk (they're last in line in bankruptcy) and dividend payments aren't tax-deductible. Using CAPM:\n**Ke = Rf + β × (Rm − Rf)**\nFor BakeCo: Rf = 4.5%, β = 0.8, Equity Risk Premium = 6%:\nKe = 4.5% + 0.8 × 6% = **9.3%**\nThis is the return shareholders demand — it's an opportunity cost. If BakeCo can't earn 9.3% on equity, shareholders would be better off investing in the market directly.",
        "**Putting it together: BakeCo's WACC.** BakeCo has:\n• Equity: $4.4m market value, Ke = 9.3%\n• Debt: $2.2m, Kd = 7%, Tax = 28%\n• Total capital (V) = $6.6m\nWACC = (4.4/6.6) × 9.3% + (2.2/6.6) × 7% × (1−0.28)\n= 0.667 × 9.3% + 0.333 × 5.04%\n= 6.2% + 1.68%\n= **7.88%**\nBakeCo's new oven project would need to earn more than 7.88% annually to create value. Earlier we saw the IRR was ~7.7% — just below WACC. Reject.",
        "**Why WACC uses market values, not book values.** Book values from the balance sheet reflect historical costs. Market values reflect what investors actually think the debt and equity are worth today. WACC should always use current market values — because the cost of capital is a current market price, not a historical average.",
        "**Divisional WACC: one size doesn't fit all.** Using a single company-wide WACC for every project can misallocate capital. A conservative utility company shouldn't apply its low WACC to a speculative new venture — it would accept too many risky projects. Similarly, a tech company shouldn't apply its high WACC to a low-risk infrastructure investment — it would reject good projects. Best practice: use different discount rates for divisions or projects with significantly different risk profiles."
      ],
      keyPoints: [
        "WACC = weighted cost of debt (after-tax) + cost of equity; the minimum return an investment must earn to create value",
        "After-tax cost of debt = Kd × (1-T); interest tax deductibility reduces effective cost",
        "Always use market values (not book values) to calculate the weights in WACC"
      ]
    },
    {
      id: "cf-3",
      title: "Capital Structure & Returning Cash to Shareholders",
      duration: 5,
      content: [
        "**How should a company fund itself?** Every company faces a fundamental choice: use equity (issue shares), use debt (borrow), or some combination. The mix of debt and equity — the **capital structure** — has profound implications for risk, return, and value. Getting it right is one of the key responsibilities of the CFO.",
        "**Modigliani-Miller: the theoretical foundation.** Franco Modigliani and Merton Miller (both Nobel laureates) showed that in a perfect world with no taxes, no transaction costs, and perfect information — capital structure doesn't matter. A company's value is determined by its assets and their earning power, not by how it's funded. This seemingly obvious result was revolutionary because it showed exactly WHAT assumptions are needed for structure to matter.",
        "**MM with taxes: debt creates value.** The real world has corporate taxes, and interest is tax-deductible. This creates a **tax shield** — the government effectively subsidises debt. MM with taxes says: the value of a levered (debt-using) firm = value of unlevered firm + PV of tax shield. Implication: use as much debt as possible (100% debt is optimal). Of course, this is impractical — too much debt creates financial distress.",
        "**The trade-off theory: optimal capital structure exists.** Real-world capital structure balances:\n• **Benefit of debt**: Tax shield (interest deductions)\n• **Cost of debt**: Financial distress — at high leverage, bankruptcy risk rises, suppliers become nervous, customers worry about warranty support, talented employees leave\n**Optimal capital structure** = where the marginal tax benefit of one more dollar of debt equals the marginal cost of financial distress.\nImplication: stable, predictable businesses (utilities, telcos) can carry more debt safely. Volatile, uncertain businesses (startups, miners) should use less debt — they're more vulnerable to distress during downturns.",
        "**Dividends vs share buybacks: two ways to return cash.**\nWhen a company earns more cash than it needs to invest, it should return it to shareholders. Two main mechanisms:\n• **Dividends**: Regular cash payments per share. Once established, markets expect them to continue — cutting a dividend is seen as a distress signal and stocks fall sharply. Income investors (retirees, pension funds) love dividends.\n• **Share buybacks**: Company buys its own shares in the market, reducing share count. Each remaining share represents a larger ownership stake. More flexible than dividends — can be done opportunistically when shares look cheap. Often more tax-efficient (capital gains vs. income tax on dividends).\nIn NZ/Australia with dividend imputation (franking credits), dividends are highly tax-efficient for local shareholders — which is why NZ listed companies tend to pay generous dividends.",
        "**Agency costs: when management and shareholders diverge.** Shareholders own the company but managers run it day-to-day. This **principal-agent problem** creates conflicts:\n• Managers may pursue acquisitions that expand their empire (and salary) but destroy shareholder value\n• Managers may avoid risky but positive-NPV projects (career risk if it fails)\n• Managers may time financial disclosures to optimise bonuses\nSolutions: equity-based compensation (align incentives), independent board oversight, activist investors (push for change), and debt (forces discipline — high debt leaves less free cash flow for wasteful spending). Corporate governance quality is a real input to investment analysis."
      ],
      keyPoints: [
        "Trade-off theory: optimal leverage balances tax shield benefits against financial distress costs — stable businesses carry more debt",
        "Buybacks: flexible, tax-efficient; Dividends: sticky, expected to continue — in NZ, franking makes dividends very tax-effective",
        "Agency costs: management may not always act in shareholders' best interests — governance quality matters for investment"
      ]
    }
  ],
  quiz: [
    {
      id: "cf-q1",
      question: "A project costs $500,000 and generates $150,000/year for 5 years. Discount rate = 10%. Should it be accepted?",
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
        "Be accepted if payback is under 5 years"
      ],
      correct: 1,
      explanation: "Projects must earn more than WACC to create value. At 7.5% return vs 9% WACC, the project earns less than its cost of capital — it destroys shareholder value, even though it's profitable in absolute terms."
    },
    {
      id: "cf-q3",
      question: "A company has $600m equity (Ke=14%) and $400m debt (Kd=7%, Tax=30%). WACC is:",
      options: ["10.4%", "11.0%", "10.36%", "11.2%"],
      correct: 2,
      explanation: "WACC = (600/1000 × 14%) + (400/1000 × 7% × 0.70) = 8.4% + 1.96% = 10.36%. The tax shield on debt reduces its effective cost from 7% to 4.9%, lowering overall WACC."
    },
    {
      id: "cf-q4",
      question: "According to the Trade-Off Theory, which company type should carry MORE debt?",
      options: [
        "Early-stage biotech startup",
        "Stable utility with regulated, predictable revenues",
        "High-growth technology company",
        "A company experiencing financial distress"
      ],
      correct: 1,
      explanation: "The trade-off theory says optimal leverage balances tax benefits vs. financial distress costs. Utilities have stable, regulated cash flows — low distress risk — so they can carry more debt to maximise the tax shield."
    },
    {
      id: "cf-q5",
      question: "In NZ, why might dividends be particularly attractive to local investors compared to share buybacks?",
      options: [
        "Dividends are always larger than buyback returns",
        "Dividend imputation (franking credits) eliminates double-taxation for NZ shareholders",
        "Buybacks are illegal in NZ",
        "Dividends have lower transaction costs"
      ],
      correct: 1,
      explanation: "NZ's dividend imputation system passes through company tax credits to shareholders, effectively eliminating double-taxation on profits. This makes dividends highly tax-efficient for NZ resident shareholders — unlike most other jurisdictions."
    },
    {
      id: "cf-q6",
      question: "A project has cash flows that change sign three times. A key issue with using IRR is:",
      options: [
        "IRR will always be negative",
        "Multiple IRRs may exist, making the criterion ambiguous",
        "IRR cannot be calculated without a calculator",
        "IRR will always exceed WACC in this case"
      ],
      correct: 1,
      explanation: "By Descartes' Rule of Signs, the number of possible IRRs equals the number of sign changes in cash flows. Multiple IRRs make the criterion impossible to apply — NPV should be used instead."
    }
  ],
  flashcards: [
    { id: "cf-f1", front: "NPV Rule", back: "NPV = PV of all future cash flows − Initial Investment\nNPV > 0: Accept (creates shareholder value)\nNPV < 0: Reject (destroys value)\nGold standard — directly measures value creation in today's dollars" },
    { id: "cf-f2", front: "WACC Formula", back: "WACC = (E/V)×Ke + (D/V)×Kd×(1−T)\nE = market value of equity\nD = market value of debt\nTax shield on interest reduces effective cost of debt\nUse market values, not book values" },
    { id: "cf-f3", front: "Cost of Equity (CAPM)", back: "Ke = Rf + β × (Rm − Rf)\nOpportunity cost of equity capital\nHigher beta → higher required return\nAlways higher than cost of debt (equity bears more risk)" },
    { id: "cf-f4", front: "Trade-Off Theory of Capital Structure", back: "Optimal leverage: tax shield benefits = financial distress costs\nStable, predictable businesses → higher debt capacity\nVolatile, uncertain businesses → lower debt capacity\nMM with taxes: debt creates value via tax shield" },
    { id: "cf-f5", front: "Dividends vs Buybacks", back: "Dividends: regular, sticky, hard to cut (seen as distress signal)\nBuybacks: flexible, can signal undervaluation, often tax-efficient\nNZ franking credits make dividends highly tax-effective for local shareholders\nBoth return cash to shareholders" },
    { id: "cf-f6", front: "Agency Costs", back: "Principal-agent problem: managers (agents) may not act in shareholders' (principals') interests\nExamples: empire-building, excessive risk aversion, perks\nMitigation: equity compensation, board oversight, activist investors, debt (limits free cash flow)" }
  ]
};
