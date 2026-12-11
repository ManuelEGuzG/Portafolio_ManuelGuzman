import { isValidElement, useId, useLayoutEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import './BranchedMenu.css'

const PAD = 6
const MARK = 16

const toSet = (open) => new Set(
  Array.isArray(open) ? open : typeof open === 'number' && open >= 0 ? [open] : []
)

const renderIcon = (icon) => (
  isValidElement(icon)
    ? icon
    : <HugeiconsIcon icon={icon} size={16} strokeWidth={1.8} aria-hidden="true" />
)

export default function BranchedMenu({
  items = [],
  defaultOpen = 0,
  defaultActive = '',
  activeValue,
  activeValues,
  onSelect,
  onToggle,
  ariaLabel = 'Project filters',
  color = '#F2F2F2',
  accentColor = '#F2F2F2',
  lineColor = '#3D3D3D',
  width = 240,
  rowHeight = 36,
  indent = 40,
  trunk = 14,
  radius = 10,
  lineWidth = 1.5,
  fontSize = 14,
  drawDuration = 400,
  foldDuration = 300,
  className = ''
}) {
  const menuId = useId()
  const [open, setOpen] = useState(() => toSet(defaultOpen))
  const [internalActive, setInternalActive] = useState(() => {
    if (defaultActive) return defaultActive
    const defaults = toSet(defaultOpen)
    const section = items.find((item, index) => item.children && defaults.has(index))
    return section?.children?.[0]?.value ?? ''
  })
  const navRef = useRef(null)
  const heads = useRef([])
  const markerRef = useRef(null)
  const callbacks = useRef({ onSelect, onToggle })
  callbacks.current = { onSelect, onToggle }

  const active = activeValue === undefined ? internalActive : activeValue
  const selectedValues = new Set(activeValues ?? [active])
  const activeSection = items.findIndex((item) => item.children?.some((child) => child.value === active))
  const markerShown = activeSection >= 0 && open.has(activeSection)

  useLayoutEffect(() => {
    const place = (glide) => {
      const marker = markerRef.current
      const heading = heads.current[activeSection]
      if (!marker) return

      const visible = markerShown && heading
      if (!glide) marker.style.transition = 'none'
      if (visible) marker.style.top = `${heading.offsetTop + (heading.offsetHeight - MARK) / 2}px`
      marker.toggleAttribute('data-on', Boolean(visible))

      if (!glide) {
        void marker.offsetHeight
        marker.style.transition = ''
      }
    }

    place(true)
    let firstResize = true
    const observer = new ResizeObserver(() => {
      if (firstResize) {
        firstResize = false
        return
      }
      place(false)
    })
    if (navRef.current) observer.observe(navRef.current)
    return () => observer.disconnect()
  }, [activeSection, fontSize, items, markerShown, rowHeight])

  const select = (value, item) => {
    setInternalActive(value)
    callbacks.current.onSelect?.(value, item)
  }

  const toggle = (index) => {
    const isOpen = !open.has(index)
    setOpen((previous) => {
      const next = new Set(previous)
      if (isOpen) next.add(index)
      else next.delete(index)
      return next
    })
    callbacks.current.onToggle?.(index, isOpen)
  }

  const branchRadius = Math.min(radius, rowHeight / 2 - 2)
  const endX = indent - 8
  const rowY = (index) => PAD + index * rowHeight + rowHeight / 2
  const branch = (index) => `M ${trunk} ${rowY(index) - branchRadius} A ${branchRadius} ${branchRadius} 0 0 0 ${trunk + branchRadius} ${rowY(index)} H ${endX}`
  const reach = (index) => `M ${trunk} 0 V ${rowY(index) - branchRadius} A ${branchRadius} ${branchRadius} 0 0 0 ${trunk + branchRadius} ${rowY(index)} H ${endX}`
  const lineLength = (index) => rowY(index) - branchRadius + (Math.PI * branchRadius) / 2 + (endX - trunk - branchRadius)

  return (
    <nav
      ref={navRef}
      className={`branched-menu${className ? ` ${className}` : ''}`}
      aria-label={ariaLabel}
      style={{
        '--bm-w': `${width}px`,
        '--bm-ink': color,
        '--bm-accent': accentColor,
        '--bm-line': lineColor,
        '--bm-font': `${fontSize}px`,
        '--bm-row': `${rowHeight}px`,
        '--bm-indent': `${indent}px`,
        '--bm-line-w': lineWidth,
        '--bm-draw': `${drawDuration}ms`,
        '--bm-fold': `${foldDuration}ms`
      }}
    >
      <span ref={markerRef} className="branched-menu__marker" aria-hidden="true" />
      {items.map((item, index) => {
        if (item.kind === 'label') {
          heads.current[index] = null
          return (
            <p key={item.id ?? item.label} className="branched-menu__group-label">
              {item.label}
            </p>
          )
        }

        const children = item.children
        const isOpen = Boolean(children && open.has(index))
        const leafValue = item.value ?? item.label
        const isSelected = !children && selectedValues.has(leafValue)
        const bodyHeight = children ? PAD * 2 + children.length * rowHeight : 0
        const sectionId = `${menuId}-section-${index}`

        return (
          <div
            key={item.value ?? item.label}
            className="branched-menu__section"
            data-open={isOpen ? '' : undefined}
          >
            <button
              ref={(element) => {
                heads.current[index] = element
              }}
              type="button"
              className="branched-menu__head"
              aria-expanded={children ? isOpen : undefined}
              aria-controls={children ? sectionId : undefined}
              aria-pressed={children ? undefined : isSelected}
              data-active={isSelected ? '' : undefined}
              onClick={() => (children ? toggle(index) : select(leafValue, item))}
            >
              <span className="branched-menu__head-label">{item.label}</span>
              {children && <span className="branched-menu__caret" aria-hidden="true" />}
            </button>
            {children && (
              <div id={sectionId} className="branched-menu__body">
                <div className="branched-menu__fold">
                  <div className="branched-menu__tree" style={{ height: bodyHeight }}>
                    <svg className="branched-menu__lines" width={indent} height={bodyHeight} aria-hidden="true">
                      <path className="branched-menu__base" d={`M ${trunk} 0 V ${rowY(children.length - 1) - branchRadius}`} />
                      {children.map((child, childIndex) => (
                        <path key={child.value} className="branched-menu__base" d={branch(childIndex)} />
                      ))}
                      {children.map((child, childIndex) => (
                        <path
                          key={child.value}
                          className="branched-menu__reach"
                          d={reach(childIndex)}
                          style={{
                            strokeDasharray: lineLength(childIndex),
                            strokeDashoffset: child.value === active ? 0 : lineLength(childIndex)
                          }}
                        />
                      ))}
                    </svg>
                    {children.map((child) => {
                      const selected = selectedValues.has(child.value)
                      return (
                        <button
                          key={child.value}
                          type="button"
                          className="branched-menu__item"
                          aria-pressed={selected}
                          data-active={selected ? '' : undefined}
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => select(child.value, child)}
                        >
                          {child.icon && (
                            <span className="branched-menu__icon" aria-hidden="true">
                              {renderIcon(child.icon)}
                            </span>
                          )}
                          <span className="branched-menu__label">{child.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
