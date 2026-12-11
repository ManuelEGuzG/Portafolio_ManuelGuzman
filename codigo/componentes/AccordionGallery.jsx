'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './AccordionGallery.css';

const DEFAULT_ITEMS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '#' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
];

export default function AccordionGallery({
  items = DEFAULT_ITEMS,
  defaultIndex = 2,
  accentColor = '#F2F2F2',
  overlayColor = '#050505',
  textColor = '#F2F2F2',
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  className = '',
  onItemSelect
}) {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const grayscaleRefs = useRef([]);
  const dimRefs = useRef([]);
  const frameRefs = useRef([]);
  const labelRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const timelineRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);
  const [active, setActive] = useState(
    items.length ? Math.min(Math.max(defaultIndex, 0), items.length - 1) : -1
  );
  const [compact, setCompact] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const vertical = orientation === 'vertical' || compact;
  const count = items.length;

  useEffect(() => {
    const compactQuery = window.matchMedia('(max-width: 520px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateCompact = () => setCompact(compactQuery.matches);
    const updateMotion = () => setPrefersReducedMotion(motionQuery.matches);
    updateCompact();
    updateMotion();
    compactQuery.addEventListener('change', updateCompact);
    motionQuery.addEventListener('change', updateMotion);
    return () => {
      compactQuery.removeEventListener('change', updateCompact);
      motionQuery.removeEventListener('change', updateMotion);
    };
  }, []);

  const applyLayout = useCallback((animate) => {
    const panels = panelRefs.current;
    const root = rootRef.current;
    if (!root || !panels.length) return;

    const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
    const rect = root.getBoundingClientRect();
    const total = vertical ? rect.height : rect.width;
    const usable = Math.max(total - gap * (count - 1), 120);
    const expandedSize = count > 1 ? usable * ratio : usable;
    const collapsedSize = count > 1 ? (usable - expandedSize) / (count - 1) : usable;
    const slotSize = usable / count;
    const transitionDuration = animate && !prefersReducedMotion ? duration : 0;
    const timeline = gsap.timeline();
    let position = 0;

    timelineRef.current?.kill();
    panels.forEach((panel, index) => {
      if (!panel) return;
      const isActive = index === active;
      const size = isActive ? expandedSize : collapsedSize;
      const scale = size / slotSize;
      const x = vertical ? 0 : position;
      const y = vertical ? position : 0;
      const frame = frameRefs.current[index];
      const label = labelRefs.current[index];
      const media = mediaRefs.current[index];
      const grayscaleLayer = grayscaleRefs.current[index];
      const dimLayer = dimRefs.current[index];
      const bar = barRefs.current[index];
      const text = textRefs.current[index];
      const rotation = isActive ? 0 : index < active ? tilt : -tilt;

      panel.style.setProperty('--ag-slot-size', `${slotSize}px`);
      if (frame) {
        frame.style.width = vertical ? '100%' : `${size}px`;
        frame.style.height = vertical ? `${size}px` : '100%';
      }

      timeline.to(panel, {
        x,
        y,
        scaleX: vertical ? 1 : scale,
        scaleY: vertical ? scale : 1,
        rotateX: vertical ? -rotation : 0,
        rotateY: vertical ? 0 : rotation,
        duration: transitionDuration,
        ease
      }, 0);

      if (frame) {
        timeline.to(frame, {
          scaleX: vertical ? 1 : 1 / scale,
          scaleY: vertical ? 1 / scale : 1,
          duration: transitionDuration,
          ease
        }, 0);
      }
      if (label) {
        label.style.width = vertical ? '' : `${Math.max(size - 40, 0)}px`;
        timeline.to(label, {
          scaleX: vertical ? 1 : 1 / scale,
          scaleY: vertical ? 1 / scale : 1,
          duration: transitionDuration,
          ease
        }, 0);
      }

      if (media) {
        const drift = Math.max(-1.5, Math.min(1.5, active - index));
        const shift = drift * parallax * mediaSizeRef.current * 0.06;
        timeline.to(media, {
          xPercent: -50,
          yPercent: -50,
          x: vertical ? 0 : isActive ? 0 : shift,
          y: vertical ? (isActive ? 0 : shift) : 0,
          duration: transitionDuration,
          ease
        }, 0);
      }
      if (grayscaleLayer) {
        timeline.to(grayscaleLayer, {
          opacity: grayscale && !isActive ? 1 : 0,
          duration: transitionDuration,
          ease
        }, 0);
      }
      if (dimLayer) {
        timeline.to(dimLayer, {
          opacity: isActive ? 0 : 0.35,
          duration: transitionDuration,
          ease
        }, 0);
      }

      if (showLabels && bar && text) {
        timeline.to([bar, text], {
          opacity: isActive ? 1 : 0,
          x: isActive ? 0 : -14,
          duration: isActive ? transitionDuration : transitionDuration * 0.6,
          ease,
          stagger: isActive && !prefersReducedMotion ? stagger : 0
        }, 0);
      }
      position += size + gap;
    });

    timelineRef.current = timeline;
  }, [
    active, count, expandRatio, vertical, gap, prefersReducedMotion,
    duration, ease, tilt, parallax, grayscale, showLabels, stagger
  ]);

  const applyLayoutRef = useRef(applyLayout);
  applyLayoutRef.current = applyLayout;

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return undefined;
    const measure = () => {
      const rect = element.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      mediaSizeRef.current = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
      element.style.setProperty('--ag-media-size', `${mediaSizeRef.current}px`);
      applyLayoutRef.current(false);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [gap, count, expandRatio, vertical]);

  useEffect(() => {
    setActive(count ? Math.min(Math.max(defaultIndex, 0), count - 1) : -1);
  }, [defaultIndex, count]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(() => () => timelineRef.current?.kill(), []);

  const handleClick = (index, event) => {
    if (index !== active) {
      event.preventDefault();
      setActive(index);
      return;
    }
    onItemSelect?.(index);
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (index !== active) setActive(index);
      else onItemSelect?.(index);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index + 1) % count);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index - 1 + count) % count);
    }
  };

  if (!count) return null;

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--ag-accent': accentColor,
        '--ag-overlay': overlayColor,
        '--ag-text': textColor,
        '--ag-gap': `${gap}px`,
        '--ag-radius': `${radius}px`,
        height: vertical ? `${Math.round(height * (compact ? 0.86 : 1.6))}px` : `${height}px`
      }}
      role="list"
      aria-label="Image accordion gallery"
    >
      {items.map((item, index) => {
        const isActive = index === active;
        const Tag = item.link ? 'a' : 'div';

        return (
          <Tag
            key={item.image || index}
            ref={(element) => { panelRefs.current[index] = element; }}
            className={`ag-panel${isActive ? ' ag-panel--active' : ''}`}
            style={{ borderRadius: `${radius}px` }}
            href={item.link || undefined}
            onClick={(event) => handleClick(index, event)}
            onMouseEnter={() => { if (trigger === 'hover') setActive(index); }}
            onFocus={() => setActive(index)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
          >
            <span
              className="ag-panel__frame"
              ref={(element) => { frameRefs.current[index] = element; }}
            >
              <span
                className="ag-panel__media"
                ref={(element) => { mediaRefs.current[index] = element; }}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.label || ''}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
                <img
                  className="ag-panel__grayscale"
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  ref={(element) => { grayscaleRefs.current[index] = element; }}
                />
              </span>
              <span className="ag-panel__overlay" aria-hidden="true" />
              <span className="ag-panel__dim" aria-hidden="true" ref={(element) => { dimRefs.current[index] = element; }} />
            </span>
            {showLabels && (
              <span
                className="ag-panel__label"
                aria-hidden="true"
                ref={(element) => { labelRefs.current[index] = element; }}
              >
                <span className="ag-panel__bar" ref={(element) => { barRefs.current[index] = element; }} />
                <span className="ag-panel__text" ref={(element) => { textRefs.current[index] = element; }}>
                  {item.label}
                </span>
              </span>
            )}
          </Tag>
        );
      })}
    </div>
  );
}
