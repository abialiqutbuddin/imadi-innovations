import { tijaratTourAdditions } from './portfolio-media'
import type { Document } from '../lib/content'

// Applied by the scoped CMS refresh. Public pages and draft previews use saved copy.
const introductions: Record<string, [string, string, string, string]> = {
  home: [
    'Software design & development',
    'Custom software for',
    'the way you work.',
    'We build web, mobile and desktop applications that connect your teams and automate everyday tasks.',
  ],
  services: [
    'Our services',
    'From a first idea',
    'to working software.',
    'Launch an application, improve an existing system or connect the tools your team uses every day.',
  ],
  projects: [
    'Case studies',
    'Software we’ve built',
    'for real teams.',
    'Explore projects in logistics, healthcare, events and people management.',
  ],
  about: [
    'About Imadi Innovations',
    'Software built',
    'in Karachi.',
    'We’re a team of designers and developers working with businesses on the tools they use every day.',
  ],
  products: [
    'Products by Imadi Innovations',
    'Our business software',
    '',
    'Explore Tijarat for retail and wholesale, or HR Portal for attendance and payroll.',
  ],
  insights: [
    'Insights',
    'Practical notes on',
    'building software.',
    'Guides to planning a first release, connecting systems and improving everyday processes.',
  ],
  'hr-portal': [
    'HR Portal',
    'Your team,',
    'in one workspace.',
    'Manage employee records, attendance, leave and payroll with access tailored to each role.',
  ],
}
const steps = [
  ['Discover', 'We map the work your team does and agree on the priorities for a first release.'],
  ['Design', 'Review a working prototype and refine the screens before development begins.'],
  ['Develop', 'Try each feature as we build it. We test the complete workflow with your team.'],
  ['Launch', 'We prepare your data, set up access and support your team through rollout.'],
]
export function designRefresh(
  collection: string,
  doc: Document,
  records: Record<string, Document[]>,
  media: Map<string, number | string>,
): Document {
  const shared = (b: Document) => records['shared-sections'].find((s) => s.id === b.section)?.slug
  const slug = doc.slug
  if (collection === 'shared-sections' && ['contact', 'faqs'].includes(slug)) {
    return {
      layout: doc.layout.map((b: Document) => {
        if (b.blockType === 'faqs')
          return { ...b, title: 'Common questions', highlight: null, eyebrow: null }
        if (b.blockType === 'contact')
          return {
            ...b,
            title: 'Let’s talk about',
            highlight: 'your project.',
            description:
              'Tell us what you want to build or improve. We’ll get in touch to discuss the next step.',
          }
        return b
      }),
    }
  }
  if (collection === 'pages' && slug === 'tijarat')
    return { layout: tijaratLayout(doc.layout, shared, media) }
  const intro = introductions[slug]
  if (collection !== 'pages' || (!intro && slug !== 'contact')) return {}
  const home = slug === 'home'
  const layout: Document[] = doc.layout.map((b: Document) => {
    switch (b.blockType) {
      case 'hero': {
        if (!intro) return b
        const [eyebrow, title, highlight, description] = intro
        return {
          ...b,
          eyebrow,
          title,
          highlight: highlight || null,
          description,
          ...(home
            ? {
                image: media.get('pmo-dashboard.webp') || b.image,
                badge: 'PMO Karachi',
                secondaryAction: { label: 'Explore our work', href: '#work' },
              }
            : {}),
          ...(slug === 'projects'
            ? { primaryAction: { label: 'Discuss a project', href: '/contact' } }
            : {}),
        }
      }
      case 'stats':
        return { ...b, enabled: false }
      case 'testimonials':
        return b.testimonials?.length ? b : { ...b, enabled: false }
      case 'problems':
        return home ? { ...b, enabled: false } : b
      case 'projects':
        return {
          ...b,
          eyebrow: null,
          title: b.showFilters ? null : 'Selected work',
          highlight: null,
          description: null,
          ...(!b.showFilters
            ? { primaryAction: { label: 'All case studies', href: '/projects' } }
            : {}),
        }
      case 'services':
        return {
          ...b,
          title: 'What we build',
          highlight: null,
          description: null,
          primaryAction: home
            ? { label: 'All services', href: '/services' }
            : { label: null, href: null },
        }
      case 'process':
        return {
          ...b,
          title: 'How we work',
          highlight: null,
          description: null,
          steps: (b.steps || []).map((s: Document, i: number) =>
            steps[i] ? { ...s, title: steps[i][0], description: steps[i][1] } : s,
          ),
        }
      case 'posts':
        return {
          ...b,
          enabled: slug !== 'projects' && b.enabled,
          title: slug === 'insights' ? null : 'Latest insights',
          eyebrow: null,
          highlight: null,
          description: null,
          primaryAction:
            slug === 'insights'
              ? { label: null, href: null }
              : { label: 'All insights', href: '/insights' },
        }
      case 'splitContent':
        if (home && b.anchor === 'own-products')
          return {
            ...b,
            title: 'Our products',
            description: null,
            primaryAction: { label: 'All products', href: '/products' },
            items: (b.items || []).map((item: Document) =>
              item.title === 'Tijarat'
                ? {
                    ...item,
                    description: 'Billing, inventory and accounts for retailers and wholesalers.',
                  }
                : item.title === 'HR Portal'
                  ? { ...item, description: 'Attendance, leave and payroll for your whole team.' }
                  : item,
            ),
          }
        if (slug === 'products')
          return {
            ...b,
            description:
              b.title === 'Tijarat'
                ? 'Connect counter sales to stock, purchases and customer balances. Keep billing locally when the internet drops.'
                : 'Give employees and managers a shared place for attendance, requests and payroll.',
          }
        return b
      case 'sharedSection':
        return shared(b) === 'call-to-action' && slug !== 'insights' ? { ...b, enabled: false } : b
      case 'contact':
        return slug === 'contact'
          ? {
              ...b,
              title: 'Tell us about',
              highlight: 'your project.',
              description: 'Share a few details and we’ll get in touch.',
            }
          : b
      default:
        return b
    }
  })
  function moveBefore(from: (b: Document) => boolean, to: (b: Document) => boolean) {
    const i = layout.findIndex(from),
      j = layout.findIndex(to)
    if (i > j && j >= 0) layout.splice(j, 0, ...layout.splice(i, 1))
  }
  if (home) {
    moveBefore(
      (b) => b.blockType === 'projects',
      (b) => b.blockType === 'services',
    )
    moveBefore(
      (b) => b.anchor === 'own-products',
      (b) => b.blockType === 'process',
    )
  }
  moveBefore(
    (b) => b.blockType === 'sharedSection' && shared(b) === 'faqs',
    (b) => b.blockType === 'sharedSection' && shared(b) === 'contact',
  )
  return { layout }
}

function tijaratLayout(
  blocks: Document[],
  shared: (b: Document) => string | undefined,
  media: Map<string, number | string>,
) {
  const benefits = [
    ['Counter sales', 'Pick a size or colour, apply a discount and split the payment on one bill.'],
    [
      'Stock and purchases',
      'Record deliveries from suppliers and see which items are running low.',
    ],
    [
      'Customer accounts',
      'Check the balance before a credit sale. Record each payment against the invoice.',
    ],
    ['Daily reports', 'Review sales, cash movements and supplier balances at the end of the day.'],
  ]
  const answers = [
    [
      'Can I bill customers without internet access?',
      'Yes. Desktop billing saves invoices locally and queues changes for background sync when your connection returns.',
    ],
    [
      'Can I record a partial payment?',
      'Yes. Record what the customer paid and keep the remaining amount on their balance. You can also split payments.',
    ],
    [
      'Can different staff work at different stores?',
      'Yes. Assign staff to stores and control which tasks each person can perform.',
    ],
    [
      'What can I see in a demo?',
      'Bring an example from your shop or wholesale business. We can walk through billing, stock, purchases and reports with you.',
    ],
  ]
  const pricing = {
    title: 'How much does Tijarat cost?',
    description:
      'Ask for a quote on WhatsApp or use the demo form below. Tell us what you sell and how many stores you run so we can discuss pricing and setup.',
  }
  const layout = blocks.map((b) => {
    switch (b.blockType) {
      case 'hero':
        return {
          ...b,
          eyebrow: 'For retailers and wholesalers in Pakistan',
          badge: 'Tijarat',
          title: 'Bill customers. Track stock.',
          highlight: 'Know who owes you.',
          description:
            'Tijarat brings billing, inventory and customer accounts together. Keep making invoices on your desktop even when the internet goes down.',
          image: media.get('tijarat-invoices.webp') || b.image,
          secondaryAction: { label: 'Explore the app', href: '#tijarat-screens' },
        }
      case 'product':
        return {
          ...b,
          anchor: 'business-types',
          eyebrow: 'Your business',
          title: 'How do you sell?',
          highlight: null,
          description: 'Choose your setup to see the screens you’ll use most.',
        }
      case 'problems':
        return b.anchor === 'tijarat-questions'
          ? {
              ...b,
              items: (b.items || []).some((item: Document) => item.title === pricing.title)
                ? b.items
                : [...(b.items || []), pricing],
            }
          : {
              ...b,
              anchor: 'features',
              eyebrow: 'Tijarat features',
              title: 'From the first bill to closing time',
              highlight: null,
              description: null,
              items: benefits.map(([title, description], i) => ({
                ...b.items?.[i],
                title,
                description,
              })),
            }
      case 'gallery': {
        const images = (b.images || []).map((row: Document) => ({
          ...row,
          caption: row.caption?.replace(' Fictional portfolio demonstration records.', ''),
        }))
        for (const item of tijaratTourAdditions) {
          const image = media.get(item.filename)
          if (image && !images.some((row: Document) => row.image === image))
            images.push({ image, caption: item.caption })
        }
        return {
          ...b,
          images,
          title: 'Explore the app',
          description:
            'Choose a screen to see Tijarat with sample data. Open the image for a closer look.',
        }
      }
      case 'contact':
        return {
          ...b,
          title: 'Book a demo',
          highlight: 'and get pricing.',
          description:
            'Tell us what you sell and how many stores you run. We’ll show you how to bill a customer, check stock and collect a balance in Tijarat.',
          cardTitle: 'Talk to our team in Karachi',
          privacyNote: 'We’ll use your details to reply about Tijarat.',
          formFields: b.formFields?.map((field: Document) => {
            if (['service', 'budget', 'company'].includes(field.key))
              return { ...field, enabled: false }
            if (field.key === 'name') return { ...field, width: 'half' }
            if (field.key === 'message')
              return {
                ...field,
                required: false,
                minLength: null,
                label: 'What would you like to see? (optional)',
                placeholder: 'For example, tracking credit sales in my grocery store',
              }
            return field
          }),
        }
      case 'sharedSection':
        return shared(b) === 'call-to-action' ? { ...b, enabled: false } : b
      default:
        return b
    }
  })
  if (!layout.some((b) => b.anchor === 'tijarat-questions')) {
    const i = layout.findIndex((b) => b.blockType === 'contact')
    layout.splice(i < 0 ? layout.length : i, 0, {
      blockType: 'problems',
      enabled: true,
      theme: 'light',
      anchor: 'tijarat-questions',
      title: 'Questions about Tijarat',
      items: [...answers.map(([title, description]) => ({ title, description })), pricing],
    })
  }
  return layout
}
