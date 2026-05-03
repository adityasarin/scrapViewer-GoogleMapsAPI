import { useState, useEffect, useRef } from 'react'

const OVERSCAN = 10

export default function useVirtualList(items, itemHeight) {
  const containerRef = useRef(null)
  const [scrollTop, setScrollTop] = useState(0)
  const [containerHeight, setContainerHeight] = useState(600)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const ro = new ResizeObserver(([entry]) => {
      setContainerHeight(entry.contentRect.height)
    })
    ro.observe(el)

    const onScroll = () => setScrollTop(el.scrollTop)
    el.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', onScroll)
    }
  }, [])

  const totalHeight = items.length * itemHeight
  const startIdx = Math.max(0, Math.floor(scrollTop / itemHeight) - OVERSCAN)
  const visibleCount = Math.ceil(containerHeight / itemHeight) + OVERSCAN * 2
  const endIdx = Math.min(items.length, startIdx + visibleCount)
  const visibleItems = items.slice(startIdx, endIdx).map((item, i) => ({
    item,
    index: startIdx + i,
  }))
  const offsetY = startIdx * itemHeight

  return { containerRef, totalHeight, offsetY, visibleItems }
}
