import type { Topic } from "../curriculum";

export const ethicsTopic: Topic = {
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
      title: "What Is the CFA & Why Does Ethics Come First?",
      duration: 4,
      content: [
        "**What is the CFA designation?** The Chartered Financial Analyst (CFA) credential is widely considered the gold standard in investment management. Earning it signals to clients and employers that you have both the technical knowledge and, crucially, the ethical grounding to manage other people's money responsibly. That second part — ethics — is why this is the largest weighted topic on the exam.",
        "**Why does ethics matter so much in finance?** Think about what clients are actually trusting you with: their retirement savings, their kids' education fund, a life insurance payout. The power imbalance is enormous — clients rarely have the expertise to check whether their adviser is acting in their interest. The CFA Code of Ethics exists to fill that gap with a binding set of principles.",
        "**The six core principles of the Code of Ethics:**\n• Act with integrity, competence, diligence, and respect in all professional interactions\n• Place the interests of clients above your own personal interests\n• Use reasonable care and exercise independent professional judgement\n• Practice and encourage others to practice in a professional and ethical manner\n• Promote the integrity and viability of capital markets for the benefit of society\n• Maintain and improve your professional competence",
        "**Client interests come first — always.** This sounds obvious, but it creates real friction. Imagine your firm earns higher commissions from Fund A than Fund B. Fund B is better for the client. The Code says you must recommend Fund B. Your employer's revenue, your bonus, your relationship with the fund manager — none of it overrides the client's interest.",
        "**The 'stricter of two laws' principle.** The Standards require you to comply with applicable law AND the CFA Standards. When they differ, follow whichever is stricter. If you're operating in a country where insider trading laws are weak, that doesn't give you permission — you still follow the CFA's stricter prohibition. This matters because finance is global and rules vary widely across jurisdictions.",
        "**The Standards apply to everyone, not just charterholders.** From the day you register as a CFA candidate, the Code applies to you — even before you've passed a single exam. This isn't just about the exam; it's about professional identity. Many firms won't hire people who fail ethics sections, even with strong technical scores.",
        "**The 'newspaper test'.** A useful real-world heuristic: before taking any action, ask yourself — 'Would I be comfortable if this appeared on the front page of a financial newspaper tomorrow?' If the answer is no, reconsider. This simple test captures the spirit of the Code better than any specific rule."
      ],
      keyPoints: [
        "CFA ethics standards apply from Day 1 of candidacy — not just after you qualify",
        "Client interests always come before your interests, your firm's interests, or third-party relationships",
        "Follow whichever is stricter: local law or CFA Standards"
      ]
    },
    {
      id: "ethics-2",
      title: "Standards I–III: Professionalism, Markets & Clients",
      duration: 5,
      content: [
        "**Standard I — Professionalism.** This covers four areas: knowledge of the law, independence and objectivity, misrepresentation, and misconduct. Think of it as the 'be honest and independent' standard. The most commonly tested area is how to handle gifts and entertainment — and the answer is almost always: disclose and/or decline.",
        "**Independence and Objectivity (Standard I.B) — the gift problem.** Imagine you're a research analyst covering a mining company. The mining company's IR team invites you on a free trip to tour their Australian operations. Sounds reasonable, right? The problem is subtle: once you've accepted hospitality, it's psychologically harder to write a critical report about them. The Standard says benefits that could compromise your objectivity — even unintentionally — must be declined or disclosed. A small branded pen is fine. A week in Queenstown is not.",
        "**Misrepresentation (Standard I.C) — the performance cherry-pick.** A fund manager has 10 years of track record. Six were great, four were terrible. She presents only the six good years to potential investors. This violates the Standard on misrepresentation — you must present complete and accurate information. The same applies to credentials: claiming to be 'almost a CFA' or using the letters before you've actually earned the designation is prohibited.",
        "**Standard II — Integrity of Capital Markets.** This is the insider trading standard. The key test is whether information is both **material** (would affect a reasonable investor's decision) and **non-public** (not yet released to the market). If someone at a company tells you next quarter's earnings are going to miss badly — and that's not public knowledge — trading on it is illegal and a serious Standards violation.",
        "**The Mosaic Theory — legitimate research, not insider trading.** Here's a nuance that trips people up: analysts are allowed to combine many small pieces of non-material, non-public information with public data to form a view. For example: you interview five of a retailer's suppliers (each conversation is not material alone), read their public filings, visit their stores, and conclude the company is in trouble. That analysis is fine — it's skilled research. You crossed a line only if one source gave you clearly material non-public information.",
        "**Standard III — Duties to Clients.** Four main obligations: loyalty, prudence and care, fair dealing, and suitability. The suitability requirement is particularly important for non-finance people to understand: an investment isn't just 'good' or 'bad' in the abstract — it must be appropriate for THAT specific client. Putting a 70-year-old retiree who needs income into a speculative tech fund with high volatility fails the suitability test even if the fund later does well.",
        "**Confidentiality matters too (Standard III.E).** Client information is private. You cannot share details of a client's portfolio, financial situation, or personal circumstances — even with colleagues who don't need to know. The only exception is if the client consents, or if you're legally required to report (e.g., suspected money laundering). This applies even after the client relationship ends."
      ],
      keyPoints: [
        "Independence: decline or disclose gifts that could compromise your objectivity",
        "MNPI = material + non-public; the Mosaic Theory allows combining non-material pieces into a legitimate research view",
        "Suitability means right for THIS client — not just a good investment in general"
      ]
    },
    {
      id: "ethics-3",
      title: "Standards IV–VII: Employers, Recommendations & Conflicts",
      duration: 4,
      content: [
        "**Standard IV — Duties to Employers.** You owe loyalty to your employer — but that loyalty has clear limits. You cannot take confidential client lists to a new firm, use company resources for personal gain, or place your employer's interests above your clients'. Interestingly, if your employer is doing something illegal, the Standard permits you to report it ('whistleblowing') — and in many jurisdictions you're legally required to.",
        "**Moonlighting and outside work (Standard IV.B).** If you take on extra work that pays you independently — say, managing money for a friend outside your firm — you must disclose this to your employer and get approval. Why? Because it creates potential conflicts: you might be spending time on it during work hours, or your personal clients might have interests that conflict with your main firm's clients.",
        "**Standard V — Investment Analysis and Recommendations.** Every recommendation must have a 'reasonable and adequate basis' — meaning you've actually done the research to support it. You can't just say 'I heard this stock is hot' and put clients in it. You also must clearly distinguish fact from opinion. 'The company earned $2.50 per share last year' is a fact. 'I believe the stock will reach $80 by year end' is an opinion. Both are fine to say, but they must be labelled as what they are.",
        "**Standard VI — Conflicts of Interest.** Three main situations:\n1. **Disclosure of conflicts**: Tell clients upfront about anything that might bias your advice — stock ownership, referral arrangements, employer relationships\n2. **Priority of transactions**: Clients always trade before you do. If you're about to recommend a stock to clients, you cannot buy it first ('front-running') — that exploits your information advantage\n3. **Referral fees**: If you earn a fee for referring a client to a lawyer, accountant, or another adviser, tell the client before the referral so they can judge whether your recommendation is influenced by the fee",
        "**Standard VII — Responsibilities as a CFA Candidate.** Two key rules:\n• Don't misrepresent the designation: you can say 'CFA Level II candidate' but not 'I have my CFA' before you've earned it, and not 'I'm almost a CFA charterholder'\n• Don't cheat: any violation of exam rules — sharing questions, using unauthorised materials — is a breach of the Standards that can result in being barred from the CFA program permanently",
        "**A practical framework for ethical decisions.** When you face a grey area, work through these questions in order:\n1. What are the relevant facts?\n2. Who are the affected stakeholders (client, firm, market, public)?\n3. What does the law require?\n4. What do the CFA Standards require?\n5. What would a reasonable, senior professional think of this action?\n6. Would you be comfortable if your family read about it in the news tomorrow?\nIf steps 5 or 6 raise doubts, that's a red flag — don't proceed without seeking guidance."
      ],
      keyPoints: [
        "Employer loyalty has limits — clients always come first, and illegal activity may require reporting",
        "Priority of transactions: clients trade first, then the firm, then you personally — never front-run",
        "Always disclose conflicts of interest in writing before they can influence any decision"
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
};
