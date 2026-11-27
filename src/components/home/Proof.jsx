import { useEffect, useRef, useState } from 'react'

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const [v, setV] = useState(to) // final value is the default, so no-JS / reduced motion stay correct

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    let raf
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const step = (t) => {
          const k = Math.min(1, (t - t0) / 1400)
          setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
          if (k < 1) raf = requestAnimationFrame(step)
        }
        setV(0)
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.6 }
    )
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])

  return <b ref={ref}>{v}{suffix}</b>
}

export default function Proof() {
  return (
    <section className="vr-proof" aria-label="Company facts"><div className="vr-wrap"><div className="vr-stats"><div className="vr-stat"><Counter to={10} suffix="+" /><span>Years in Bengaluru</span></div><div className="vr-stat"><Counter to={500} suffix="+" /><span>Homes delivered</span></div><div className="vr-stat"><b>ISO</b><span>9001:2015 certified</span></div><div className="vr-stat"><Counter to={10} suffix=" yrs" /><span>Structural warranty, up to</span></div></div></div><div className="vr-brands"><p>Built with trusted brands</p><div className="vr-track"><span>UltraTech Cement</span><span>JSW Steel</span><span>Asian Paints</span><span>Jaquar</span><span>Hindware</span><span>Havells</span><span>Kajaria Tiles</span><span>Finolex</span><span>Supreme</span><span aria-hidden="true" style={{display: "contents"}}><span>UltraTech Cement</span><span>JSW Steel</span><span>Asian Paints</span><span>Jaquar</span><span>Hindware</span><span>Havells</span><span>Kajaria Tiles</span><span>Finolex</span><span>Supreme</span></span></div></div></section>
  )
}
