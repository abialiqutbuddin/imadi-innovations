export const demoMessage =
  'Hi Imadi Innovations, I’m interested in Tijarat billing and inventory software. I would like to schedule a demo for my business. Please share the available timings and pricing details.'

export const urduDemoMessage =
  'السلام علیکم، مجھے اپنے کاروبار کے لیے تجارت (Tijarat) بلنگ اور اسٹاک سافٹ ویئر کا ڈیمو چاہیے۔ براہِ کرم ڈیمو کے دستیاب اوقات اور قیمت بتا دیں۔'

export const tijaratPaths = { en: '/tijarat', ur: '/ur/tijarat' }
export type Language = keyof typeof tijaratPaths

// Tijarat demo enquiries go to a dedicated WhatsApp line, separate from the company phone.
export function demoLink(language: Language = 'en'): string {
  const message = language === 'ur' ? urduDemoMessage : demoMessage
  return 'https://wa.me/923089339150?text=' + encodeURIComponent(message)
}
