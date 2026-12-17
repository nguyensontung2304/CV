import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue } from 'framer-motion'
import './ScrollBear.scss'

export default function ScrollBear() {
  const x = useMotionValue(16)
  const previousY = useRef(0)
  const [direction, setDirection] = useState('right')

  useEffect(() => {
    const updatePosition = (nextDirection) => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0
      const bearWidth = window.innerWidth < 600 ? 58 : 76
      const maxX = Math.max(12, window.innerWidth - bearWidth - 12)
      x.set(12 + progress * (maxX - 12))
      if (nextDirection) setDirection((current) => current === nextDirection ? current : nextDirection)
    }

    const onScroll = () => {
      const nextDirection = window.scrollY >= previousY.current ? 'right' : 'left'
      updatePosition(nextDirection)
      previousY.current = window.scrollY
    }

    const onResize = () => updatePosition()
    updatePosition()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [x])

  return (
    <motion.div className="scroll-bear" style={{ x }} aria-hidden="true">
      <svg className={`scroll-bear__character ${direction === 'left' ? 'is-reversed' : ''}`} viewBox="0 0 100 90" role="presentation">
        <ellipse className="bear-shadow" cx="51" cy="82" rx="34" ry="5" />
        <g className="bear-legs">
          <ellipse className="bear-leg bear-leg--back" cx="37" cy="72" rx="8" ry="13" />
          <ellipse className="bear-leg bear-leg--front" cx="63" cy="72" rx="8" ry="13" />
          <ellipse className="bear-foot bear-foot--back" cx="34" cy="81" rx="10" ry="5" />
          <ellipse className="bear-foot bear-foot--front" cx="65" cy="81" rx="10" ry="5" />
        </g>
        <g className="bear-torso">
          <g className="bear-arms">
          <ellipse className="bear-arm bear-arm--left" cx="27" cy="53" rx="8" ry="15" transform="rotate(25 27 53)" />
          <ellipse className="bear-arm bear-arm--right" cx="73" cy="53" rx="8" ry="15" transform="rotate(-25 73 53)" />
          </g>
          <ellipse className="bear-body" cx="50" cy="59" rx="25" ry="25" />
          <ellipse className="bear-belly" cx="50" cy="64" rx="14" ry="16" />
        </g>
        <circle className="bear-ear" cx="32" cy="25" r="12" />
        <circle className="bear-ear-inner" cx="32" cy="25" r="6" />
        <circle className="bear-ear" cx="68" cy="25" r="12" />
        <circle className="bear-ear-inner" cx="68" cy="25" r="6" />
        <ellipse className="bear-head" cx="50" cy="39" rx="28" ry="24" />
        <ellipse className="bear-muzzle" cx="50" cy="47" rx="13" ry="9" />
        <circle className="bear-eye" cx="41" cy="38" r="2" />
        <circle className="bear-eye" cx="59" cy="38" r="2" />
        <ellipse className="bear-nose" cx="50" cy="44" rx="3.5" ry="2.6" />
        <path className="bear-mouth" d="M50 46v2m0 0c-2 3-5 3-7 1m7-1c2 3 5 3 7 1" />
        <circle className="bear-cheek" cx="34" cy="47" r="3" />
        <circle className="bear-cheek" cx="66" cy="47" r="3" />
      </svg>
    </motion.div>
  )
}
