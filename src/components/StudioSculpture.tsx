'use client'

import { useEffect, useRef } from 'react'

// A loop of translucent fins. Rotate each cross section about the tangent,
// project it through a perspective camera and paint from back to front.
function drawLoop(
  ctx: CanvasRenderingContext2D,
  phase: number,
  yaw: number,
  pitch: number,
  radius: number,
) {
  const { width, height } = ctx.canvas
  const { cos, sin, PI } = Math
  const lean = 0.86 + pitch * 0.16 + 0.09 * sin(phase)
  const roll = -0.48 + yaw * 0.12 + 0.08 * cos(phase)
  const ca = cos(lean),
    sa = sin(lean),
    cb = cos(roll),
    sb = sin(roll)
  const count = 162
  const fins = Array.from({ length: count }, (_, i) => {
    const a = (i * 2 * PI) / count
    const x = cos(a),
      y = sin(a)
    const wave = 0.22 * sin(2 * a + phase)
    const z = y * sa + wave * ca
    const size = (width * radius) / (1 - z * 0.12)
    const twist = a * 1.5 + phase * 0.65
    const u = cos(twist),
      v = sin(twist)
    // Radial and upright axes of the fin after rotating the ring.
    const radialX = x * cb - y * ca * sb,
      radialY = x * sb + y * ca * cb
    const upX = sa * sb,
      upY = -sa * cb
    const light = 0.5 + 0.5 * cos(3 * a - 0.5 + phase * 1.3)
    return {
      z,
      x: width / 2 + size * (radialX + upX * wave),
      y: height / 2 + size * (radialY + upY * wave),
      ax: size * (radialX * u + upX * v),
      ay: size * (radialY * u + upY * v),
      bx: size * (upX * u - radialX * v),
      by: size * (upY * u - radialY * v),
      light,
    }
  })
  fins.sort((a, b) => a.z - b.z)
  ctx.resetTransform()
  ctx.clearRect(0, 0, width, height)
  const color = ctx.createLinearGradient(-0.45, -0.21, 0.46, 0.21)
  color.addColorStop(0, 'rgba(169,193,255,.32)')
  color.addColorStop(0.23, 'rgba(114,82,247,.19)')
  color.addColorStop(0.56, 'rgba(99,54,225,.12)')
  color.addColorStop(0.8, 'rgba(163,145,255,.18)')
  color.addColorStop(1, 'rgba(212,249,255,.43)')
  ctx.fillStyle = color
  ctx.lineWidth = 0.006
  const blade = new Path2D()
  blade.roundRect(-0.46, -0.21, 0.92, 0.42, 0.075)
  for (const fin of fins) {
    const { ax, ay, bx, by, x, y, light, z } = fin
    ctx.setTransform(ax, ay, bx, by, x, y)
    ctx.fill(blade)
    ctx.strokeStyle = `hsla(${248 + 12 * light},94%,${68 + 27 * light + 4 * z}%,.88)`
    ctx.stroke(blade)
  }
}

export function StudioSculpture() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest<HTMLElement>('section')
    const ctx = canvas?.getContext('2d')
    if (
      !canvas ||
      !ctx ||
      !hero ||
      !window.Path2D?.prototype.roundRect ||
      !window.IntersectionObserver ||
      !window.ResizeObserver
    )
      return
    const devices = hero.querySelector<HTMLElement>('.studio-devices')
    const radius = devices ? 0.29 : 0.255
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false,
      frame = 0,
      last = 0,
      phase = 0
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0
    function pointer(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || reduced.matches) return
      const bounds = hero!.getBoundingClientRect()
      targetX = (2 * (e.clientX - bounds.left)) / bounds.width - 1
      targetY = (2 * (e.clientY - bounds.top)) / bounds.height - 1
    }
    function reset() {
      targetX = targetY = 0
    }
    const render = (time: number) => {
      frame = requestAnimationFrame(render)
      if (time - last < 32) return
      const dt = Math.min(time - last, 64)
      last = time
      phase += dt * 0.00032
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.001) {
        const mix = 1 - Math.exp(-dt / 160)
        x += (targetX - x) * mix
        y += (targetY - y) * mix
        devices?.style.setProperty('--look-x', x.toFixed(3))
        devices?.style.setProperty('--look-y', y.toFixed(3))
      }
      drawLoop(ctx, phase, x, y, radius)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden) return
      const scale = Math.min(window.devicePixelRatio, 1.6, 1250 / canvas.clientWidth)
      canvas.width = Math.round(canvas.clientWidth * scale)
      canvas.height = Math.round(canvas.clientHeight * scale)
      drawLoop(ctx, phase, x, y, radius)
      if (!reduced.matches) frame = requestAnimationFrame(render)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const resize = new ResizeObserver(update)
    observer.observe(hero)
    resize.observe(canvas)
    reduced.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    hero.addEventListener('pointermove', pointer)
    hero.addEventListener('pointerleave', reset)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      reduced.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
      hero.removeEventListener('pointermove', pointer)
      hero.removeEventListener('pointerleave', reset)
    }
  }, [])
  return <canvas ref={ref} className="studio-sculpture" aria-hidden="true" />
}
