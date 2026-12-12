export interface Guide {
  slug: string;
  /** <title> text, kept under ~60 characters where possible. */
  title: string;
  h1: string;
  description: string;
  /** One-sentence abstract reused by llms.txt and the guide index. */
  summary: string;
  calculator: string;
  /** ISO date of the last substantive review. */
  updated: string;
  /** Reading time in minutes, hand-checked against the body. */
  minutes: number;
  keywords: string[];
  topic: 'AI cost' | 'SaaS & tooling' | 'Small-business finance';
}

export const guides: Guide[] = [
  {
    slug: 'ai-api-cost-calculator',
    title: 'AI API Cost Calculator: Price an LLM Feature Per Month',
    h1: 'What your LLM feature actually costs per month',
    description:
      'Estimate monthly LLM API spend from requests per day, input and output tokens, retry overhead and prompt-cache hit rate. Enter your own provider rates.',
    summary:
      'Turns requests per day, token counts, retry overhead and cache hit rate into a monthly API bill and a per-request unit cost, using the rates you paste in from your provider.',
    calculator: 'LLM API cost calculator',
    updated: '2026-11-17',
    minutes: 7,
    keywords: ['llm api cost calculator', 'openai pricing calculator', 'token cost estimate', 'ai feature unit economics'],
    topic: 'AI cost',
  },
  {
    slug: 'saas-break-even-calculator',
    title: 'SaaS Break-Even Calculator: When a Tool Pays for Itself',
    h1: 'When does this subscription actually pay for itself?',
    description:
      'Work out payback months and 12-month ROI for a paid tool using seats, price, one-off setup cost, hours saved and an honest adoption rate.',
    summary:
      'Combines subscription price, seats and setup cost with time saved at a loaded hourly rate, discounts for real-world adoption, and returns payback months plus 12-month ROI.',
    calculator: 'SaaS break-even and ROI calculator',
    updated: '2026-11-17',
    minutes: 6,
    keywords: ['saas roi calculator', 'break even calculator software', 'software subscription payback', 'tool roi'],
    topic: 'SaaS & tooling',
  },
  {
    slug: 'payment-fee-calculator',
    title: 'Payment Fee Calculator: What Your Processor Keeps Per Month',
    h1: 'What your payment processor keeps every month',
    description:
      'Turn charges, average sale, percentage and fixed fees, refunds and a monthly platform fee into the money the processor keeps and the effective rate you actually pay.',
    summary:
      'Combines percentage and fixed per-charge fees, refunded volume and a flat monthly fee into total fees, net revenue and the effective rate, which is the only figure comparable across processors.',
    calculator: 'Payment fee calculator',
    updated: '2026-11-17',
    minutes: 6,
    keywords: ['payment processing fees', 'stripe fee calculator', 'merchant fee calculator', 'effective rate card fees'],
    topic: 'Small-business finance',
  },
  {
    slug: "fine-tune-vs-prompt-cost",
    title: "Fine-tuning versus prompting cost math",
    h1: "Fine-tuning versus prompt engineering: the unit economics",
    description:
      "Calculate whether fine-tuning a smaller model beats packing context into a larger model each month.",
    summary:
      "Compare the upfront cost of fine-tuning against the recurring token costs of prompt engineering to find the exact threshold where training pays for itself.",
    calculator: "LLM API cost calculator",
    updated: '2026-11-17',
    minutes: 6,
    keywords: ["fine tuning cost", "llm training vs prompting", "token volume math", "model adaptation budget"],
    topic: "AI cost",
  },
  {
    slug: "payment-reserve-cashflow-cost",
    title: "The true cash cost of payment processor reserves",
    h1: "How payment processor reserves drain your operating cash flow",
    description:
      "Calculate the hidden borrowing cost when your payment processor withholds a percentage of your revenue in a reserve account.",
    summary:
      "Payment processor reserves hold back a portion of your revenue to cover chargeback risks, creating a hidden cash flow deficit that requires short-term working capital to bridge.",
    calculator: "Payment fee calculator",
    updated: '2026-11-19',
    minutes: 4,
    keywords: ["payment processor reserve", "merchant account hold", "rolling reserve cash flow", "processing reserve cost"],
    topic: "Small-business finance",
  },
  {
    slug: "llm-reverse-engineering-budget",
    title: "Estimating the cost of LLM‑assisted reverse engineering",
    h1: "How much does an LLM‑driven reverse‑engineering workflow really cost?",
    description:
      "A step‑by‑step guide to calculate the monthly spend of using a language model for reverse engineering code or binaries.",
    summary:
      "Calculate the monthly budget for an LLM‑based reverse‑engineering pipeline using realistic usage inputs.",
    calculator: "LLM API cost calculator",
    updated: '2026-11-20',
    minutes: 4,
    keywords: ["llm reverse engineering cost", "ai code analysis pricing", "machine learning budget calculator"],
    topic: "AI cost",
  },
  {
    slug: 'seller-platform-fee-comparison',
    title: 'Gumroad vs Payhip vs Ko-fi vs Stripe: What You Keep Per Sale',
    h1: 'What you keep on a digital product, platform by platform',
    description:
      'Compare take-home on the same digital product across Gumroad, Payhip, Ko-fi, Stripe and PayPal. Fee per sale, keep rate and monthly net, with every rate editable.',
    summary:
      'Reduces each selling platform to one percentage and one fixed fee per sale, then shows fee per sale, keep rate and monthly net for your price and volume so the cheapest route at your ticket size is visible.',
    calculator: 'Seller fee comparison',
    updated: '2026-11-21',
    minutes: 5,
    keywords: ['gumroad fees calculator', 'gumroad vs payhip', 'ko-fi shop fees', 'digital product platform fees'],
    topic: 'Small-business finance',
  },
  {
    slug: "autonomous-agent-pr-cost",
    title: "What automated coding agents cost per merged pull request",
    h1: "The real cost of automated coding pipelines per merged pull request",
    description:
      "Calculate the true cost of autonomous coding agents by accounting for token loops, CI runner execution, review hours, and failed iterations.",
    summary:
      "Autonomous coding pipelines burn tokens and CI minutes on every iteration loop. Calculate the net cost per merged feature before replacing human tasks.",
    calculator: "SaaS break-even and ROI calculator",
    updated: '2026-11-21',
    minutes: 5,
    keywords: ["coding agent economics", "agentic pipeline token cost", "cost per merged pull request", "automated code generation budget"],
    topic: "SaaS & tooling",
  },
  {
    slug: "ai-summarizer-cost-per-document",
    title: "What an AI Summarizer Costs per 1,000 Documents",
    h1: "What an AI summarizer really costs per thousand documents",
    description:
      "Build the monthly bill for an AI summarizer from document length, summary length, retries and cache hits, then read the cost per finished summary.",
    summary:
      "Turns average document tokens, summary length, retry rate and prompt cache hit share into a monthly API bill and a per-document unit cost you can compare with a review hour.",
    calculator: "LLM API cost calculator",
    updated: '2026-11-22',
    minutes: 4,
    keywords: ["ai summarizer cost", "document summarization api cost", "token cost per document", "summarization unit economics"],
    topic: "AI cost",
  },
  {
    slug: "annual-vs-monthly-tool-cost",
    title: "Annual or Monthly: What Prepaying a Tool Saves",
    h1: "What prepaying a year of a tool actually saves you",
    description:
      "Compare an annual and a monthly seat price using the discount, the cash you tie up and the seats you will drop before the year ends.",
    summary:
      "Turns a monthly list price, an annual discount and a seat count into the real saving from prepaying, after the cash cost and the chance that seats shrink during the term.",
    calculator: "SaaS break-even and ROI calculator",
    updated: '2026-11-23',
    minutes: 4,
    keywords: ["annual vs monthly pricing", "saas annual discount", "prepay software seats", "software subscription cash flow"],
    topic: "SaaS & tooling",
  },
  {
    slug: "small-ticket-card-fee-break-even",
    title: "Small-Ticket Card Fees: Where a Lower Rate Costs More",
    h1: "Where a lower percentage rate costs more on every sale",
    description:
      "Find the average ticket at which a higher percentage with a smaller fixed fee beats a lower percentage with a bigger one.",
    summary:
      "Sets two card processing quotes against each other and finds the average order value where the lower percentage with the higher fixed fee starts to cost more each month.",
    calculator: "Payment fee calculator",
    updated: '2026-11-24',
    minutes: 4,
    keywords: ["card processing fee comparison", "small ticket payment fees", "fixed fee versus percentage", "effective rate calculator"],
    topic: "Small-business finance",
  },
  {
    slug: "batch-api-discount-break-even",
    title: "Batch API Discounts: When Half Price Beats Waiting",
    h1: "What a 50 percent batch discount is worth against a 24 hour wait",
    description:
      "Work out how much of your model traffic can wait a day, then price the 50 percent batch discount against the delay it buys.",
    summary:
      "Reads a monthly token bill as two prices for the same tokens, finds the share of calls that must move to batch before the discount covers the cost of a second path, and works one month end to end.",
    calculator: "LLM API cost calculator",
    updated: '2026-11-25',
    minutes: 5,
    keywords: ["batch api discount", "llm cost per token", "asynchronous inference cost", "api bill calculator"],
    topic: "AI cost",
  },
  {
    slug: "prompt-cache-hit-rate-value",
    title: "Prompt Caching: What a Hit Rate Is Actually Worth",
    h1: "The cache hit rate that decides whether prompt caching pays",
    description:
      "Cached input tokens cost a fraction of fresh ones, but only the repeated share is discounted, so the hit rate is the number to model first.",
    summary:
      "Splits an input bill into cache writes, cache reads and fresh tokens, finds the hit rate at which caching pays back its write premium, and works one month of a long shared prompt through the arithmetic.",
    calculator: "LLM API cost calculator",
    updated: '2026-11-26',
    minutes: 4,
    keywords: ["prompt cache hit rate", "cached input token cost", "llm input cost model", "context reuse savings"],
    topic: "AI cost",
  },
  {
    slug: "rag-retrieval-cost-per-query",
    title: "What One Retrieval Lookup Adds to the Answer Bill",
    h1: "Retrieval is billed three times, and the cheapest part is the corpus",
    description:
      "A retrieval step is billed three times: embedding the corpus, embedding the question, and the chunks you paste back into the prompt.",
    summary:
      "Teams count the answer tokens and forget the lookup. The corpus embedding is a one-off, the question embedding is rounding, and the retrieved chunks pasted into the prompt are usually the largest of the three.",
    calculator: "LLM API cost calculator",
    updated: '2026-11-27',
    minutes: 4,
    keywords: ["rag cost per query", "embedding cost estimate", "retrieval token cost", "vector search budget"],
    topic: "AI cost",
  },
  {
    slug: "seat-vs-usage-pricing-breakeven",
    title: "Seat Pricing or Usage Pricing: Where the Bill Crosses",
    h1: "One division decides whether a seat or a meter earns more",
    description:
      "The cheaper model depends on one number: how much the average customer consumes against the seat price you would otherwise charge.",
    summary:
      "Seat pricing charges for access and usage pricing charges for consumption. The crossover is the seat price divided by the per-unit rate, and the share of customers above that line decides which model collects more.",
    calculator: "SaaS break-even and ROI calculator",
    updated: '2026-11-28',
    minutes: 4,
    keywords: ["seat vs usage pricing", "usage based billing model", "saas pricing breakeven", "per seat pricing math"],
    topic: "SaaS & tooling",
  },
  {
    slug: "failed-payment-recovery-cost",
    title: "What a Failed Subscription Payment Really Costs",
    h1: "A declined card is a retry window, not one lost invoice",
    description:
      "A failed charge is a recovery rate, a retry window and a support conversation, and each of them can be priced per month.",
    summary:
      "Failed card charges look small because a single decline is small. Priced as a monthly rate with a recovery percentage, the unrecovered remainder and the support time become a line item worth fixing.",
    calculator: "Payment fee calculator",
    updated: '2026-11-29',
    minutes: 4,
    keywords: ["failed payment cost", "involuntary churn rate", "dunning recovery cost", "subscription payment retry"],
    topic: "Small-business finance",
  },
  {
    slug: "chargeback-cost-per-dispute",
    title: "What a Chargeback Costs Beyond the Refund",
    h1: "A charged-back order takes the sale, a fee and an hour of evidence",
    description:
      "A dispute reverses the payment, adds a fee and asks for evidence, and the win rate decides whether any of it comes back.",
    summary:
      "Chargebacks get booked as refunds, which undercounts them. The fee stays whatever the outcome, the evidence pack costs someone an hour, and the win rate decides how much of the sale returns.",
    calculator: "Payment fee calculator",
    updated: '2026-11-30',
    minutes: 4,
    keywords: ["chargeback cost", "dispute fee break even", "card dispute win rate", "chargeback prevention budget"],
    topic: "Small-business finance",
  },
  {
    slug: "reembedding-knowledge-base-cost",
    title: "What Re-Embedding a Knowledge Base Costs",
    h1: "The token bill is small; the pipeline around it is not",
    description:
      "Embedding a corpus again is cheap per token and expensive per decision, and the refresh schedule is what decides which cost dominates.",
    summary:
      "A full re-embedding pass over a modest corpus costs a few dollars of tokens. The bill that matters is the pipeline, the retrieval check and the decision of how often to run it.",
    calculator: "LLM API cost calculator",
    updated: '2026-12-02',
    minutes: 4,
    keywords: ["re-embedding cost", "knowledge base indexing cost", "embedding refresh schedule", "vector storage per chunk"],
    topic: "AI cost",
  },
  {
    slug: "ocr-cost-per-thousand-pages",
    title: "What a Thousand Scanned Pages Cost to Read",
    h1: "The per-page price is small; the re-reads decide the bill",
    description:
      "Document text detection prices a scanned page in fractions of a cent, and the retries, second passes and human corrections around it set the real cost.",
    summary:
      "At 1.5 cents a page after the free monthly allowance, a thousand scanned pages cost a dollar fifty. The bill that matters adds the second read for pages that failed and the review minutes for pages nobody trusts.",
    calculator: "LLM API cost calculator",
    updated: '2026-12-03',
    minutes: 5,
    keywords: ["ocr cost per page", "document text detection pricing", "invoice extraction cost", "scanned document budget"],
    topic: "AI cost",
  },
  {
    slug: "support-outcome-cost-per-ticket",
    title: "What One Resolved Support Conversation Costs",
    h1: "The per-outcome price hides the knowledge base behind it",
    description:
      "An AI support agent bills about a dollar per outcome, so the question is not the rate but how many conversations resolve, escalate and come back.",
    summary:
      "At 0.99 dollars per outcome and a 76 percent average resolution rate, a thousand conversations cost about 752 dollars. The knowledge upkeep and the double-handled escalations decide whether that is a saving.",
    calculator: "LLM API cost calculator",
    updated: '2026-12-04',
    minutes: 4,
    keywords: ["ai support cost per resolution", "deflection rate economics", "support ticket cost", "chatbot pricing per outcome"],
    topic: "AI cost",
  },
  {
    slug: "refund-fee-leak-per-order",
    title: "What a Refund Really Costs a Small Store",
    h1: "The sale comes back, the processing fee does not",
    description:
      "A refund returns the money but not the fee the processor already kept, so every return carries a fixed loss that a return policy has to price.",
    summary:
      "On a 45 dollar order at 2.9 percent plus 30 cents, a refund leaves about 1.61 dollars with the processor. At 200 refunds a month that is 322 dollars, or almost 4,000 dollars a year of money nobody invoices.",
    calculator: "Payment fee calculator",
    updated: '2026-12-05',
    minutes: 5,
    keywords: ["refund processing fee", "cost of returns", "partial refund cost", "card fee not refunded"],
    topic: "Small-business finance",
  },
  {
    slug: "voice-agent-cost-per-minute",
    title: "What a Voice Agent Really Costs per Minute",
    h1: "The per-minute rate is the smallest part of a voice agent bill",
    description:
      "A voice platform quotes about five cents a minute for hosting, and the speech, model and voice lines usually add as much again.",
    summary:
      "Hosting at 0.05 dollars, speech at 0.0095 and a model and voice at about 0.02 each come to a dime a minute, so a thousand three-minute calls cost near 300 dollars before telephony.",
    calculator: "LLM API cost calculator",
    updated: '2026-12-06',
    minutes: 4,
    keywords: ["voice agent cost per minute", "ai call center cost", "speech to text pricing", "per minute ai pricing"],
    topic: "AI cost",
  },
  {
    slug: "app-store-commission-per-subscription",
    title: "What the App Store Takes From a Subscription",
    h1: "Thirty percent, fifteen, or ten: the store's cut sets your price",
    description:
      "Apple keeps 30 percent of an app sale, 15 percent under its small business program, and 10 percent on some EU subscriptions, so the same price pays three bills.",
    summary:
      "On a 9.99 dollar monthly subscription, the gap between a 30 and a 15 percent commission is about 18 dollars a subscriber a year, which is often the whole margin.",
    calculator: "Payment fee calculator",
    updated: '2026-12-07',
    minutes: 4,
    keywords: ["app store commission", "apple small business program", "subscription app margin", "in app purchase fees"],
    topic: "Small-business finance",
  },
  {
    slug: "design-team-seat-mix-cost",
    title: "What a Design Team Costs When Two People Design",
    h1: "Seat types decide the bill before the plan does",
    description:
      "Figma charges 16 dollars for a full seat, 12 for a developer and 3 for a collaborator, so a seven-person team can pay for two designers.",
    summary:
      "Two full seats, two developer seats and three collaborators cost 65 dollars a month, while seven full seats cost 112, and the difference is a permission decision rather than a feature one.",
    calculator: "SaaS break-even and ROI calculator",
    updated: '2026-12-08',
    minutes: 4,
    keywords: ["figma seat pricing", "design tool cost per seat", "developer seat vs full seat", "design team software budget"],
    topic: "SaaS & tooling",
  },
  {
    slug: "meeting-transcription-cost-per-hour",
    title: "What an Hour of Meeting Audio Costs to Transcribe",
    h1: "What an hour of meeting audio costs across three rates",
    description:
      "Deepgram charges 0.0043 dollars a minute for pre-recorded transcription, so forty hours of meetings costs about 10 dollars a month.",
    summary:
      "At 0.0043 dollars a minute, forty hours of meeting audio costs 10.32 dollars a month and 123.84 a year, and the add-ons that switch on diarization or redaction can double that rate.",
    calculator: "LLM API cost calculator",
    updated: '2026-12-09',
    minutes: 4,
    keywords: ["meeting transcription cost", "speech to text pricing", "transcription cost per hour", "deepgram nova pricing"],
    topic: "AI cost",
  },
  {
    slug: "card-fees-on-small-tickets",
    title: "What Small Card Payments Cost a Store in Fees",
    h1: "Why a 20 dollar sale pays 4.4 percent in card fees",
    description:
      "Stripe charges 2.9 percent plus 30 cents a transaction, so a 20 dollar sale keeps 19.12 dollars and a 5 dollar sale keeps 4.56.",
    summary:
      "On the same 10,000 dollars of revenue, a store taking 5 dollar payments pays 8.9 percent in card fees while one taking 50 dollar payments pays 3.5 percent, because the 30 cent fee hits small tickets hardest.",
    calculator: "Payment fee calculator",
    updated: '2026-12-11',
    minutes: 4,
    keywords: ["card processing fees", "stripe fees calculator", "small ticket payments", "effective payment rate"],
    topic: "Small-business finance",
  },
  {
    slug: "framer-site-cost-with-two-editors",
    title: "What a Framer Site Costs With a Second Editor",
    h1: "Two people publishing on Framer, four different bills",
    description:
      "Framer lists Basic at 10 dollars a month and Pro at 30, and an additional editor at 20 dollars a month, which reorders the whole decision.",
    summary:
      "A Basic site with one added editor costs 30 dollars a month, the same as a Pro site alone, so the second editor decides whether the team buys limits or seats.",
    calculator: "SaaS break-even and ROI calculator",
    updated: '2026-12-10',
    minutes: 4,
    keywords: ["framer pricing", "website builder cost", "framer extra editor", "site plan break even"],
    topic: "SaaS & tooling",
  },
  {
    slug: "dictation-api-cost-per-thousand-notes",
    title: "What a Voice Typing Feature Costs per Thousand Notes",
    h1: "Voice typing at twenty notes a day, priced three ways",
    description:
      "AssemblyAI lists 62 cents an hour for dictation with cleanup included, against 30 cents an hour for a raw transcript you clean yourself.",
    summary:
      "At a few hundred notes a month the gap is pocket change, but at a thousand notes the two paths separate into a number a team can defend in a budget.",
    calculator: "LLM API cost calculator",
    updated: '2026-12-12',
    minutes: 4,
    keywords: ["dictation api pricing", "speech to text cost per hour", "voice typing cost", "assemblyai dictation rate"],
    topic: "AI cost",
  },
  {
    slug: "reminder-texts-cost-against-no-shows",
    title: "What 2,000 Reminder Texts Cost a Small Clinic",
    h1: "Two thousand texts, about thirty dollars, one saved appointment",
    description:
      "Twilio lists 0.0083 dollars for an outbound text in the United States, so 2,000 single segment reminders cost 16.60 dollars before carrier fees.",
    summary:
      "A reminder programme is cheap per message and expensive per mistake: one message that runs past 160 characters doubles the bill, and a no-show costs more than a year of sending.",
    calculator: "SaaS break-even and ROI calculator",
    updated: '2026-12-13',
    minutes: 4,
    keywords: ["sms reminder cost", "twilio sms pricing", "appointment reminder roi", "no show cost"],
    topic: "SaaS & tooling",
  },
];

export const guideBySlug = (slug: string): Guide => {
  const found = guides.find((guide) => guide.slug === slug);
  if (!found) throw new Error(`Unknown guide slug: ${slug}`);
  return found;
};
