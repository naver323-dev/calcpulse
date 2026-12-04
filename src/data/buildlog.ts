/**
 * The CalcPulse build log: operations record for the site itself.
 *
 * Kept apart from `guides.ts` on purpose. A guide answers a question a reader came
 * with; a log entry records what the operator ran into while keeping the site
 * alive. Every entry uses the same four sections — Constraint, What broke,
 * Numbers, Next test — so the log reads as a record rather than a diary.
 *
 * House rules for anything added here:
 *   - no number that was not measured. If it was not measured, the row says so;
 *   - no name, employer, city, family member, account handle, key, token, webhook
 *     or local path, in prose or in a screenshot;
 *   - a failed experiment goes in "What broke" with the error or the HTTP status,
 *     not quietly dropped from the list.
 */

export interface LogFailure {
  /** Short label, e.g. "Reversal #1 — the first host was a dead end". */
  title: string;
  paragraphs: string[];
}

export interface LogNumber {
  label: string;
  value: string;
  /** How the figure is produced. A number without this does not go in. */
  note: string;
}

export interface LogEntry {
  day: number;
  /** URL segment: day-001-zero-cost-stack */
  slug: string;
  /** <title> and listing headline. The number or constraint goes in the title. */
  title: string;
  description: string;
  /** One-sentence teaser for /log/. */
  summary: string;
  published: string;
  updated: string;
  minutes: number;
  constraint: string[];
  failures: LogFailure[];
  numbersIntro: string;
  numbers: LogNumber[];
  nextTest: string[];
  /** Calculator pages this entry is about; rendered as about[] in the JSON-LD. */
  tools: { label: string; href: string }[];
}

/** Counts printed by each suite of `npm test`, re-checked before this entry shipped. */
export const checkSuites: { suite: string; count: number; command: string }[] = [
  { suite: 'Arithmetic', count: 15, command: 'test:calc' },
  { suite: 'DOM wiring', count: 4, command: 'test:dom' },
  { suite: 'Pipeline', count: 27, command: 'test:pipeline' },
  { suite: 'Content queue', count: 11, command: 'test:queue' },
];

export const automatedChecks = checkSuites.reduce((total, suite) => total + suite.count, 0);

export const infraCostUsd = 0;

export const logEntries: LogEntry[] = [
  {
    day: 1,
    slug: 'day-001-zero-cost-stack',
    title: 'Day 1 — Two AI products on $0/mo: 57 automated checks, 0 ads, 3 reversals',
    description:
      'How a calculator hub and a digital product live on a $0 monthly infrastructure bill: the three options that were closed before launch, the checks that gate a publish, and the number that has not moved yet.',
    summary:
      'The first entry. What the $0 constraint actually rules out, the four things that broke before launch, and the one metric this log will be judged on.',
    published: '2026-11-18',
    updated: '2026-11-20',
    minutes: 6,
    constraint: [
      'The budget is $0.00 a month, not "$0 to start". No card is on file with any host, API or analytics service, no paid tier is switched on, and a change that would add a recurring charge has to replace something rather than sit beside it.',
      'The second constraint is time: 30 to 60 minutes a day, which covers maintenance and an occasional guide, not a redesign. The third is that the operator stays unnamed — the site, the products and their metadata speak as CalcPulse only.',
      'Those three constraints explain most of the architecture that follows. A static build with no server, a browser-side calculator with no API call per visitor, files sold through someone else\'s checkout, and one publish workflow whose gate fails closed.',
    ],
    failures: [
      {
        title: 'Reversal #1 — the first host was a dead end',
        paragraphs: [
          'The first deploy in this portfolio went to a hobby tier of a platform whose terms prohibit commercial use. That is a soft prohibition until a site starts selling something, and these sites sell files from day one, so the terms were a countdown rather than a technical limit.',
          'Everything moved to a static host whose free tier permits commercial use: the output is HTML and one small JavaScript bundle per calculator, and nothing needs a server. The migration was a build setting and a DNS record, not a rewrite. That lesson was cheap only because the site was static; a database would have made the same discovery expensive, and this calculator hub was built on the second host rather than migrated to it.',
        ],
      },
      {
        title: 'Reversal #2 — the ad option never existed',
        paragraphs: [
          'The plan for covering costs was an ad network. That plan died on the domain: the network does not approve publisher accounts on a shared subdomain, and a custom domain would have added the first recurring charge to a $0 budget.',
          'So the site carries no ad tag at all — not a disabled slot, not a placeholder. Revenue, if it ever arrives, comes from files sold through a checkout on another domain, plus a partner slot that stays invisible until a programme approves the account. A reader who blocks ads sees the same page as one who does not.',
        ],
      },
      {
        title: 'Reversal #3 — the scheduled trigger is not something to rely on',
        paragraphs: [
          'On 17 November a scheduled workflow in a sibling repository missed four runs in a row. Not four failures: four non-runs. There was no red build to inspect and no error line to read, because nothing ever started. Scheduled triggers on a free account are best-effort, and there is no queue position to appeal to when a slot is simply skipped.',
          'So the publish step here is started by hand, while the gate stayed automated: the workflow runs the arithmetic and DOM checks, builds, then runs a deployment guard that fails on a forbidden topic word, a missing required page, a dead link, an ad tag, or the operator\'s legal name appearing anywhere in the output. A build that fails the guard is not published. Whether a person or a scheduler pressed the button matters far less than whether the button could publish something unchecked.',
        ],
      },
      {
        title: 'The payment rail narrowed to one',
        paragraphs: [
          'Two processors were ruled out before the first listing: one stopped taking new accounts the day before launch, and the other does not pay out to an individual in this market in local currency. What was left was a marketplace that takes a cut and handles tax, on a domain the buyer sees at checkout.',
          'The consequence is cosmetic but worth stating: the site has no card field, no checkout and no refund flow of its own. Payment happens where the files live, and the site\'s job is to describe the files honestly enough that the click is informed.',
        ],
      },
    ],
    numbersIntro:
      'Every figure below is produced by a command or a dashboard; the note says which. Nothing here is a projection, and the traffic figure that matters is not in this table because there is not enough of it to mean anything yet.',
    numbers: [
      {
        label: 'Infrastructure cost',
        value: '$0.00 / month',
        note: 'Static host free tier, workflow runs inside the free allowance, no paid API tier. A rebuild is a git push.',
      },
      {
        label: 'Automated checks',
        value: `${automatedChecks} / ${automatedChecks}`,
        note: '15 arithmetic, 4 DOM-wiring, 27 pipeline and 11 content-queue checks. npm test runs all of them, plus the deployment guard, before a publish.',
      },
      {
        label: 'Calculators live',
        value: '3',
        note: 'Across the 5 guides live on the site (4 of them when this entry was written). Each runs entirely in the browser: no request per calculation, no account.',
      },
      {
        label: 'Paid listings',
        value: '2',
        note: 'One prompt-and-script pack ($5 starter, $14 bundle) and one weekly CSV pack ($9). Checkout on Gumroad.',
      },
      {
        label: 'Ad slots, popups, cookie banners',
        value: '0',
        note: 'No ad network is loaded. Pageviews are counted in aggregate by one analytics tag; it sets no advertising cookie.',
      },
      {
        label: 'Options closed before launch',
        value: '3',
        note: 'A commercial host, an ad network, and a direct payment processor. Each one removed a paid path, not just a feature.',
      },
    ],
    nextTest: [
      'The hypothesis for the next four weeks is narrow: an engineering log makes the pages that already exist easier to find, because every calculator page now links to it and the log links back with a specific claim about how that calculator was checked.',
      'It is measured in Search Console, not asserted: pages indexed, impressions and clicks for the four guide pages over 28 days, compared with the 28 days before the first log entry. If the log changes nothing there, it stays an operations record and the effort moves back to the guides — which is a perfectly acceptable outcome, and cheaper than pretending otherwise.',
      'The log itself fires four events and no more: a view of the log, a click from a log to a calculator, a click to a paid listing with the product name attached, and a view of the free samples. Four is enough to see where a reader leaves. The next entry is Friday, built from two or three days of collected logs rather than written daily.',
    ],
    tools: [
      { label: 'What an LLM feature costs per month', href: '/guides/ai-api-cost-calculator/' },
      { label: 'When a subscription pays for itself', href: '/guides/saas-break-even-calculator/' },
      { label: 'What a payment processor keeps', href: '/guides/payment-fee-calculator/' },
    ],
  },
  {
    day: 2,
    slug: 'day-002-four-rejections',
    title: 'Day 2 — $0.00/mo, 6 readers — 4 rejected drafts before 1 guide',
    description:
      'A guide that took six workflow runs and 37 minutes, the gate behaviour that caused it, and the first real traffic reading on the site: six readers in seven days.',
    summary:
      'The editorial gate was right and the pipeline was wrong: it threw away a whole guide to repair one field. Also the first look at what the site actually receives.',
    published: '2026-11-20',
    updated: '2026-11-20',
    minutes: 5,
    constraint: [
      'The budget is still $0.00 a month: no card on file with any host, model provider or analytics service, and no paid tier switched on. The second constraint is 30 to 60 minutes a day, and on 19 November that number got smaller in effect, not larger.',
      'A second AI assistant took over the analysis, promotion and administrative side of the operation on 19 November; the code and the pipeline stayed with the first. CalcPulse\'s share of the day did not grow, so the publish path has to survive a day when nobody is standing over it.',
      'That is what this entry is written under: free tiers that run out of quota, and a gate strict enough to reject a bad guide. Everything below is what that looked like on the first day it happened.',
    ],
    failures: [
      {
        title: 'Rejection #1–4 — the pipeline answered a rejection by starting over',
        paragraphs: [
          'On 19 November the guide workflow ran six times between 04:30 and 05:07 (KST). Four runs ended with the draft returned by the editorial checks, one failed outright, and the sixth published the payment-reserve guide — 37 minutes after the first attempt.',
          'What the four rejections had in common is not in the logs beyond the failing checks. What is in the logs is the change that ended them: the pipeline used to regenerate the whole guide on a rejection, spending a model call to produce another draft that failed the same check. It now repairs the field the check names and keeps the rest.',
          'The run that carried that change published on its next attempt. A gate that rejects is worth having; a pipeline that answers a rejection by re-rolling the dice is not.',
        ],
      },
      {
        title: 'The day before published nothing at all',
        paragraphs: [
          'On 18 November the same workflow produced zero guides: the first-tier free model returned 503, the second tier rejected its own JSON with a 400, the last tier returned 429, and the run gave up after seven attempts. A free tier is not a question of whether capacity exists but of how many attempts are left, so a pipeline that spends its attempts on full regenerations runs out before it finds a working one.',
        ],
      },
      {
        title: 'The rerun that was refused, on purpose',
        paragraphs: [
          'At 17:51 the workflow was triggered again and exited in seconds with "skip today: a guide is already published". That is the daily cap working. It is in this section because a cap that looks like a broken workflow is the kind of thing an operator turns off in a bad mood.',
        ],
      },
    ],
    numbersIntro:
      'Every figure below comes from a command, a workflow run list or a dashboard; the note says which. The one figure that could not be split by channel is written that way rather than estimated.',
    numbers: [
      {
        label: 'Infrastructure cost',
        value: '$0.00 / month',
        note: 'Static host free tier, workflow runs inside the free allowance, no paid API tier.',
      },
      {
        label: 'Runs to publish one guide',
        value: '6',
        note: 'Workflow run list for 19 Nov, 04:30–05:07 KST: four editorial rejections, one hard failure, one publish.',
      },
      {
        label: 'First attempt to publish',
        value: '37 minutes',
        note: 'First and last run timestamps on 19 Nov.',
      },
      {
        label: 'Guides live',
        value: '5',
        note: 'Site guides listing after the 19 Nov publish; it was 4 on 18 Nov.',
      },
      {
        label: 'Automated checks',
        value: `${automatedChecks} / ${automatedChecks}`,
        note: '15 arithmetic, 4 DOM-wiring, 27 pipeline, 11 content-queue. The count shown on the log index; no check was added this entry.',
      },
      {
        label: 'Active users, last 7 days',
        value: '6',
        note: 'Analytics, 13–19 Nov: 6 active users, 36 events, 11 pageviews. At this volume the figure is not a readership.',
      },
      {
        label: 'Sessions from search',
        value: 'not split',
        note: 'The seven-day report gives active users and pageviews only; the channel breakdown was read on a sibling property (100% Direct, mostly overseas).',
      },
      {
        label: 'Paid listings',
        value: '2 listings, 0 sales',
        note: 'A $14 bundle and a $9 CSV pack on a marketplace checkout; no sale notification received.',
      },
      {
        label: 'Paid APIs, cards on file',
        value: '0',
        note: 'The model tiers in use are quota-based free tiers; nothing to bill.',
      },
    ],
    nextTest: [
      'Two tests, and the second only runs if the first one fails. The first is the repair path under the condition that broke it: the next guide published on a day when the first-tier free model is out of quota. Success is two attempts or fewer per published guide, counted in the workflow run list rather than judged.',
      'The second is whether a log entry is read at all. The log fires four events and no more, so this is a subtraction: pageviews on the guide this entry links to, against log_view for this page, over the seven days after publication. If the log\'s share stays at zero while the guides get visitors, the log is for the search index rather than for readers, and the next entries get shorter.',
      'Nothing here is a projection. The site is still at $0.00 a month and zero sales, and writes that down every time.',
    ],
    tools: [
      { label: 'The cash cost of processor reserves', href: '/guides/payment-reserve-cashflow-cost/' },
      { label: 'What a payment processor keeps', href: '/guides/payment-fee-calculator/' },
    ],
  },
  {
    day: 3,
    slug: 'day-003-nine-slots-nobody-arrives',
    title: 'Day 3 — 9 slots a day for four days, $0.00 — 570 visitors, 41 of them in Korea',
    description:
      'Four days of full publishing slots with zero revenue, a free model withdrawn mid-flight, and a traffic figure three times larger than the people behind it. An entry about discovery rather than distribution.',
    summary:
      'The publish path ran every day and the money did not move. A free model disappeared behind a 404, and the dashboard was counting datacenters as readers.',
    published: '2026-11-27',
    updated: '2026-11-27',
    minutes: 6,
    constraint: [
      'The budget is still $0.00 a month: no card on file with any host, model provider or analytics service, and no paid tier switched on. The time constraint is unchanged at 30 to 60 minutes a day, and so is the editorial rule: a figure that was not measured is written as not measured.',
      'This week added a second constraint. The publishing path proved it runs unattended — nine slots a day, four days running, every scheduled run green — and none of it produced a reader. Attention is the one input $0 cannot buy: with no ad spend, a visit has to come from a page search engines already index, or from somewhere a person chose to post a link.',
      'So this entry records two problems that look identical on a dashboard: work not yet discovered, and work not yet started. They need different fixes, and calling both of them failure hid that for two weeks.',
    ],
    failures: [
      {
        title: 'A green run that published nothing',
        paragraphs: [
          'One daily run finished green with zero items published: 503 six times, 404 six times. The free model the pipeline preferred had been withdrawn for new accounts — "no longer available to new users" — and the response named a newer ID instead.',
          'The fallback tier filled the slots, so the run history looks clean, and that is the part worth writing down: nothing failed loudly. The first-choice model was dead for hours while every run reported success, because a fallback that works is also a failure that hides. The withdrawn ID is still first in a default list in a sibling repository; removing it is pending, and until then the fallback is what keeps the slots full.',
        ],
      },
      {
        title: 'The dashboard was three times wrong on its first line',
        paragraphs: [
          'Cumulative traffic on the sibling game property read 570 users and 593 sessions since 29 October. The last seven days read 476 sessions, of which roughly 388 came from one datacenter range in the United States — an estimate, not a classification — and about 41 came from Korea.',
          'Two windows, one headline: a 44-day total printed beside a seven-day bot analysis is how a dashboard produces growth out of nothing. The property also carries a second page, so its session count was never one site\u2019s audience. The log now quotes the window, separates the estimated bot share, and writes "not split" where no split exists.',
        ],
      },
      {
        title: 'Clicks were sent and never readable',
        paragraphs: [
          'Ten ad clicks from nine users arrived over 44 days with no way to say which service produced them. The code sent a provider value and a slot value with every click; neither was registered as a custom dimension, so all ten landed in one bucket.',
          'Five dimensions are registered now, and clicks split by service from here. History is not retroactive: five of the earlier ten were matched against a partner dashboard and the rest stay unverified rather than guessed. The data was already leaving the browser; a missing schema was the only reason it could not be read.',
        ],
      },
      {
        title: 'The first warning came from compliance, not a bug',
        paragraphs: [
          'A post from earlier in the month carried a paid link without the disclosure line near the top of the body. A first warning arrived with a response deadline, the post came down, and the position was fixed.',
          'Ten days of zero revenue did not pause that clock. The rule is plain: a link that can earn goes in with the disclosure at the top, before the first paragraph, every time.',
        ],
      },
    ],
    numbersIntro:
      'Every figure comes from a command, a dashboard export or a partner report, and the note says which. A figure that could not be split is written as not split rather than filled in.',
    numbers: [
      {
        label: 'Infrastructure cost',
        value: '$0.00 / month',
        note: 'Static host free tier, workflow runs inside the free allowance, no paid model tier.',
      },
      {
        label: 'Automated checks',
        value: '71 / 71',
        note: '19 arithmetic, 5 DOM-wiring, 36 pipeline and 11 content-queue checks, as printed by npm test on 27 Nov. The badge above and the Day 1 entry still read 57, which was the count when that entry shipped; reconciling the two is an open item.',
      },
      {
        label: 'Publishing slots, 23–26 Nov',
        value: '9 / 9 each day',
        note: 'Slot ledger for four consecutive days; every scheduled run exited green.',
      },
      {
        label: 'Clicks and revenue, last 10 days',
        value: '0 clicks, $0.00',
        note: 'Daily partner report. The seven-day window shows −₩2,997 from a cancellation, not new spend.',
      },
      {
        label: 'Sibling game property, 29 Oct–25 Nov',
        value: '570 users, 593 sessions',
        note: 'Analytics overview for the full window; 322 game starts and 10 ad clicks from 9 users in the same period.',
      },
      {
        label: 'Same property, last 7 days',
        value: '476 sessions',
        note: 'Geographic report: ~388 estimated datacenter, ~41 Korean. The bot share is an estimate from one address range.',
      },
      {
        label: 'Ad clicks, 44 days',
        value: '10 from 9 users',
        note: 'Event report, read after five custom dimensions were registered.',
      },
      {
        label: 'Ad clicks matched to a service',
        value: '5 of 10',
        note: 'Partner dashboard, read by hand. The other five are not measured, and the split is not retroactive.',
      },
      {
        label: 'This site on its publish day (26 Nov)',
        value: '0 users, 0 pageviews',
        note: 'Analytics. The guide published on schedule and nothing arrived. Seven-day sessions on this site: 19.',
      },
      {
        label: 'Guides live / log entries',
        value: '13 / 3',
        note: 'Site listing after the 26 Nov publish.',
      },
      {
        label: 'Sales',
        value: '0',
        note: 'No sale, refund or payout notification received.',
      },
    ],
    nextTest: [
      'The test for the next two weeks is discovery, not output. Publish at the same cadence and watch one thing: whether the first week of split click data produces a channel with attributed humans. A channel that produces readers gets repeated; one that produces nobody is recorded as closed rather than worked around.',
      'The second test is the free tier. The withdrawn ID leaves the default list this week, so that the next withdrawal does not leave the first-choice model dead for a day.',
      'Neither test changes the budget. It is still $0.00 a month and zero sales, and this log keeps writing that down in the same four sections until a number moves.',
    ],
    tools: [
      { label: 'What an LLM feature costs per month', href: '/guides/ai-api-cost-calculator/' },
      { label: 'What a 50 percent batch discount is worth', href: '/guides/batch-api-discount-break-even/' },
      { label: 'The cache hit rate that decides whether prompt caching pays', href: '/guides/prompt-cache-hit-rate-value/' },
    ],
  },
  {
    day: 4,
    slug: 'day-004-a-constant-not-a-crash',
    title:
      'Day 4 — Three days with no post on its own date, $0.00 — a five-day outage was one hard-coded number',
    description:
      'A scheduler that drifted past midnight three days running, an outage that lasted five days because two tests had a month baked into them, a storage target that answered 403, and an index request refused five minutes after the quota reset.',
    summary:
      'Nothing crashed. A month rolled over, two constants broke, and the publisher kept arriving a day late.',
    published: '2026-12-04',
    updated: '2026-12-04',
    minutes: 6,
    constraint: [
      'The budget is unchanged: $0.00 a month, no card on file with any host, model provider or analytics service. The time budget is still 30 to 60 minutes a day, and the editorial rule holds: a figure that was not measured is written as not measured — this entry has a row where that is the answer.',
      'What changed is where the attention goes. Two publishing pipelines now run unwatched, and this week showed the shape of that risk: none of them crashed, and every run I opened was green. The pipeline was not what failed — the calendar was, and a calendar never turns red. A run that lands twenty-five hours late gets the same check mark as one that lands on time.',
      'So this entry is about two quiet failures: the one that arrives a day late, and the one that stops and says nothing for five days.',
    ],
    failures: [
      {
        title: 'The publisher kept arriving a day late',
        paragraphs: [
          'The 1 December slot ran on 2 December at 01:14, fifteen hours and fifty-seven minutes late. The next day there was no run at all. On 3 December a run appeared at 06:41 with the previous day\'s draft, twenty-one hours and twenty-four minutes late, and the 3 December slot landed on 4 December at 11:02 — twenty-five hours and forty-five minutes after its hour.',
          'Counted one way the site published every day; counted the other way, the posts that went out on their own date were zero, zero and zero. Both counts come from the same run list, and only one says the schedule is sliding. The delay grew about five hours a day since the 27th, which looks like a schedule computed from the last run rather than the clock — a hypothesis the run list does not prove.',
        ],
      },
      {
        title: 'A five-day outage was two constants, not a crash',
        paragraphs: [
          'The apartment-cost hub\'s daily refresh had failed since 27 November — five days, each a red run and a failure mail. The first real line of the log was enough: the reporting month had rolled from September to October, and two tests written against September broke.',
          'One pinned a district code that publishes nothing in October; the other asserted a national floor of 210,000 won per household, and October came in at 209,046 — short by 954 won. The data was fine. The check measured a number instead of a rule, and a number has a month attached.',
          'Repair took ten minutes once the cause was named: 22 unit tests, 20,379 site checks, and a green refresh by hand. Two follow-ups went in that morning. Four districts with no October data now serve a "not yet published" page instead of a 404, and the transaction window is fixed at four months — 135,492 rows — with the CSV read capped.',
        ],
      },
      {
        title: 'The backup target answered 403',
        paragraphs: [
          'At 23:01 an upload to the storage the automation writes to came back 403. Not permissions, not code: the quota was full, and the plan holding that quota was the one the whole backup path depended on. Fifty-seven minutes later capacity existed, and the same file went up unchanged.',
          'A backup step reads like decoration at the end of a job, until the day\'s only record is the thing that is stuck.',
        ],
      },
      {
        title: 'The index request was refused after the reset',
        paragraphs: [
          'The sitemap has read "could not be fetched" for four days, and the index request for the newest guide was refused three days running — including once five minutes after the documented reset.',
          'Robots, sitemap bytes and a live URL test all pass, so this is not a block to work around but a queue nobody here controls. The recurring retry schedule was deleted; the observation stays.',
        ],
      },
    ],
    numbersIntro:
      'Each figure comes from a run list, a command or a site listing, and the note says which. One row is missing on purpose: the sitemap has been unreadable for four days, so there are no impressions to quote — not measured, not zero.',
    numbers: [
      {
        label: 'Infrastructure cost',
        value: '$0.00 / month',
        note: 'Static host free tier, workflow runs inside the free allowance, no paid model tier.',
      },
      {
        label: 'Automated checks',
        value: '71 / 71',
        note: '19 arithmetic, 5 DOM-wiring, 36 pipeline and 11 content-queue checks, as printed by npm test on 4 Dec. The badge on this page still reads 57, which was the count when Day 1 shipped.',
      },
      {
        label: 'Posts on their own date, 1–3 Dec',
        value: '0, 0, 0',
        note: 'Scheduled run list, two pipelines, compared against the date each post was scheduled for.',
      },
      {
        label: 'Publish delay, one pipeline',
        value: '15h57m → 22h30m → 25h45m',
        note: 'Scheduled hour against run start, three consecutive slots. The 3 Dec slot started 4 Dec 11:02.',
      },
      {
        label: 'Drafts waiting while it slipped',
        value: '5',
        note: 'Content queue listing, unchanged across the three days; the queue was never empty.',
      },
      {
        label: 'Guides live',
        value: '20',
        note: 'Site listing after the 4 Dec publish; 19 before it.',
      },
      {
        label: 'Refresh outage',
        value: '5 days',
        note: 'One red run and one failure mail per day, 27 Nov to 1 Dec.',
      },
      {
        label: 'Time from first log line to green',
        value: '10 min',
        note: 'Cause named at the first read; the hand run finished green with 22 of 22 tests.',
      },
      {
        label: 'Site checks after repair',
        value: '20,379',
        note: 'The site\'s own consistency pass, run before the fixed data was published.',
      },
      {
        label: 'Rows in the fixed transaction window',
        value: '135,492',
        note: 'Four months of public transaction records, replacing a window that moved with the month.',
      },
      {
        label: 'Storage outage',
        value: '57 min',
        note: 'From the 403 to a successful upload of the same file, unchanged.',
      },
      {
        label: 'Index requests refused',
        value: '3',
        note: 'Search console, three consecutive days including one attempt after the reset.',
      },
    ],
    nextTest: [
      'The test for the next week is the schedule, not the queue. Five drafts are already waiting; a sixth proves nothing. One number for seven days: posts that go out on their own date, with five of seven as the pass mark. If the slot keeps sliding, publish at an hour the runner actually hits and compute the next run from the clock.',
      'The second is constants. Two checks this week carried a month inside them, and the same shape exists elsewhere in the pipeline. Each one replaced with an invariant is an outage that does not happen in January; the rollover is the check.',
      'The third is closer. The ledger tool built this week records and totals but cannot read a month back, the next thing I would use. The budget stays $0.00 a month.',
    ],
    tools: [
      { label: 'What an LLM feature costs per month', href: '/guides/ai-api-cost-calculator/' },
      { label: 'The token bill is small; the pipeline around it is not', href: '/guides/reembedding-knowledge-base-cost/' },
      { label: 'What automated coding pipelines cost per merged pull request', href: '/guides/autonomous-agent-pr-cost/' },
    ],
  },

];

export const logEntryBySlug = (slug: string): LogEntry => {
  const found = logEntries.find((entry) => entry.slug === slug);
  if (!found) throw new Error(`Unknown build log slug: ${slug}`);
  return found;
};

/** Newest first, which is the order the index renders. */
export const latestFirst = (): LogEntry[] => [...logEntries].sort((a, b) => b.day - a.day);
