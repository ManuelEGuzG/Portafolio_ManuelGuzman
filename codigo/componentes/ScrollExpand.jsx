import { useCallback, useEffect, useRef } from 'react'
import SplitText from './SplitText.jsx'
import './ScrollExpand.css'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const smoothstep = (edge0, edge1, value) => {
  const progress = clamp((value - edge0) / (edge1 - edge0 || 1e-6), 0, 1)
  return progress * progress * (3 - 2 * progress)
}

const getDocumentTop = (element) => {
  let top = 0
  let current = element
  while (current && current !== document.body) {
    top += current.offsetTop
    current = current.offsetParent
  }
  return top
}

export default function ScrollExpand({
  src = '',
  mediaType = 'image',
  poster = '',
  alt = '',
  title = '',
  scrollHint = '',
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  initialBrightness = 0.32,
  initialGrayscale = 1,
  initialVeilOpacity = 0.58,
  useWindowScroll = false,
  enabled = true,
  className = '',
  style
}) {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const frameRef = useRef(null)
  const mediaRef = useRef(null)
  const titleRef = useRef(null)
  const veilRef = useRef(null)
  const hintRef = useRef(null)
  const propsRef = useRef({})

  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    initialBrightness,
    initialGrayscale,
    initialVeilOpacity,
    useWindowScroll,
    enabled
  }

  const applyProgress = useCallback((progress) => {
    const frame = frameRef.current
    const media = mediaRef.current
    if (!frame || !media) return

    const config = propsRef.current
    const easedProgress = smoothstep(0, 1, progress)
    const width = config.startWidth + (100 - config.startWidth) * easedProgress
    const height = config.startHeight + (100 - config.startHeight) * easedProgress
    const insetX = Math.max(0, (100 - width) / 2)
    const insetY = Math.max(0, (100 - height) / 2)
    const radius = config.startRadius + (config.endRadius - config.startRadius) * easedProgress

    frame.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`
    media.style.transform = `scale(${config.mediaZoom + (1 - config.mediaZoom) * easedProgress})`
    media.style.filter = `grayscale(${config.initialGrayscale * (1 - easedProgress)}) brightness(${config.initialBrightness + (1 - config.initialBrightness) * easedProgress})`

    if (veilRef.current) veilRef.current.style.opacity = `${config.initialVeilOpacity * (1 - easedProgress)}`

    if (titleRef.current) titleRef.current.style.opacity = `${1 - easedProgress}`

    if (hintRef.current) {
      const fade = smoothstep(0, 0.12, progress)
      hintRef.current.style.opacity = `${1 - fade}`
      hintRef.current.style.transform = `translate3d(0, ${8 * fade}px, 0)`
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    const stage = stageRef.current
    if (!root || !track || !stage) return undefined

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = motionQuery.matches
    let frameId = 0
    let current = 0
    let target = 0
    let stageHeight = 0
    let trackDocumentTop = 0
    let running = false

    const measure = () => {
      const config = propsRef.current
      stageHeight = config.useWindowScroll ? window.innerHeight : root.clientHeight
      if (stageHeight <= 0) return

      stage.style.height = `${stageHeight}px`
      const trackMultiplier = reduceMotion
        ? 1
        : 1 + Math.max(0, config.scrollDistance) + Math.max(0, config.holdDistance)
      track.style.height = `${stageHeight * trackMultiplier}px`
      if (config.useWindowScroll) {
        trackDocumentTop = getDocumentTop(track)
      }
    }

    const readProgress = () => {
      const config = propsRef.current
      if (!config.enabled || reduceMotion) return 1
      const span = stageHeight * Math.max(0.01, config.scrollDistance)
      if (config.useWindowScroll) {
        return clamp((window.scrollY - trackDocumentTop) / span, 0, 1)
      }
      return clamp(root.scrollTop / span, 0, 1)
    }

    const tick = () => {
      const config = propsRef.current
      const smoothingFactor = config.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * config.smoothing))
      current += (target - current) * smoothingFactor
      if (Math.abs(target - current) < 0.0004) {
        current = target
        running = false
      }
      applyProgress(current)
      frameId = running ? requestAnimationFrame(tick) : 0
    }

    const kick = () => {
      if (running) return
      running = true
      if (!frameId) frameId = requestAnimationFrame(tick)
    }

    const updateProgress = () => {
      target = readProgress()
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target
        applyProgress(current)
        return
      }
      kick()
    }

    const onResize = () => {
      measure()
      updateProgress()
    }

    const onMotionPreferenceChange = (event) => {
      reduceMotion = event.matches
      measure()
      target = readProgress()
      current = target
      applyProgress(current)
    }

    measure()
    target = readProgress()
    current = target
    applyProgress(current)

    const scroller = useWindowScroll ? window : root
    scroller.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', onResize)
    motionQuery.addEventListener('change', onMotionPreferenceChange)

    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(root)

    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      scroller.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', onResize)
      motionQuery.removeEventListener('change', onMotionPreferenceChange)
      resizeObserver.disconnect()
    }
  }, [applyProgress, useWindowScroll])

  const media = mediaType === 'video' ? (
    <video
      ref={mediaRef}
      className="scroll-expand__media"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
    />
  ) : (
    <img
      ref={mediaRef}
      className="scroll-expand__media"
      src={src}
      alt={alt}
      draggable={false}
      decoding="async"
    />
  )

  return (
    <div
      ref={rootRef}
      className={`scroll-expand ${useWindowScroll ? '' : 'scroll-expand--scroller'} ${className}`.trim()}
      style={style}
    >
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          <div ref={frameRef} className="scroll-expand__frame">
            {media}
            <div ref={veilRef} className="scroll-expand__veil" />
          </div>
          {title ? (
            <div ref={titleRef} className="scroll-expand__title">
              <SplitText
                text={title}
                tag="h1"
                color="#F2F2F2"
                effect="rise"
                trigger="load"
                splitType="chars"
                hoverEffect="none"
                delay={24}
                duration={0.75}
                staggerFrom="start"
                textAlign="center"
                className="scroll-expand__split-text"
              />
            </div>
          ) : null}
          {scrollHint ? (
            <div ref={hintRef} className="scroll-expand__hint" aria-hidden="true">
              {scrollHint}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
