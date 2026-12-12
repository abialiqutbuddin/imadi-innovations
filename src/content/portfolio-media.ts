/** Real application captures reviewed for public use. See docs/website-refresh-20261205.md. */
export type PortfolioMedia = {
  project: string
  filename: string
  alt: string
  caption: string
  credit: string
  cover?: boolean
}
export const tijaratTourAdditions: PortfolioMedia[] = [
  ['dashboard', 'Compare net sales, gross profit and collections for the selected period.'],
  ['customers', 'See who owes you money, check credit limits and record a payment.'],
  ['movement', 'Trace each item from opening stock through purchases, sales and adjustments.'],
  ['margin', 'Compare sales, cost and gross profit by date.'],
  ['trial', 'Check opening balances, debits, credits and closing balances for each account.'],
].map(([key, caption]) => ({
  project: 'tijarat', filename: 'tijarat-' + key + '.webp', caption, alt: caption,
  credit: ['dashboard','customers'].includes(key) ? 'Tijarat desktop portfolio, fictional demo company.' : 'Tijarat report preview, sample records, 3 December 2026.',
}))

export const portfolioMedia: PortfolioMedia[] = [
  {
    project: 'dockiship',
    filename: 'dockiship-transactions.webp',
    alt: 'DockiShip transactions workspace with an accounting review company',
    caption: 'Transactions, account filters and review actions. Demonstration company and records.',
    credit: 'Imadi Innovations local DockiShip accounting review, 25 November 2026.',
  },
  {
    project: 'dockiship',
    filename: 'dockiship-marketplace-invoice.webp',
    alt: 'DockiShip marketplace invoice showing sales periods, fees and linked orders',
    caption: 'Marketplace invoice, fees and payment context. Demonstration company and records.',
    credit: 'Imadi Innovations local DockiShip accounting review, 25 November 2026.',
  },
  {
    project: 'eclinicassist',
    filename: 'eclinicassist-schedule.webp',
    alt: 'eClinicAssist weekly scheduling workspace with no shifts entered',
    caption: 'Weekly provider and staff scheduling. Demonstration workspace.',
    credit: 'Imadi Innovations local eClinicAssist scheduling preview, October 2026.',
  },
  {
    project: 'eclinicassist',
    filename: 'eclinicassist-shift.webp',
    alt: 'eClinicAssist shift editor with location, provider, date and time controls',
    caption: 'Shift setup with location, provider and time fields. Demonstration workspace.',
    credit: 'Imadi Innovations local eClinicAssist scheduling preview, October 2026.',
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-dashboard-20261209.webp',
    alt: 'HR Portal organization dashboard with attendance, requests and workforce activity',
    caption: 'Organization dashboard with daily attendance and requests. Fictional demonstration records.',
    credit:
      'Imadi Innovations HR Portal dashboard refresh, 9 December 2026; actual current frontend with locally intercepted fictional API records.',
    cover: true,
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-personal-dashboard-20261209.webp',
    alt: 'HR Portal My day dashboard with personal attendance, requests and announcements',
    caption: 'My day: personal attendance, requests and announcements. Fictional demonstration records.',
    credit: 'Imadi Innovations HR Portal dashboard refresh, 9 December 2026; actual frontend with fictional API records.',
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-team-dashboard-20261209.webp',
    alt: 'HR Portal My team dashboard showing attendance exceptions and requests awaiting review',
    caption: 'My team: daily attendance and requests awaiting review. Fictional demonstration records.',
    credit: 'Imadi Innovations HR Portal dashboard refresh, 9 December 2026; actual frontend with fictional API records.',
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-payroll-dashboard-20261209.webp',
    alt: 'HR Portal payroll and finance dashboard showing released payroll and the next payroll estimate',
    caption: 'Payroll and finance: released payroll, costs and the next payroll estimate. Fictional demonstration records.',
    credit: 'Imadi Innovations HR Portal dashboard refresh, 9 December 2026; actual frontend with fictional API records.',
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-company-setup-20261204.webp',
    alt: 'HR Portal company setup checklist and company details form',
    caption:
      'Company setup, working rules and access configuration. Fictional demonstration records.',
    credit:
      'Imadi Innovations HR Portal catalogue demonstration, 4 December 2026; actual frontend with fictional API records.',
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-attendance-20261204.webp',
    alt: 'HR Portal weekly attendance with employee schedules',
    caption: 'Weekly attendance and work-location filters. Fictional demonstration records.',
    credit:
      'Imadi Innovations HR Portal catalogue demonstration, 4 December 2026; actual frontend with fictional API records.',
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-permissions-20261204.webp',
    alt: 'HR Portal role permissions and employee profile access settings',
    caption: 'Role permissions for employee information and actions. Demonstration configuration.',
    credit:
      'Imadi Innovations HR Portal catalogue demonstration, 4 December 2026; actual frontend with fictional API records.',
  },
  {
    project: 'tijarat-hr-portal',
    filename: 'hr-portal-profile-20261204.webp',
    alt: 'HR Portal employee self-service profile with fictional employee details',
    caption:
      'Employee self-service profile. Disconnected development fixture with fictional records.',
    credit:
      'Imadi Innovations HR Portal development fixture, 4 December 2026; no backend connection.',
  },
  ...[
    [
      'dockiship',
      'dockiship-inventory.webp',
      'Warehouse inventory, available quantities and stock actions',
      true,
    ],
    [
      'dockiship',
      'dockiship-orders.webp',
      'Marketplace orders, fulfillment stages and order totals',
      false,
    ],
    [
      'dockiship',
      'dockiship-purchases.webp',
      'Supplier purchase orders, receiving status and payment balances',
      false,
    ],
    [
      'dockiship',
      'dockiship-mobile-orders.webp',
      'Mobile order list, shipment status and item details',
      false,
    ],
    [
      'dockiship',
      'dockiship-mobile-stock.webp',
      'Mobile stock-count queue, review and history',
      false,
    ],
    [
      'eclinicassist',
      'eclinicassist-directory.webp',
      'Practice, facility and provider directory',
      true,
    ],
    [
      'eclinicassist',
      'eclinicassist-intakes.webp',
      'Intake progress, assignments and document follow-up',
      false,
    ],
    [
      'eclinicassist',
      'eclinicassist-enrollments.webp',
      'Credentialing enrollment worklist and follow-up dates',
      false,
    ],
    [
      'pmo-karachi',
      'pmo-dashboard.webp',
      'Event dashboard, task completion and work needing attention',
      true,
    ],
    ['pmo-karachi', 'pmo-events.webp', 'Event selection and management', false],
    ['pmo-karachi', 'pmo-tasks.webp', 'Task ownership, dependencies, status and due dates', false],
    [
      'pmo-karachi',
      'pmo-mobile-tasks.webp',
      'Mobile task filters, assignees and review status',
      false,
    ],
    [
      'pmo-karachi',
      'pmo-mobile-notes.webp',
      'Mobile meeting notes and prepared-minutes status',
      false,
    ],
    [
      'lynchr',
      'lynchr-dashboard.webp',
      'LyncHR workforce overview, leave and request activity',
      true,
    ],
    [
      'lynchr',
      'lynchr-employees.webp',
      'Employee directory, departments and employment status',
      false,
    ],
    [
      'lynchr',
      'lynchr-attendance.webp',
      'Weekly attendance with shifts, leave and work-location context',
      false,
    ],
    [
      'tijarat',
      'tijarat-invoices.webp',
      'Invoice payments, outstanding balances and customer records',
      true,
    ],
    ['tijarat', 'tijarat-inventory.webp', 'Products, stock health and inventory actions', false],
    ['tijarat', 'tijarat-orders.webp', 'Customer orders, fulfillment and payment status', false],
    [
      'tijarat',
      'tijarat-purchases.webp',
      'Supplier purchases, received values and balances',
      false,
    ],
  ].map(([project, filename, label, cover]) => ({
    project: String(project),
    filename: String(filename),
    alt: String(label),
    caption: `${label}. Fictional portfolio demonstration records.`,
    credit:
      'Imadi Innovations portfolio screenshot archive, recovered from ExternalSSD/Downloads/Backup in December 2026.',
    cover: cover === true,
  })),
  ...tijaratTourAdditions,
]

/** Replace the old single login/composite captures, while retaining other editor images. */
export const legacyPortfolioFiles: Record<string, string[]> = {
  'tijarat-hr-portal': ['hr-portal-dashboard.webp', 'hr-portal-company-setup.webp', 'hr-portal-attendance.webp', 'hr-portal-permissions.webp', 'hr-portal-profile.webp'],
  dockiship: ['dockiship-desktop.png'],
  eclinicassist: ['eclinicassist-desktop.png'],
  lynchr: ['lynchr-desktop.png'],
  'pmo-karachi': ['pmo-karachi-desktop.png', 'pmo-karachi-mobile.png'],
}

const galleryOrder: Record<string, string[]> = {
  dockiship: [
    'dockiship-inventory.webp',
    'dockiship-orders.webp',
    'dockiship-purchases.webp',
    'dockiship-transactions.webp',
    'dockiship-marketplace-invoice.webp',
    'dockiship-mobile-orders.webp',
    'dockiship-mobile-stock.webp',
  ],
  eclinicassist: [
    'eclinicassist-directory.webp',
    'eclinicassist-intakes.webp',
    'eclinicassist-enrollments.webp',
    'eclinicassist-schedule.webp',
    'eclinicassist-shift.webp',
  ],
}

export function projectPortfolioMedia(project: string) {
  const images = portfolioMedia.filter((item) => item.project === project)
  const order = galleryOrder[project]
  return order
    ? images.sort((left, right) => order.indexOf(left.filename) - order.indexOf(right.filename))
    : images
}
