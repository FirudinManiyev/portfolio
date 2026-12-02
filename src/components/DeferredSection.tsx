import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import RouteLoading from './RouteLoading'

/** Fetch below-the-fold code shortly before it enters the viewport. */
function DeferredSection({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '600px' })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef}>
      {visible ? <Suspense fallback={<RouteLoading />}>{children}</Suspense> : <RouteLoading />}
    </div>
  )
}

export default DeferredSection
