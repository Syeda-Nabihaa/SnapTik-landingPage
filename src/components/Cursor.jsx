import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
      }
    }

    const animate = () => {
      ringX += (mouseX - ringX - 12) * 0.12
      ringY += (mouseY - ringY - 12) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      }
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    const raf = requestAnimationFrame(animate)

    const onEnter = () => {
      if (dotRef.current) {
        dotRef.current.style.transform += ' scale(2)'
        dotRef.current.style.backgroundColor = '#FF6B6B'
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '0'
      }
    }
    
    const onLeave = () => {
      if (dotRef.current) {
        const transform = dotRef.current.style.transform.replace(' scale(2)', '')
        dotRef.current.style.transform = transform
        dotRef.current.style.backgroundColor = '#FF6B6B'
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1'
      }
    }

    // Add cursor styles to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [role="button"], .cursor-pointer')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={ringRef} className="custom-cursor-ring" />
    </>
  )
}