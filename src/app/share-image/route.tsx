import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import brandCopy from '@/content/brand-copy.json'

export const dynamic = 'force-static'

export async function GET() {
  const logo = await readFile(path.join(process.cwd(), 'public/figma/footer-mark.png'))
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '62px 76px',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(120deg, #ffffff, #efebff)',
        color: '#27283c',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {/* The original company mark, kept local for reliable share previews. */}
        <img
          src={`data:image/png;base64,${logo.toString('base64')}`}
          width={96}
          height={75}
          alt=""
        />
        <span style={{ fontSize: 34 }}>IMADI INNOVATIONS</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 76,
          lineHeight: 1.08,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        <span>{brandCopy.heroes.home.title}</span>
        <span style={{ color: '#7955d9' }}>{brandCopy.heroes.home.highlight}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24 }}>
        <span>Custom business software · Web · Mobile · Desktop</span>
        <span>imadi-innovations.com</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
