import { useEffect, useRef } from 'react'

export default function ScrollReveal({ children, delay, tag: Tag = 'div', className = '', style, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          observer.unobserve(el)
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal-hidden ${className}`}
      data-delay={delay}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
