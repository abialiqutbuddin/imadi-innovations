import { TijaratLayout, tijaratMetadata } from '../../TijaratLayout'

export const dynamic = 'force-dynamic'
export const generateMetadata = () => tijaratMetadata('ur')

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TijaratLayout language="ur">{children}</TijaratLayout>
}
