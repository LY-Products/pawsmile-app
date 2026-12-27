'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * 휴대폰의 글자 크기를 크게 해도 정해진 칸을 넘지 않는 짧은 글자(날짜 숫자, 타이머).
 * 칸보다 넓어질 때만 줄이고, 평소에는 아무것도 바꾸지 않는다. 칸의 너비는 부모 요소를 따른다.
 */
export function FitText({ children, className, max }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = ref.current
    const parent = node?.parentElement
    if (!node || !parent) return
    const fit = () => {
      const room = max ?? parent.clientWidth
      const scale = node.offsetWidth > 0 && room > 0 ? Math.min(1, room / node.offsetWidth) : 1
      node.style.transform = scale < 1 ? `scale(${scale.toFixed(3)})` : ''
    }
    fit()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(fit)
    observer.observe(node)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [max])
  return <span ref={ref} data-fit className={cn('inline-block shrink-0 origin-center whitespace-nowrap', className)}>{children}</span>
}
