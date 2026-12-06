import type { CSSProperties } from 'react'
import { mediaAlt, mediaURL, type Document } from '@/lib/content'
import { Picture } from './ui'

/** Figma's layered product composition, populated with the product's real screens. */
export function ProductShowcase({
  image,
  secondaryImages,
  name,
}: {
  image: unknown
  secondaryImages: Document[]
  name?: string
}) {
  const screens = [
    { image, caption: '', position: 'main' },
    ...secondaryImages
      .filter((item) => mediaURL(item.image))
      .slice(0, 3)
      .map((item, index) => ({
        image: item.image,
        caption: item.caption,
        position: `detail-${index + 1}`,
      })),
  ].filter((item) => mediaURL(item.image))

  return (
    <div className="product-showcase" role="group" aria-label={`${name || 'Product'} screenshots`}>
      {screens.map((screen) => {
        const media = screen.image as Document | undefined
        const ratio = media && media.width > 0 && media.height > 0 ? media.width / media.height : 1.6
        return (
          <a
            key={screen.position}
            className={`product-showcase__screen product-showcase__screen--${screen.position}`}
            href={mediaURL(screen.image)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open screenshot: ${screen.caption || mediaAlt(screen.image, name || 'Product')} (new tab)`}
            style={{ '--screen-ratio': ratio } as CSSProperties}
          >
            <Picture
              media={screen.image}
              alt={screen.caption || name}
              className="product-showcase__image"
                sizes={
                  screen.position === 'main'
                    ? '(max-width: 760px) 90vw, 70vw'
                    : '(max-width: 760px) 30vw, 32vw'
                }
            />
            {screen.caption ? <span className="product-showcase__caption">{screen.caption}</span> : null}
          </a>
        )
      })}
    </div>
  )
}
