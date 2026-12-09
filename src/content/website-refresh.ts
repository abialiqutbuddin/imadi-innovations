/** December 2026 editorial update. Applied to CMS records, never overlaid at render time. */
import { company } from './company'
import { legacyContactFields } from '../lib/contact-form'
import { projectStoryFields } from './project-case-studies'
import brandCopy from './brand-copy.json'

type Content = Record<string, any>
export type RefreshAssets = {
  screens?: Record<string, number | string>
  tijaratImage?: number | string
  tijaratGallery?: Content[]
  hrDashboard?: number | string
  hrSetup?: number | string
  hrGallery?: Content[]
}

export const companyDescription = brandCopy.company.description
export const companyTagline = brandCopy.company.tagline

export const deliverySteps = [
  {
    title: 'Understand the business',
    description:
      'We explore the way your team works, the challenges you want to solve and the people who will use the software. Together, we define the priorities for the first release.',
  },
  {
    title: 'Shape the experience',
    description:
      'We turn the requirements into screens and user journeys you can review. This makes the proposed experience clear before development moves into the detail.',
  },
  {
    title: 'Build and test',
    description:
      'We develop the application in stages, share working features and test how the complete process behaves. Your feedback helps keep the build aligned with the business.',
  },
  {
    title: 'Launch and evolve',
    description:
      'We prepare data, user access and the handover your team needs to get started. Support and later improvements give the software a path beyond its first release.',
  },
]

const pageCopy: Record<string, Content> = {
  home: {
    title: 'Custom Business Software Development',
    description: 'Custom business software by Imadi Innovations. Web, mobile and desktop development and system integration built around your company operations.',
    hero: { ...brandCopy.heroes.home, trailingTitle: null,
      primaryAction: { label: 'Discuss your project', href: '/contact' },
      secondaryAction: { label: 'Explore our work', href: '/projects' } },
  },
  about: {
    title: 'About Imadi Innovations',
    description: 'Meet Imadi Innovations, a Karachi-based development company bringing business understanding, design and engineering to custom software.',
    hero: { ...brandCopy.heroes.about, primaryAction: { label: 'Explore our work', href: '/projects' } },
  },
  services: {
    title: 'Software Development Services',
    description: 'Web, mobile and desktop development, SaaS products, AI and system integration. Build business software with Imadi Innovations in Karachi.',
    hero: { ...brandCopy.heroes.services, primaryAction: { label: 'Discuss your requirements', href: '/contact' } },
  },
  projects: {
    title: 'Software Projects & Case Studies',
    description: 'Explore Imadi Innovations projects in logistics, healthcare administration, HR, events and automation, with real application screenshots.',
    hero: { ...brandCopy.heroes.projects, primaryAction: { label: 'Discuss a similar project', href: '/contact' } },
  },
  contact: {
    title: 'Contact Imadi Innovations',
    description: 'Talk to Imadi Innovations about custom business software, improving an existing application or connecting the systems your team relies on.',
  },
  insights: {
    title: 'Software Planning & Development Insights',
    description: 'Practical perspectives from Imadi Innovations on planning software, improving business workflows and introducing AI into everyday operations.',
    hero: { ...brandCopy.heroes.insights, primaryAction: { label: 'Talk about your plans', href: '/contact' } },
  },
  tijarat: {
    title: 'Tijarat - Billing & Inventory Software',
    description: 'Connect invoicing, inventory, purchases and balances with Tijarat. Billing and stock software for retailers and wholesalers, by Imadi Innovations.',
    hero: { ...brandCopy.heroes.tijarat, primaryAction: { label: 'Request a Tijarat demo', href: '#tijarat-demo' } },
  },
}

export const aboutCards = [
  {
    title: 'Understand the business',
    description:
      'Good development starts with the work itself. We look at your users, information and decisions to understand what the software needs to make possible.',
    href: '/services',
    linkLabel: 'Explore services',
  },
  {
    title: 'Design for the people',
    description:
      'A clear interface helps people get the value from a system. We give everyday tasks, different responsibilities and the details of real use a place in the design.',
    href: '/services/mobile-applications',
    linkLabel: 'Explore our approach',
  },
  {
    title: 'Connect the whole process',
    description:
      'An order, request or employee record rarely stands alone. We build the relationships and integrations that let information move through the business with its context intact.',
    href: '/projects',
    linkLabel: 'See the case studies',
  },
  {
    title: 'Think beyond the first release',
    description:
      'Business software needs a path beyond launch. We plan setup, handover and support alongside development, with room for later improvements as your team uses the system.',
    href: '/contact',
    linkLabel: 'Discuss your project',
  },
]

const homeProblems = [
  {
    title: 'Know what is in stock',
    description:
      'Bring purchasing, warehouse activity and orders into the same view. Give your team the information behind product availability as goods arrive, move and sell.',
    href: '/projects/dockiship',
    linkLabel: 'See DockiShip',
  },
  {
    title: 'Keep approvals moving',
    description:
      'Make requests easier to follow from submission to decision. Clear ownership, supporting information and status help people understand what needs their attention.',
    href: '/services/custom-web-software',
    linkLabel: 'Explore web software',
  },
  {
    title: 'Connect the tools you use',
    description:
      'Let information move between your applications through APIs, imports and automation. Keep your existing tools involved while reducing the work of entering the same details again.',
    href: '/services/ai-integrations',
    linkLabel: 'Explore integrations',
  },
  {
    title: 'Build your next application',
    description:
      'Turn a business need or application idea into a focused first release. We help define the core journey, design the experience and develop the software around it.',
    href: '/services/saas-products',
    linkLabel: 'Explore product development',
  },
]

const serviceDetails: Record<string, Content> = brandCopy.services

export function textContent(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: null,
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: null,
        children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text }],
        textFormat: 0,
        textStyle: '',
      })),
    },
  }
}

function refreshContact(b: Content, scope: string): Content {
  const tijarat = scope === 'tijarat'
  const hr = scope === 'hr-portal'
  const next = {
    ...b,
    eyebrow: null,
    title: tijarat ? 'See Tijarat' : hr ? 'Meet your next' : 'Tell us what',
    highlight: tijarat ? 'in action.' : hr ? 'HR workspace.' : 'your business needs.',
    description: tijarat
      ? 'See how a sale connects to your stock, payments and business balances. Tell us about your shop or wholesale operation and we will walk you through the Tijarat workflows relevant to your team.'
      : hr
        ? 'Explore employee records, attendance, requests and payroll in a product demonstration. Tell us about your organization and we will focus on the work your HR team, managers and employees need to do.'
        : 'Planning a new application, improving an existing system or connecting your business tools? Share the challenge you want to solve. We will help identify the right next step for your business.',
    ...(tijarat ? { anchor: 'tijarat-demo' } : {}),
    cardTitle: 'Prefer to speak directly?',
    cardButton: {
      ...b.cardButton,
      label: 'Call our team',
      href: `tel:${company.phone.replace(/\s/g, '')}`,
    },
    submitLabel: tijarat || hr ? 'Request a demo' : 'Send enquiry',
    preferredTimeLabel: 'Preferred call time',
    preferredTimePlaceholder: 'Request a time; we will confirm availability',
    messageLabel: tijarat || hr ? 'Tell us about your business' : 'Tell us about your project',
    messagePlaceholder: 'Your current process, requirements and any systems to connect…',
    successMessage:
      'Your enquiry has been saved. Our team will follow up using the contact details you provided.',
  }
  // Retain custom field keys, constraints and ordering. Change copy only on known fields.
  const fields = b.formMode === 'custom' ? b.formFields || [] : legacyContactFields(next)
  return {
    ...next,
    formMode: 'custom',
    formFields: fields
      .filter((f: Content) => f.key !== 'budget' || f.options?.length)
      .map((f: Content) => {
        if (f.key === 'preferredTime')
          return {
            ...f,
            label: next.preferredTimeLabel,
            placeholder: 'Choose a convenient time',
            helpText: null,
          }
        if (f.key === 'message')
          return { ...f, label: next.messageLabel, placeholder: next.messagePlaceholder }
        if (f.key === 'service')
          return {
            ...f,
            label: 'Service or product',
            optionsSource: 'custom',
            options: [
              ...Object.values(serviceDetails).map((s) => ({ label: s.title, value: s.title })),
              { label: 'Our own products', value: 'Product demonstration' },
              { label: 'Help choosing a solution', value: 'Help choosing a solution' },
            ],
          }
        return f
      }),
  }
}

export function refreshBlocks(
  blocks: Content[],
  scope: string,
  assets: RefreshAssets = {},
): Content[] {
  let splitIndex = 0
  return blocks.map((b) => {
    switch (b.blockType) {
      case 'hero':
        return {
          ...b,
          ...(pageCopy[scope]?.hero || {}),
          ...(scope === 'projects' && assets.screens?.['dockiship-inventory.webp']
            ? { anchor: 'portfolio-hero', image: assets.screens['dockiship-inventory.webp'] }
            : {}),
        }
      case 'stats':
        return {
          ...b,
          items: [
            { value: 'Web', label: b.theme === 'dark' ? 'Business systems' : 'Custom business systems', ...(b.theme !== 'dark' ? { description: 'Portals, CRMs and connected operational records.' } : {}) },
            { value: 'Mobile', label: b.theme === 'dark' ? 'Android & iOS' : 'Android and iOS apps', ...(b.theme !== 'dark' ? { description: 'Applications for customers, employees and field teams.' } : {}) },
            { value: 'Desktop', label: 'Operational tools', ...(b.theme !== 'dark' ? { description: 'Software for counters, offices and local devices.' } : {}) },
            { value: 'APIs', label: 'Connected systems', ...(b.theme !== 'dark' ? { description: 'Integrations that bring business information together.' } : {}) },
          ],
        }
      case 'services':
        return {
          ...b,
          eyebrow: null,
          title: 'Expertise across',
          highlight: 'your software journey.',
          description:
            'Bring a new idea to market or improve the systems behind your operation. Our services combine experience design, software development and integration across web, mobile and desktop.',
          primaryAction:
            scope === 'services'
              ? b.primaryAction
              : { label: 'Explore software services', href: '/services' },
        }
      case 'projects':
        return {
          ...b,
          eyebrow: 'SELECTED WORK',
          title: b.showFilters ? 'Explore the' : 'Built for real',
          highlight: b.showFilters ? 'portfolio.' : 'business operations.',
          description: 'From the warehouse to the HR office, our work connects the information and responsibilities behind a business. Explore the applications and the challenges they address.',
          primaryAction: b.showFilters
            ? b.primaryAction
            : { label: null, href: null },
        }
      case 'posts':
        return {
          ...b,
          eyebrow: 'PLANNING & DELIVERY',
          title: 'Ideas for your',
          highlight: 'next software decision.',
          description: 'Explore practical perspectives on planning a product, improving a business process and making technology useful to the people who rely on it.',
          primaryAction: { label: null, href: null },
        }
      case 'faqs':
        return {
          ...b,
          eyebrow: 'FAQs',
          title: 'Your questions.',
          highlight: 'A clearer starting point.',
          description: 'Understand how we approach development, product selection and the work around a release before you take the next step.',
          selectionMode: scope === 'shared:faqs' ? 'all' : b.selectionMode,
          maxItems: scope === 'shared:faqs' ? 6 : b.maxItems,
          supportTitle: 'Have a project in mind?',
          supportDescription:
            'Talk to our team about your requirements, current systems or the product you would like to explore.',
        }
      case 'process':
        return scope.startsWith('project:')
          ? b
          : {
              ...b,
              title: 'A clear path',
              highlight: 'from idea to use.',
              eyebrow: null,
              description: 'We keep business understanding, design and engineering connected throughout delivery, so you can see how decisions become working software.',
              steps: deliverySteps.map((step, index) => ({
                ...(b.steps?.[index] || {}),
                ...step,
                number: `Step ${String(index + 1).padStart(2, '0')}`,
              })),
              primaryAction: b.anchor === 'service-process' ? { label: null, href: null } : { label: 'Discuss your requirements', href: '/contact' },
            }
      case 'problems':
        if (scope === 'home')
          return {
            ...b,
            eyebrow: null,
            title: 'Make everyday',
            highlight: 'operations simpler.',
            description: 'The right software gives people a clearer way to do their work. We connect the records, requests and tools that your business depends on, with the full process in view.',
            items: homeProblems,
            primaryAction: { label: 'Talk about your business', href: '/contact' },
          }
        if (scope === 'about')
          return {
            ...b,
            anchor: 'company-story',
            eyebrow: null,
            title: 'Built on understanding.',
            highlight: 'Delivered through software.',
            description:
              'We approach a business application as part of a wider operation. The way people work, the information they need and the systems around them shape what we design and build.',
            items: aboutCards,
            primaryAction: { label: 'Talk to our team', href: '/contact' },
          }
        if (scope === 'tijarat')
          return {
            ...b,
            description:
              'Follow a sale from invoice to stock movement, payment and customer balance.',
          }
        return b
      case 'product':
        return {
          ...b,
          eyebrow: 'OUR PRODUCT · BILLING & INVENTORY',
          title: 'Tijarat.',
          highlight: 'See the business behind every sale.',
          description: 'Bring your sales counter and back office together. Tijarat connects invoices, stock, purchases, payments and balances, giving retailers and wholesalers a shared view of the information behind each transaction.',
          ...(assets.tijaratImage
            ? {
                image: assets.tijaratImage,
                imageCaption:
                  'Tijarat desktop interface with fictional demonstration records. Layouts may vary by version.',
                ...(assets.screens?.['tijarat-inventory.webp'] &&
                assets.screens?.['tijarat-orders.webp'] &&
                assets.screens?.['tijarat-purchases.webp']
                  ? {
                      composition: 'dashboard',
                      secondaryImages: [
                        { image: assets.screens['tijarat-inventory.webp'], caption: 'Inventory' },
                        { image: assets.screens['tijarat-orders.webp'], caption: 'Orders' },
                        { image: assets.screens['tijarat-purchases.webp'], caption: 'Purchases' },
                      ],
                    }
                  : {}),
              }
            : {}),
          primaryAction: {
            label: scope === 'tijarat' ? 'Request a Tijarat demo' : 'Explore Tijarat',
            href: scope === 'tijarat' ? '#tijarat-demo' : '/tijarat',
          },
        }
      case 'contact':
        return refreshContact(b, scope)
      case 'testimonials':
        return {
          ...b,
          eyebrow: 'MORE FROM OUR WORK',
          title: 'Different industries.',
          highlight: 'Connected thinking.',
          description: 'Every operation has its own challenges. Explore how our platforms bring people, information and work together across logistics, healthcare, HR and events.',
        }
      case 'cta':
        return {
          ...b,
          title: 'Your next project.',
          highlight: 'Starts here.',
          description:
            'Bring us the business challenge, the application idea or the process you want to improve. We will help define the right software approach and a practical first release.',
          primaryAction: { ...b.primaryAction, label: 'Talk to our team', href: '/contact' },
          secondaryAction: { label: 'Explore our work', href: '/projects' },
        }
      case 'contactChannels':
        return {
          ...b,
          title: 'Let’s start a conversation.',
          description: 'Get in touch about a custom software project, the systems you want to improve or an opportunity to work together.',
          items: [
            {
              ...(b.items?.[0] || {}),
              label: 'Projects, products and partnerships',
              link: { label: company.email, href: `mailto:${company.email}` },
            },
            { label: 'Discuss your requirements directly', link: { label: company.phone, href: `tel:${company.phone.replace(/\s/g, '')}` } },
          ],
        }
      case 'splitContent': {
        const index = splitIndex++
        if (scope === 'about')
          return index === 0
            ? {
                ...b,
                title: 'Understanding the work behind the software.',
                description: brandCopy.company.aboutParagraphs[0],
                primaryAction: { label: 'Read the case studies', href: '/projects' },
              }
            : {
                ...b,
                title: 'A development partner for your business.',
                description: brandCopy.company.aboutParagraphs[1],
                ...(assets.screens?.['pmo-dashboard.webp'] ? { image: assets.screens['pmo-dashboard.webp'] } : {}),
                primaryAction: { label: 'Explore our services', href: '/services' },
              }
        const copy = serviceDetails[scope]?.features?.[index]
        const imageNames: Record<string, string[]> = {
          'mobile-applications': ['pmo-mobile-tasks.webp', 'nutrilife-mobile.png'],
          'custom-web-software': ['dockiship-inventory.webp', 'eclinicassist-directory.webp'],
          'desktop-systems': ['tijarat-invoices.webp', 'tijarat-inventory.webp'],
          'saas-products': ['pmo-dashboard.webp', 'eclinicassist-directory.webp'],
        }
        const image = assets.screens?.[imageNames[scope]?.[index]]
        return copy
          ? { ...b, title: copy[0], description: copy[1], ...(image ? { image } : {}) }
          : b
      }
      default:
        return b
    }
  })
}

export function refreshDocument(
  collection: string,
  document: Content,
  assets: RefreshAssets = {},
): Content {
  if (collection === 'pages') {
    const copy = pageCopy[document.slug]
    if (!copy) return {}
    const { hero: _hero, ...fields } = copy
    let layout = refreshBlocks(document.layout || [], document.slug, assets)
    if (document.slug === 'home') {
      const productIndex = layout.findIndex((section) => section.blockType === 'product' || ['hr-product', 'own-products'].includes(section.anchor))
      const previous = layout.find((section) => section.anchor === 'own-products')
      layout = layout.filter((section) => section.blockType !== 'product' && !['hr-product', 'own-products'].includes(section.anchor))
      layout.splice(productIndex < 0 ? Math.max(1, layout.length - 3) : productIndex, 0, {
        ...(previous || {}),
        ...block('splitContent', {
          anchor: 'own-products',
          theme: 'lavender',
          eyebrow: null,
          title: 'Our own products.',
          highlight: null,
          description: 'Alongside our client work, we develop and sell business products of our own. Explore the tools below, or visit our products page for a closer look.',
          image: assets.tijaratImage,
          imagePosition: 'right',
          items: [
            { ...(previous?.items?.[0] || {}), title: 'Tijarat', description: 'Billing and inventory software for retailers and wholesalers, connecting sales, purchasing, stock, customer balances and supplier activity.' },
            { ...(previous?.items?.[1] || {}), title: 'HR Portal', description: 'A company workspace connecting employee records, attendance, leave, approvals and payroll for HR teams, managers and employees.' },
          ],
          primaryAction: { label: 'Explore our own products', href: '/products' },
        }),
      })
    }
    if (
      document.slug === 'tijarat' &&
      assets.tijaratGallery?.length &&
      !layout.some((b) => b.anchor === 'tijarat-screens')
    ) {
      const contactIndex = layout.findIndex((b) => b.blockType === 'contact')
      layout.splice(
        contactIndex < 0 ? layout.length : contactIndex,
        0,
        block('gallery', {
          anchor: 'tijarat-screens',
          title: 'Inside Tijarat',
          description:
            'Orders, invoices, inventory and purchasing in the desktop application. Screens use fictional demonstration records.',
          images: assets.tijaratGallery,
        }),
      )
    }
    return {
      ...fields,
      layout,
      seo: {
        ...document.seo,
        title: `${copy.title} | Imadi Innovations`,
        description: copy.description,
      },
    }
  }
  if (collection === 'shared-sections')
    return { layout: refreshBlocks(document.layout || [], `shared:${document.slug}`, assets) }
  if (collection === 'services') {
    const copy = serviceDetails[document.slug]
    if (!copy) return {}
    const heroNames: Record<string, string> = {
      'custom-web-software': 'dockiship-inventory.webp',
      'desktop-systems': 'tijarat-invoices.webp',
      'saas-products': 'pmo-dashboard.webp',
    }
    const heroImage = assets.screens?.[heroNames[document.slug]]
    return {
      title: copy.title,
      summary: copy.summary,
      tags: copy.heroProof.map((label: string, index: number) => ({ ...(document.tags?.[index] || {}), label })),
      eyebrow: 'SOFTWARE DEVELOPMENT SERVICES',
      highlight: copy.highlight,
      ...(heroImage ? { heroImage } : {}),
      content: textContent([copy.description]),
      statistics: [
        { value: 'Scope', label: 'Agreed requirements' },
        { value: 'Design', label: 'Reviewed screens' },
        { value: 'Build', label: 'Connected workflows' },
        { value: 'Support', label: 'Planned rollout' },
      ],
      benefits: copy.benefits.map(([title, description]: string[], index: number) => ({
        ...(document.benefits?.[index] || {}),
        title,
        description,
      })),
      sections: refreshBlocks(document.sections || [], document.slug, assets),
      seo: {
        ...document.seo,
        title: `${copy.title} | Imadi Innovations`,
        description: copy.seoDescription || copy.summary,
      },
    }
  }
  if (collection === 'projects') {
    const copy = (brandCopy.projects as Record<string, Content>)[document.slug]
    const title = document.slug === 'tijarat-hr-portal' ? 'HR Portal' : document.title
    return {
      ...(title !== document.title ? { title } : {}),
      ...(copy ? {
        summary: copy.summary,
        challenge: copy.challenge,
        solution: copy.solution,
        content: textContent(copy.overview),
        seo: {
          ...document.seo,
          title: `${title} - Software Case Study | Imadi Innovations`,
          description: copy.seoDescription || copy.summary,
        },
      } : {}),
      sections: refreshBlocks(document.sections || [], `project:${document.slug}`, assets),
    }
  }
  return {}
}

export function refreshSettings(settings: Content): Content {
  const navigation = (settings.navigation || []).map((item: Content) =>
    item.href === '/tijarat' ? { ...item, label: 'Products', href: '/products' } : item,
  )
  const footerNavigation = (settings.footerNavigation || []).map((item: Content) =>
    item.href === '/tijarat' ? { ...item, label: 'Products', href: '/products' } : item,
  )
  if (!navigation.some((item: Content) => item.href === '/products'))
    navigation.push({ label: 'Products', href: '/products' })
  if (!footerNavigation.some((item: Content) => item.href === '/products'))
    footerNavigation.push({ label: 'Products', href: '/products' })
  return {
    tagline: companyTagline,
    description: companyDescription,
    navigation,
    footerNavigation,
    booking: { ...settings.booking, label: 'Contact us', href: '/contact' },
    footer: {
      ...settings.footer,
      headline: 'Software for your business.',
      highlight: 'A partner for the journey.',
      description:
        'We bring business understanding, design and engineering together to develop custom applications and connect the systems your company relies on.',
    },
    labels: {
      ...settings.labels,
      contactLink: 'Contact',
      servicesLink: 'Services',
      exploreLabel: 'Quick links',
      notFoundTitle: 'Page not found.',
      notFoundDescription: 'Find our software services, products and project case studies from the homepage.',
      galleryHeading: 'Inside the software',
      resultsHeading: 'What the solution brings together',
    },
  }
}

const block = (blockType: string, content: Content): Content => ({
  blockType,
  enabled: true,
  theme: 'light',
  ...content,
})
export function productPages(assets: RefreshAssets, endings: Content[]) {
  const hero = (title: string, highlight: string, description: string, action: Content) =>
    block('hero', {
      variant: 'centered',
      eyebrow: 'PRODUCTS BY IMADI INNOVATIONS',
      title,
      highlight,
      description,
      primaryAction: action,
    })
  const hrDescription = brandCopy.heroes['hr-portal'].description
  const hrProduct = block('splitContent', {
    eyebrow: 'OUR PRODUCT · PEOPLE OPERATIONS',
    title: 'HR Portal',
    description: 'Connect the people information behind your working day. HR Portal brings employee records, attendance, requests and payroll into one company workspace, giving HR teams, managers and employees tools suited to their responsibilities.',
    image: assets.hrDashboard,
    items: [
      { title: 'One employee record', description: 'Keep profiles, documents and assignments together, with employee access to the information and actions relevant to them.' },
      {
        title: 'Time and requests',
        description: 'Bring working time, shifts and leave into the same process, with clear request and approval steps for employees and managers.',
      },
      {
        title: 'Payroll administration',
        description: 'Connect salary setup, payroll review, employee loans and reports to the people information your HR team already maintains.',
      },
    ],
    primaryAction: { label: 'Explore HR Portal', href: '/hr-portal' },
  })
  const makePage = (title: string, slug: string, description: string, layout: Content[]) => ({
    title,
    slug,
    description,
    layout,
    _status: 'published',
    seo: { title: `${title} | Imadi Innovations`, description },
  })
  return [
    makePage(
      'Our Own Products',
      'products',
      'Explore Tijarat billing and inventory software and HR Portal. Request a product demonstration, setup and licensing information.',
      [
        hero(
          brandCopy.heroes.products.title,
          brandCopy.heroes.products.highlight,
          brandCopy.heroes.products.description,
          { label: 'Request a product demo', href: '/contact' },
        ),
        block('splitContent', {
          eyebrow: 'OUR PRODUCT · RETAIL & WHOLESALE',
          title: 'Tijarat',
          description:
            'See how a sale affects the rest of your business. Tijarat connects billing, stock, purchases and balances for retailers and wholesalers, keeping the transaction and its supporting information together. Local desktop billing supports work during interrupted connectivity.',
          image: assets.tijaratImage,
          items: [
            {
              title: 'Sales and payments',
              description: 'Create invoices, record payments and follow customer balances with the details of the sale in view.',
            },
            {
              title: 'Inventory and purchasing',
              description: 'Connect products and stock movements with supplier purchases, so the buying and selling sides of the business stay related.',
            },
          ],
          primaryAction: { label: 'Explore Tijarat', href: '/tijarat' },
        }),
        hrProduct,
        block('richContent', {
          title: 'Start with the way your team works.',
          content: textContent([
            'A demonstration is the best way to understand how a product fits your business. Walk through the tasks your team handles every day, from recording a sale to reviewing employee attendance, and see how the information stays connected.',
            'We then help you plan the modules, data preparation, access and training needed to get started. Your proposal explains the product setup, licensing and support, with any additional customization identified clearly.',
          ]),
        }),
        ...endings,
      ],
    ),
    makePage(
      'HR Portal - HR & Payroll Software',
      'hr-portal',
      'Connect employee records, attendance, leave and payroll with HR Portal. People-management software developed by Imadi Innovations.',
      [
        { ...hero(brandCopy.heroes['hr-portal'].title, brandCopy.heroes['hr-portal'].highlight, hrDescription, {
          label: 'Request an HR Portal demo',
          href: '#hr-demo',
        }), eyebrow: brandCopy.heroes['hr-portal'].eyebrow },
        { ...hrProduct, title: 'A shared view of your people.', primaryAction: { label: 'Discuss HR Portal', href: '#hr-demo' } },
        block('problems', {
          title: 'People operations,',
          highlight: 'with the details connected.',
          description: 'The employee record is only the beginning. Bring the requests, working time and pay-related activity around it into the same company workspace.',
          items: [
            {
              title: 'Know your people',
              description:
                'Keep personal and official information, documents and organizational assignments in the employee profile, giving the team a shared reference for everyday administration.',
            },
            {
              title: 'Follow the working day',
              description:
                'Review attendance with shifts, leave and holiday context, while employees and managers use dedicated request and approval workflows.',
            },
            {
              title: 'Bring payroll into view',
              description:
                'Work with salary configuration, payroll groups, employee loans and reports alongside the employee information that supports monthly administration.',
            },
            {
              title: 'Make it your company workspace',
              description:
                'Set up employer information, locations, working rules and user access, so the workspace reflects your organization and the responsibilities within it.',
            },
          ],
        }),
        ...(assets.hrGallery?.length
          ? [
              block('gallery', {
                title: 'Inside HR Portal',
                description:
                  'Screens from the product interface using fictional demonstration records.',
                images: assets.hrGallery,
              }),
            ]
          : []),
        block('richContent', {
          title: 'A clearer start for your HR team.',
          content: textContent([
            'Tell us how your organization manages employee information, attendance and monthly pay today. We will demonstrate the relevant workflows and help you identify the modules, company configuration and access your team needs.',
            'Together, we plan how existing data will be prepared, how your team will get started and what training or support is required. Any attendance connections, payroll-specific requirements or additional development are included explicitly in the proposal.',
          ]),
        }),
        refreshContact(
          block('contact', {
            anchor: 'hr-demo',
            variant: 'standard',
            formMode: 'custom',
            formFields: legacyContactFields({ variant: 'standard' }),
          }),
          'hr-portal',
        ),
        ...endings.slice(1),
      ],
    ),
  ]
}

export function hrPortalProject(
  assets: RefreshAssets,
  webServiceID: string | number,
  endings: Content[],
) {
  return {
    title: 'HR Portal',
    slug: 'tijarat-hr-portal',
    client: 'Imadi Innovations — own product',
    industry: 'Human resources',
    coverImage: assets.hrDashboard,
    gallery: assets.hrGallery || [],
    categories: [{ label: 'Our Products' }],
    services: [webServiceID],
    ...projectStoryFields('tijarat-hr-portal', endings),
    projectURL: '/hr-portal',
    featured: false,
    sortOrder: 11,
    _status: 'published',
    seo: {
      title: 'HR Portal Case Study | Imadi Innovations',
      description:
        'How we built our HR product around company setup, employee profiles, attendance, approvals and payroll.',
    },
  }
}
