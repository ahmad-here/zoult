'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import HeroStack from '../HeroStack'

/** Flat SVG version of the Z: shown while Three.js loads, and kept if WebGL is unavailable. */
const Fallback = () => (
  <div className="absolute inset-0 flex items-center">
    <HeroStack />
  </div>
)

// Three.js is loaded only in the browser and only for this component, so it never blocks the first paint.
const Scene = dynamic(() => import('./Scene'), { ssr: false, loading: Fallback })

export default function Hero3D() {
  const [webgl, setWebgl] = useState<boolean | null>(null)

  useEffect(() => {
    let ok = false
    try {
      const c = document.createElement('canvas')
      ok = !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      ok = false
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- WebGL support can only be detected in the browser
    setWebgl(ok)
  }, [])

  return (
    <div
      className="relative w-full aspect-[5/4]"
      role="img"
      aria-label="The Zoult Z in 3D, split into the three layers we build: interface, application and infrastructure"
    >
      <div className="pointer-events-none absolute left-[12%] top-[18%] h-[64%] w-[52%] rounded-full bg-neon/[0.13] blur-[90px]" aria-hidden="true" />
      {webgl ? <Scene /> : <Fallback />}
    </div>
  )
}
