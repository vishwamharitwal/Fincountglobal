export interface ServiceItem {
  id: string;
  title: string;
  category: 'Core Accounting' | 'Payroll & Tax' | 'Reporting & Advisory' | 'Teams & White Label';
  summary: string;
  bullets: [string, string, string];
}

export const CONTACT = {
  brand: 'FincountGlobal',
  tagline: 'Accounting and back-office support from India',
  email: 'fincountglobal@gmail.com',
  phoneDisplay: '+91 82909 11347',
  phoneRaw: '918290911347',
  instagramUrl: 'https://instagram.com',
};

export const ABOUT_FEATURES = [
  {
    title: 'Dedicated team continuity',
    detail: 'Assigned Staff and Senior Accountants stay on your client roster month after month—no rotating labor pool.',
  },
  {
    title: 'Workpaper & close discipline',
    detail: 'Standardized tie-outs, lead sheets, and close checklists formatted to match your firm templates.',
  },
  {
    title: 'Two-tier senior review',
    detail: 'Every ledger, reconciliation, and return draft passes preparer-to-senior review before it reaches your desk.',
  },
  {
    title: 'Overnight turnaround & logs',
    detail: 'Work prepared overnight in India with clear morning query logs so your team starts the day review-ready.',
  },
];

export const ABOUT_PILLARS = [
  {
    label: 'Objective',
    title: 'Reliable back-office capacity',
    body: 'Give accounting practices structured bookkeeping, payroll, and workpaper execution without local hiring delays or fixed overhead.',
  },
  {
    label: 'Mission',
    title: 'White-label delivery under strict NDA',
    body: 'Operate invisibly inside your systems under strict non-solicitation so you keep full client ownership, partner sign-off, and advisory margin.',
  },
  {
    label: 'Vision',
    title: 'Long-term practice bench',
    body: 'Serve as the steady India accounting bench that scales with your firm across monthly closes, tax deadlines, and audit cycles.',
  },
];

export const SERVICE_TABS = [
  'Core Accounting',
  'Payroll & Tax',
  'Reporting & Advisory',
  'Teams & White Label',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'accounting-bookkeeping',
    title: 'Accounting & Bookkeeping',
    category: 'Core Accounting',
    summary: 'Full-cycle general ledger maintenance for audit-ready monthly closes.',
    bullets: ['Chart of accounts upkeep', 'Journal entries and accruals', 'Month-end close workpapers'],
  },
  {
    id: 'day-to-day-accounting',
    title: 'Day-to-Day Accounting',
    category: 'Core Accounting',
    summary: 'Daily coding of sales, purchases, receipts, and payments so books stay current.',
    bullets: ['Sales, purchase, receipt & payment coding', 'Invoice & receipt matching', 'Mismatch & missing-receipt alerts'],
  },
  {
    id: 'accounts-payable',
    title: 'Accounts Payable',
    category: 'Core Accounting',
    summary: 'Vendor bill processing, payment approvals, and overdue balance tracking.',
    bullets: ['PO, receipt & bill matching', 'Payment batch preparation', 'Vendor statement reconciliation'],
  },
  {
    id: 'accounts-receivable',
    title: 'Accounts Receivable',
    category: 'Core Accounting',
    summary: 'Customer invoicing, payment allocation, and overdue follow-up schedules.',
    bullets: ['Customer billing & credit notes', 'Payment allocation & clearing', 'AR aging & reminder schedules'],
  },
  {
    id: 'bank-card-reconciliation',
    title: 'Bank & Credit Card Reconciliation',
    category: 'Core Accounting',
    summary: 'Line-by-line tie-outs across all checking, merchant, and card feeds.',
    bullets: ['Multi-currency bank tie-outs', 'Stripe & PayPal clearing checks', 'Unmatched item query logs'],
  },
  {
    id: 'fixed-assets-accounting',
    title: 'Fixed Assets Accounting',
    category: 'Core Accounting',
    summary: 'Asset registers with monthly depreciation and disposal schedules.',
    bullets: ['Capitalization & asset tagging', 'Monthly depreciation runs', 'Addition & disposal roll-forwards'],
  },
  {
    id: 'bookkeeping-cleanup',
    title: 'Bookkeeping Cleanup & Catch-up',
    category: 'Core Accounting',
    summary: 'Historical backlog reconstruction for behind-schedule or messy books.',
    bullets: ['Multi-month backlog posting', 'Suspense & misposting fixes', 'Clean opening trial balance'],
  },
  {
    id: 'payroll-processing',
    title: 'Payroll Processing & Compliance',
    category: 'Payroll & Tax',
    summary: 'Accurate wage calculation, tax withholding, pay check issuance, and payroll reports.',
    bullets: ['Wage calculation & tax withholding', 'Pay check issuance & payroll reports', 'Timesheet & variable pay inputs'],
  },
  {
    id: 'employee-payroll-setup',
    title: 'Employee Payroll Setup',
    category: 'Payroll & Tax',
    summary: 'Structured employee onboarding, tax withholding setup, and payroll schedule configuration.',
    bullets: ['Employee profile & W-4 tax setup', 'Direct deposit & pay schedule config', 'Deductions, benefits & PTO rules'],
  },
  {
    id: 'payroll-tax-filings-941-w2',
    title: 'Form 941, 940, W-2 & W-3 Filing',
    category: 'Payroll & Tax',
    summary: 'Timely US federal payroll tax filings covering quarterly Form 941, annual Form 940, and W-2/W-3.',
    bullets: ['Quarterly Form 941 preparation & filing', 'Annual Form 940 (FUTA) return filing', 'Year-end Form W-2 & W-3 reconciliation'],
  },
  {
    id: 'tax-preparation',
    title: 'Tax Preparation',
    category: 'Payroll & Tax',
    summary: 'Workpaper-backed business and individual return preparation for CPA review.',
    bullets: ['Trial balance to tax tie-outs', 'Workpaper binder assembly', 'Draft return prep for sign-off'],
  },
  {
    id: 'sales-tax-reconciliation',
    title: 'Sales Tax Reconciliation',
    category: 'Payroll & Tax',
    summary: 'State/jurisdiction sales tax, VAT, and GST reconciliations without surprises.',
    bullets: ['Taxable vs exempt sales audit', 'Jurisdiction liability tie-outs', 'Filing-ready summary sheets'],
  },
  {
    id: 'year-end-closing',
    title: 'Year-End Closing & Tax Support',
    category: 'Payroll & Tax',
    summary: 'Complete year-end adjustments, schedules, and CPA handoff packages.',
    bullets: ['Accruals, prepaids & cut-offs', 'Loan & equity schedule checks', 'CPA-ready year-end binders'],
  },
  {
    id: 'audit-support',
    title: 'Audit Support',
    category: 'Reporting & Advisory',
    summary: 'Organized audit document checklists, lead schedules, and query responses.',
    bullets: ['Audit checklist & evidence indexing', 'Lead schedules & tie-out packs', 'Auditor query turnaround'],
  },
  {
    id: 'financial-statements-compilation',
    title: 'Financial Statements Compilation',
    category: 'Reporting & Advisory',
    summary: 'Compiling balance sheets, income statements, and cash flow statements to assess business financial health.',
    bullets: ['Balance sheet & trial balance tie-out', 'Income statement (P&L) compilation', 'Cash flow statement & health review'],
  },
  {
    id: 'management-reporting',
    title: 'Management Reporting & Analysis',
    category: 'Reporting & Advisory',
    summary: 'Monthly P&L, balance sheet, cash flow, and budget variance reports.',
    bullets: ['Monthly MIS & KPI packs', 'Budget vs actual variance notes', 'Departmental & margin views'],
  },
  {
    id: 'fund-accounting',
    title: 'Fund Accounting',
    category: 'Reporting & Advisory',
    summary: 'Specialized investor tracking, capital calls, and NAV reporting support.',
    bullets: ['Capital call & distribution logs', 'Partner capital account schedules', 'Portfolio & fee reconciliations'],
  },
  {
    id: 'accounting-advisory',
    title: 'Accounting Advisory Support',
    category: 'Reporting & Advisory',
    summary: 'Technical schedules and policy alignment for complex transactions.',
    bullets: ['Revenue recognition schedules', 'Lease & deferred cost tracking', 'Chart redesign & cleanups'],
  },
  {
    id: 'virtual-cfo',
    title: 'Virtual CFO Services',
    category: 'Reporting & Advisory',
    summary: 'Cash forecasting, runway modeling, and board-ready financial packs.',
    bullets: ['13-week cash flow modeling', 'Annual operating budgets', 'Unit economics & margin review'],
  },
  {
    id: 'white-label-accounting',
    title: 'White Label Accounting',
    category: 'Teams & White Label',
    summary: 'Invisible back-office accounting delivered strictly under your firm brand.',
    bullets: ['Zero client-facing footprint', 'Work inside your firm templates', 'Dedicated reviewer sign-off'],
  },
  {
    id: 'white-label-bookkeeping',
    title: 'White Label Bookkeeping',
    category: 'Teams & White Label',
    summary: 'Scalable monthly bookkeeping teams built exclusively for CPA practices.',
    bullets: ['Fixed per-client workflows', 'Busy-season surge capacity', 'Standardized close checklists'],
  },
  {
    id: 'workflow-management',
    title: 'Workflow Management',
    category: 'Teams & White Label',
    summary: 'Structured task routing, deadline tracking, and document control across clients.',
    bullets: ['Client close calendar setup', 'Shared SOPs & review gates', 'Weekly bottleneck reporting'],
  },
  {
    id: 'staff-senior-accountants',
    title: 'Staff & Senior Accountants',
    category: 'Teams & White Label',
    summary: 'Dedicated full-time remote seats integrated straight into your team.',
    bullets: ['Pre-vetted accounting specialists', 'Overlap hours with your time zone', 'Managed HR, IT & backup cover'],
  },
];

export const OUTSOURCE_BENEFITS = [
  { title: 'Lower fixed overhead', detail: 'Cut local payroll, recruiting, and desk overhead while keeping workpaper accuracy under your partner review.' },
  { title: 'Scale up or down cleanly', detail: 'Add capacity ahead of tax or audit peaks and flex down when seasonal volume normalizes.' },
  { title: 'Protect partner focus', detail: 'Free partner and manager hours for client advisory, tax planning, and practice growth.' },
  { title: 'Cloud-fluent accountants', detail: 'Work with trained accounting staff and senior reviewers experienced in QuickBooks, Xero, Sage, NetSuite, and tax suites.' },
  { title: 'Deadline-driven compliance', detail: 'Shared close calendars keep Form 941/940, W-2/W-3, sales tax, VAT/GST, and year-end binders on schedule.' },
  { title: 'Overnight turnaround', detail: 'India time-zone execution with US/UK/AU overlap hours means clean workpapers wait in your inbox each morning.' },
];

export const TEAM_ROLES = [
  {
    role: 'Staff Accountant',
    badge: 'Execution Seat',
    idealFor: 'Steady daily coding, reconciliations, and monthly close prep.',
    tasks: [
      'Daily bookkeeping & transaction coding',
      'Bank & credit card reconciliations',
      'Accounts payable & receivable support',
      'Draft monthly financial reports',
    ],
  },
  {
    role: 'Senior Accountant',
    badge: 'Review & Oversight Seat',
    idealFor: 'Multi-client review, tax/audit workpapers, and junior supervision.',
    tasks: [
      'Books & management report review',
      'Payroll & compliance oversight',
      'Year-end & audit lead schedules',
      'Guidance for junior staff seats',
    ],
  },
];

export const SEGMENTS = {
  cpa: {
    label: 'CPA & accounting firms',
    headline: 'Expand firm capacity without diluting your brand or partner control.',
    description:
      'Plug our India-based team behind your partners and managers. We follow your workpaper templates and tick-marks, communicate strictly with your internal team under NDA, and step up during busy tax and audit months.',
    points: [
      '100% white-label delivery with strict non-solicitation — clients see only your firm',
      'Start safely with a low-friction pilot or single backlog cleanup',
      'Two-tier preparer + senior reviewer quality checks before delivery',
      'Scale cleanly from 1 dedicated accountant to a full client team',
    ],
  },
  smb: {
    label: 'SMBs & enterprises',
    headline: 'Clean, timely books and CFO-ready numbers without hiring headaches.',
    description:
      'Get a dependable finance back office that keeps daily ledgers current, runs payroll smoothly, and hands you clear monthly P&L and cash flow visibility as your business grows.',
    points: [
      'Dedicated team inside QuickBooks, Xero, Zoho, NetSuite, or Tally',
      'Predictable monthly close dates and clean AP/AR tracking',
      'Rapid backlog cleanup if your historical books are behind',
      'Easy step-up into advisory and Virtual CFO reporting',
    ],
  },
};

export const INDUSTRIES = [
  { name: 'E-commerce & Retail', note: 'Marketplace payouts, inventory & sales tax tie-outs' },
  { name: 'Real Estate & Construction', note: 'Job costing, rent rolls, draws & CAM reconciliations' },
  { name: 'Healthcare & Clinics', note: 'Multi-location billing, insurance clearing & payroll' },
  { name: 'Manufacturing & Trading', note: 'COGS, landed cost tracking & vendor payables' },
  { name: 'IT & Professional Services', note: 'Time-and-material billing, retainers & deferred revenue' },
  { name: 'Hospitality & Restaurants', note: 'POS daily sales tie-outs, tips & prime cost tracking' },
  { name: 'Non-profits & Funds', note: 'Restricted grant tracking, fund NAV & audit document packs' },
  { name: 'Startups & SMEs', note: 'Burn-rate reporting, runway models & investor packs' },
];

export const ROADMAP_STEPS = [
  { step: '01', title: 'Discovery call', detail: 'Understand your current workload, software stack, and monthly volume.' },
  { step: '02', title: 'Scope and quote', detail: 'Lock a clear scope of deliverables, SLA timelines, and custom quote.' },
  { step: '03', title: 'Secure setup', detail: 'Configure role-based access, shared folders, and close checklists.' },
  { step: '04', title: 'Pilot or cleanup', detail: 'Start safely with a small batch, single client, or historical backlog.' },
  { step: '05', title: 'Monthly delivery', detail: 'Run steady monthly cycles with senior review and status updates.' },
];

export const WORKFLOW_PILLARS = [
  { title: 'Cloud accounting software', detail: 'We work directly inside your existing tools — QuickBooks, Xero, Zoho Books, NetSuite, or Sage.' },
  { title: 'Secure file sharing', detail: 'Access-controlled folders with strict role permissions, NDA coverage, and clean audit trails.' },
  { title: 'Task and deadline tracking', detail: 'Shared close checklists track every reconciliation, return draft, and pending client query.' },
  { title: 'Review calls', detail: 'Scheduled weekly or bi-weekly syncs keep bottlenecks zero and expectations aligned.' },
];

export const COMPARISON_ROWS = [
  {
    parameter: 'Hiring',
    inHouse: '4–8 weeks recruiting, screening & onboarding',
    diy: 'Founder or partner time pulled away from growth',
    fincount: 'Ready team assigned in days, zero recruiting effort',
  },
  {
    parameter: 'Cost',
    inHouse: 'Full salary + benefits + workspace + software overhead',
    diy: 'High hidden opportunity cost & costly rework',
    fincount: 'Predictable lower monthly fee or fixed per-seat cost',
  },
  {
    parameter: 'Growing',
    inHouse: 'Slow to add seats; painful to shrink off-season',
    diy: 'Hits capacity ceiling fast during busy months',
    fincount: 'Scale seats or client volume up or down cleanly',
  },
  {
    parameter: 'Skills',
    inHouse: 'Limited to 1–2 hires; hard to cover tax + MIS + payroll',
    diy: 'Risk of compliance gaps or missed reconciliations',
    fincount: 'Access to staff, senior reviewers & tax/fund specialists',
  },
  {
    parameter: 'Backup',
    inHouse: 'Disruption whenever an employee takes leave or resigns',
    diy: 'No backup when you are traveling or swamped',
    fincount: 'Built-in team continuity & documented checklists',
  },
  {
    parameter: 'Your focus',
    inHouse: 'Daily supervision, training & HR management',
    diy: 'Late-night data entry & spreadsheet chasing',
    fincount: 'Client relationships, high-value advisory & growth',
  },
];

export const PRICING_MODELS = [
  {
    title: 'Per service',
    tag: 'Flexible Scope',
    priceLine: 'Custom quote',
    detail: 'Priced cleanly by transaction volume and scope — ideal for monthly close, cleanup, or one-time projects.',
    bullets: ['Monthly recurring or one-time', 'Clear deliverable list upfront', 'No long-term seat lock-in'],
  },
  {
    title: 'Dedicated seat',
    tag: 'Most Popular',
    priceLine: 'Fixed monthly quote / seat',
    detail: 'Your own full-time Staff or Senior Accountant starting from 1 seat, working exclusively on your queue.',
    bullets: ['Start from just 1 dedicated seat', 'Time-zone overlap & daily standups', 'Senior oversight & backup included'],
  },
  {
    title: 'White label partner',
    tag: 'For CPA Firms',
    priceLine: 'Volume-based quote',
    detail: 'Multi-client capacity for CPA and accounting firms seeking silent delivery under their own brand.',
    bullets: ['Tiered rates as client count grows', 'Extra busy-season capacity included', '100% firm-branded workpapers'],
  },
];

export const CLIENT_REVIEWS = [
  {
    quote:
      'Moving our recurring monthly bookkeeping files to FincountGlobal gave our partners back significant review hours each week during tax season—without changing how clients experience our firm.',
    author: 'Managing Partner',
    firm: 'CPA Practice — Texas, US',
    note: 'Representative partner outcome',
  },
  {
    quote:
      'Checklist discipline and morning query logs mean our managers spend minutes reviewing clean reconciliations instead of chasing missing receipts at week-end.',
    author: 'Director of Client Accounting',
    firm: 'Advisory & Tax Firm — Ontario, CA',
    note: 'Representative partner outcome',
  },
  {
    quote:
      'We started with a single backlog cleanup and quickly added a dedicated Staff Accountant seat. Turnaround is steady and communication stays direct.',
    author: 'Finance Controller',
    firm: 'Multi-Brand Retail Group — UK',
    note: 'Representative client outcome',
  },
];

export const GUIDES = [
  {
    title: 'Outsourced vs in-house accounting: how to compare',
    readTime: '3 min read',
    tag: 'Decision Guide',
    summary: 'Look beyond base salary to fully loaded hiring, software, leave cover, and partner review time.',
    takeaways: [
      'Compare total annual cost including benefits, desk overhead, and recruiting fees.',
      'Factor in review time saved when work arrives pre-checked against standard workpapers.',
      'Test reliability with a single pilot engagement before committing full volume.',
    ],
  },
  {
    title: 'Month-end close checklist for small businesses',
    readTime: '4 min read',
    tag: 'Operations',
    summary: 'A repeatable 5-day sequence to tie out banks, AP/AR, payroll, and management reports without chaos.',
    takeaways: [
      'Lock bank, credit card, and payment-gateway clearing accounts first.',
      'Reconcile AP and AR aging against vendor statements and open invoices.',
      'Review accrual, prepaid, and fixed-asset depreciation journals before issuing P&L.',
    ],
  },
  {
    title: 'How white label accounting works for CPA firms',
    readTime: '3 min read',
    tag: 'CPA Practices',
    summary: 'How back-office accounting teams stay invisible to end clients while lifting firm margins and busy-season capacity.',
    takeaways: [
      'Your firm owns the client relationship, billing, and final sign-off.',
      'Teams operate inside your existing practice management and cloud ledger tools.',
      'Standardized SOPs and senior review reduce partner rework to quick spot-checks.',
    ],
  },
  {
    title: 'Year-end closing: what to keep ready',
    readTime: '4 min read',
    tag: 'Tax & Audit',
    summary: 'The exact schedules, loan statements, and tie-outs that cut tax and audit preparation time in half.',
    takeaways: [
      'Gather year-end bank, card, loan, and merchant 1099/settlement statements early.',
      'Verify fixed asset additions, disposals, and inventory counts match the general ledger.',
      'Clear suspense or Ask-My-Accountant items before handing binders to tax prep.',
    ],
  },
];

export interface SoftwareProduct {
  id: string;
  name: string;
  badge: string;
  summary: string;
  highlights: [string, string, string];
  liveUrl: string;
  status: string;
}

export const SOFTWARE_PRODUCTS: SoftwareProduct[] = [
  {
    id: 'reconciliation-utility',
    name: 'Bank & Gateway Reconciliation Utility',
    badge: 'Internal Tool',
    status: 'Active in Delivery',
    summary: 'Matches checking, credit card, Stripe, and PayPal statements against ledger exports to flag unmatched items fast.',
    highlights: ['Multi-account statement tie-outs', 'Unmatched item exception list', 'Clean export for senior review'],
    liveUrl: '/contact',
  },
  {
    id: 'close-document-tracker',
    name: 'Month-End Close & Document Tracker',
    badge: 'Client Workflow',
    status: 'Active in Delivery',
    summary: 'Tracks open client queries, missing bills, and close checklist sign-offs across every monthly engagement.',
    highlights: ['Shared open-item query logs', 'Scheduled follow-up reminders', 'Time-stamped review trail'],
    liveUrl: '/contact',
  },
  {
    id: 'workpaper-formatter',
    name: 'Workpaper & Schedule Formatter',
    badge: 'Reporting Utility',
    status: 'Active in Delivery',
    summary: 'Standardizes trial balance mappings, fixed-asset roll-forwards, and year-end schedules to match your firm templates.',
    highlights: ['Consistent lead-sheet formatting', 'Pre-review variance checks', 'Works with QuickBooks & Xero exports'],
    liveUrl: '/contact',
  },
];

export const FAQS = [
  {
    q: 'Who do you work with?',
    a: 'We partner primarily with CPA firms, accounting and bookkeeping practices, and growing SMBs and enterprises that want reliable India-based accounting capacity.',
  },
  {
    q: "Can you work under our firm's name?",
    a: 'Yes. White-label delivery is our core model. We work behind the scenes using your templates and systems so your clients only ever see your firm name.',
  },
  {
    q: 'Do I need to take all services?',
    a: 'No. You can start with a single service like bank reconciliation, cleanup, or tax workpapers, and add more lines only when you need them.',
  },
  {
    q: 'Can I hire just one accountant?',
    a: 'Yes. Our Dedicated Seat model starts from 1 full-time Staff or Senior Accountant, and you can add more seats anytime.',
  },
  {
    q: 'Can you fix my old or messy books?',
    a: 'Yes. Our Bookkeeping Cleanup & Catch-up team specializes in reconstructing multi-month or multi-year backlogs and reconciling opening balances.',
  },
  {
    q: 'Which accounting software do you work in?',
    a: 'We work inside your existing cloud tools including QuickBooks Online/Desktop, Xero, Zoho Books, NetSuite, Sage, FreshBooks, Gusto, ADP, and Excel/workpaper suites.',
  },
  {
    q: 'Is my financial data safe?',
    a: 'Yes. We operate with strict NDA agreements, role-based least-privilege access, secure client-controlled cloud folders, and zero local data retention policies.',
  },
  {
    q: 'How do I get the price?',
    a: 'Use our Cost Calculator for an estimate, then submit the Contact form or message us on WhatsApp with your volume or seat count for a clear custom quote within 24 hours.',
  },
];
