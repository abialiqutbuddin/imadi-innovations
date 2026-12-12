import { TijaratLayout, tijaratMetadata } from '../TijaratLayout'

export const dynamic = 'force-dynamic'
export const generateMetadata = () => tijaratMetadata('en')

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TijaratLayout language="en">{children}</TijaratLayout>
}
