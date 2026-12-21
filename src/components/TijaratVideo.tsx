'use client'

import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Language } from '@/lib/tijarat-demo'

const folder = '/company/tijarat-video/'
const durations = { en: '1:00', ur: '0:27' }

export function TijaratVideoDialog({ ur }: { ur: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const title = ur ? 'ویڈیو دیکھیں' : 'Watch demo'
  return (
    <>
      <button
        type="button"
        className="tour-watch"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true)
          dialog.current?.showModal()
        }}
      >
        <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <path d="M4 2v12l10-6Z" />
        </svg>
        {title}
      </button>
      <dialog
        ref={dialog}
        className="tour-dialog"
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <div>
          <button className="tour-close" type="button" onClick={() => dialog.current?.close()}>
            {ur ? 'بند کریں' : 'Close'} ×
          </button>
          {open && <TijaratVideo ur={ur} />}
        </div>
      </dialog>
    </>
  )
}

function TijaratVideo({ ur }: { ur: boolean }) {
  const language = ur ? 'ur' : 'en'
  const [clip, setClip] = useState<Language>(language)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [portrait, setPortrait] = useState(false)
  const player = useRef<HTMLVideoElement>(null)
  const retryLabel = ur ? 'دوبارہ کوشش کریں' : 'Retry video'
  const titles = ur
    ? { en: 'تجارت کا تعارف', ur: 'کتنا باقی ہے؟' }
    : { en: 'Tijarat overview', ur: 'Checking an unpaid bill' }

  function play(next: Language, tall = portrait) {
    const video = player.current!
    const position = next === clip && tall !== portrait ? video.currentTime : 0
    setFailed(false)
    setStarted(true)
    // Commit the new source and captions before play() while the tap is still active.
    if (next !== clip || tall !== portrait) {
      flushSync(() => {
        setClip(next)
        setPortrait(tall)
      })
      if (position) video.currentTime = position
    } else if (video.error) video.load()
    void video.play().catch(() => {
      if (video.error) setFailed(true)
    })
  }

  return (
    <div className="retail-video" data-portrait={portrait}>
      <div className="retail-film">
        <video
          ref={player}
          playsInline
          controls
          preload="none"
          dir="ltr"
          width={1280}
          height={720}
          poster={folder + clip + '.webp'}
          src={folder + clip + (portrait ? '-portrait.mp4' : '-wide.mp4')}
          aria-label={titles[clip]}
          onPlay={() => setStarted(true)}
          onEnded={() => setStarted(false)}
          onError={() => setFailed(true)}
        >
          {clip === 'ur' && (
            <track kind="captions" src={folder + 'ur.vtt'} srcLang="ur" label="اردو" />
          )}
          <track
            key={clip}
            kind="subtitles"
            src={folder + clip + '-translated.vtt'}
            srcLang={clip === 'ur' ? 'en' : 'ur'}
            label={clip === 'ur' ? 'English' : 'اردو'}
            default={clip !== language}
          />
        </video>
        {(!started || failed) && (
          <button
            className="retail-play"
            type="button"
            onClick={() => play(clip)}
            data-error={failed}
            aria-label={failed ? retryLabel : ur ? 'ویڈیو چلائیں' : 'Play video'}
          >
            {failed ? (
              retryLabel
            ) : (
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6 4.6a1.6 1.6 0 0 1 2.4-1.4l12.2 7.4a1.6 1.6 0 0 1 0 2.8L8.4 20.8A1.6 1.6 0 0 1 6 19.4Z" />
              </svg>
            )}
          </button>
        )}
      </div>
      <div
        className="retail-video-options"
        role="group"
        aria-label={ur ? 'تجارت کی ویڈیوز' : 'Tijarat videos'}
      >
        <strong>{titles[clip]}</strong>
        {(['en', 'ur'] as const).map((key) => (
          <button
            type="button"
            key={key}
            lang={key}
            dir={key === 'ur' ? 'rtl' : 'ltr'}
            aria-pressed={clip === key}
            onClick={() => play(key)}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M3 2v12l10-6Z" />
            </svg>
            {key === 'ur' ? 'اردو' : 'English'} <bdi dir="ltr">{durations[key]}</bdi>
          </button>
        ))}
        <button
          type="button"
          className="retail-orientation"
          onClick={() => play(clip, !portrait)}
          aria-label={ur ? 'عمودی ویڈیو' : 'Portrait video'}
          aria-pressed={portrait}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
            aria-hidden
          >
            <rect x="6" y="2" width="12" height="20" rx="2" />
            <path d="M10 19h4" />
          </svg>
        </button>
      </div>
    </div>
  )
}
