// Shared with the public digital card. No network, storage, or model calls.
export const site = 'https://www.latimorelifelegacy.com'
export const booking = site + '/book'

type Step = {
  label: string
  answer: string
  next: string[]
  resource?: [string, string]
}

export const steps: Record<string, Step> = {
  start: {
    label: 'All topics',
    answer: 'What would you like help with today?',
    next: ['family', 'business', 'retirement', 'quote', 'contact'],
  },
  family: {
    label: 'Protect my family',
    answer: 'If your paycheck stopped, what would your family need to keep paying for? Start with housing, everyday bills, child care and final expenses. Then look at coverage you already have.',
    next: ['mortgage', 'work', 'types', 'final'],
    resource: ['Family coverage checklist (PDF)', '/resources/family-coverage-checklist.pdf'],
  },
  mortgage: {
    label: 'What if I have a mortgage?',
    answer: 'A life insurance benefit can help your family keep up with payments or pay down the loan. Mortgage insurance like PMI protects the lender instead. For a review, bring your balance and the number of years left.',
    next: ['amount', 'types', 'quote'],
  },
  work: {
    label: 'I have coverage at work',
    answer: 'Your benefits summary should show the amount of coverage. Ask HR what happens if you leave, retire or change jobs, and whether you can keep the coverage on your own.',
    next: ['amount', 'types', 'review'],
  },
  types: {
    label: 'Compare types of life insurance',
    answer: 'Term life covers a set period. Whole life and indexed universal life are designed for longer-term coverage. They differ in costs, flexibility and guarantees. Compare what it takes to keep each policy in force.',
    next: ['amount', 'work', 'quote'],
    resource: ['Read the comparison', '/blog/term-vs-whole-life-vs-iul'],
  },
  amount: {
    label: 'How much coverage?',
    answer: 'List what you want covered, for how long, and what savings or insurance are already available for those needs. Jackson can help you review the gap and your budget. No need to share numbers here.',
    next: ['family', 'mortgage', 'quote'],
    resource: ['Get the checklist (PDF)', '/resources/family-coverage-checklist.pdf'],
  },
  final: {
    label: 'Plan for final expenses',
    answer: 'Final expense coverage is life insurance often used for funeral costs and other bills. Ask about premiums, waiting periods and which benefits are payable in the first few years.',
    next: ['types', 'quote', 'review'],
  },
  business: {
    label: 'Protect my business',
    answer: 'Who could cover payroll, sign checks or keep orders moving if a key person were out? Identify those roles first. Then review what the business would need to stay open.',
    next: ['key', 'review', 'contact'],
    resource: ['Explore business continuity', '/services/business-continuity'],
  },
  key: {
    label: 'What is key person insurance?',
    answer: 'A business can insure someone whose death would disrupt operations. The benefit can help cover lost revenue, recruiting or training while the business adjusts.',
    next: ['business', 'quote', 'review'],
  },
  retirement: {
    label: 'Plan retirement income',
    answer: 'Start with monthly essentials. Compare them with income you expect from Social Security, pensions and other sources. Which expenses would still need funding?',
    next: ['annuity', 'review', 'contact'],
    resource: ['Explore retirement income', '/solutions/retirement-income'],
  },
  annuity: {
    label: 'How do annuities work?',
    answer: 'An annuity is a contract with an insurer that can provide income now or later. Before comparing options, ask when income can start, what is guaranteed and what it costs to withdraw money early.',
    next: ['retirement', 'review', 'contact'],
  },
  quote: {
    label: 'Get a quote',
    answer: 'This guide doesn’t issue prices or approvals. For a quote, speak with Jackson about what you want covered and your budget. You can book a time below or use the contact page.',
    next: ['review', 'amount', 'contact'],
    resource: ['Contact Jackson', '/contact'],
  },
  review: {
    label: 'Prepare for a review',
    answer: 'Bring your questions, any existing policy summaries and your main goal. For example: “Would my family be able to stay in our home?” Keep personal records out of this chat.',
    next: ['book', 'family', 'contact'],
    resource: ['Download the checklist (PDF)', '/resources/family-coverage-checklist.pdf'],
  },
  book: {
    label: 'How do I book?',
    answer: 'Choose Book with Jackson below, pick an available date and time, then finish the form. Look for the confirmation before you count it as booked.',
    next: ['review', 'contact'],
  },
  contact: {
    label: 'Talk to Jackson',
    answer: 'Reach Jackson M. Latimore Sr. directly at jackson1989@latimorelegacy.com. Use the contact page to call or text, or book a time below. This chat does not send him a message.',
    next: ['book', 'review', 'services'],
    resource: ['Open contact options', '/contact'],
  },
  services: {
    label: 'What services are available?',
    answer: 'Jackson helps families and business owners understand life insurance, protection for a home or business, and retirement income options. Which would you like to explore?',
    next: ['family', 'business', 'retirement', 'final'],
    resource: ['View all services', '/services'],
  },
  other: {
    label: 'Another question',
    answer: 'I don’t have a prepared answer for that. You can ask Jackson directly or choose a topic below.',
    next: ['contact', 'services', 'review'],
    resource: ['Ask Jackson directly', '/contact'],
  },
}

const topics: [RegExp, string][] = [
  [/\b(book(ing)?|schedul\w*|appointment|meet\w*|calendar|consultation|availability|reschedule)\b/, 'book'],
  [/\b(checklist|download|bring|prepar\w*|review)\b/, 'review'],
  [/\b(how much (life insurance|coverage|insurance)|amount|enough|gap)\b/, 'amount'],
  [/\b(quot\w*|pricing|prices?|costs?|rates?|premiums?|afford\w*|budget|how much)\b/, 'quote'],
  [/\b(mortgage\w*|pmi|home|house)\b/, 'mortgage'],
  [/\b(burial|funeral|final expenses?|end of life)\b/, 'final'],
  [/\b(key (man|person|employee)|buy sell)\b/, 'key'],
  [/\b(business\w*|payroll|company|continuity)\b/, 'business'],
  [/\b(annuit\w*)\b/, 'annuity'],
  [/\b(retir\w*|pension\w*|social security)\b/, 'retirement'],
  [/\b(work|employer|group|job)\b/, 'work'],
  [/\b(term|whole|universal|iul|permanent|compare|types?)\b/, 'types'],
  [/\b(famil\w*|kids?|child\w*|life insurance|life coverage|parents?|spouse|beneficiar\w*)\b/, 'family'],
  [/\b(services?|offer\w*|what do you do|options)\b/, 'services'],
  [/\b(contact|text|email|call|speak|talk|jackson|phone|human|person|reach)\b/, 'contact'],
  [/^(hi|hello|hey|help|menu|restart|start over|topics|back)$/, 'start'],
]

export function guideTopic(question: string) {
  const normalized = question.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  return topics.find(([pattern]) => pattern.test(normalized))?.[1] ?? 'other'
}
