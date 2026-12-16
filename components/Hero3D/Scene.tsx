'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

const NEON = '#B4E300'

// Corner points of the three Z bars, in the logo's 128x128 SVG space (see components/Logo).
const BARS: [number, number][][] = [
  [[17, 9], [112, 9], [100, 31], [17, 31]],
  [[67, 37], [111, 37], [61, 92], [17, 92]],
  [[28, 98], [111, 98], [111, 120], [16, 120]],
]

const LAYERS = [
  { name: 'Interface', text: 'Web and mobile apps, UI/UX design', from: [-2.5, 2.2, 1.5], spin: -0.9, label: [1.85, 1.47] },
  { name: 'Application', text: 'APIs, business logic, AI features', from: [2.8, 0.2, -1.2], spin: 0.8, label: [1.85, 0] },
  { name: 'Infrastructure', text: 'Cloud hosting, DevOps, monitoring', from: [-2.2, -2.4, 1.8], spin: -0.7, label: [1.85, -1.5] },
] as const

const DEPTH = 0.72
const SCALE = 1 / 30 // SVG units to scene units
const toScene = ([x, y]: [number, number]) => new THREE.Vector2((x - 64) * SCALE, (64 - y) * SCALE)

function useLayerGeometry(points: [number, number][]) {
  return useMemo(() => {
    const shape = new THREE.Shape(points.map(toScene))
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: 4,
      curveSegments: 1,
    })
    geo.translate(0, 0, -DEPTH / 2)
    return geo
  }, [points])
}

function Layer({ index, setRef }: { index: number; setRef: (i: number, g: THREE.Group | null) => void }) {
  const geometry = useLayerGeometry(BARS[index])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <group ref={(g) => setRef(index, g)}>
      {/* ExtrudeGeometry groups: 0 = front and back faces, 1 = sides and bevels. */}
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          attach="material-0"
          color={NEON}
          emissive={NEON}
          emissiveIntensity={0.18}
          roughness={0.32}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.2}
        />
        <meshPhysicalMaterial
          attach="material-1"
          color="#1b1b1b"
          roughness={0.16}
          metalness={0.85}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  )
}

function ZModel({
  reduced,
  hovered,
  pointer,
  labels,
}: {
  reduced: boolean
  hovered: React.RefObject<boolean>
  pointer: React.RefObject<{ x: number; y: number }>
  labels: React.RefObject<(HTMLDivElement | null)[]>
}) {
  const anchor = useMemo(() => new THREE.Vector3(), [])
  const group = useRef<THREE.Group>(null)
  const layers = useRef<(THREE.Group | null)[]>([])
  const intro = useRef(reduced ? 1 : 0)
  const spread = useRef(0)
  const setRef = (i: number, g: THREE.Group | null) => {
    layers.current[i] = g
  }

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const damp = THREE.MathUtils.damp

    // Intro: layers fly in from apart and lock together (ease-out cubic).
    intro.current = Math.min(1, intro.current + dt / 1.8)
    const e = 1 - Math.pow(1 - intro.current, 3)

    // Hover pulls the layers apart along depth so each one can be seen.
    spread.current = damp(spread.current, hovered.current ? 1 : 0, 3.5, dt)
    const breathe = reduced ? 0 : (Math.sin(t * 1.1) * 0.5 + 0.5) * 0.12

    layers.current.forEach((g, i) => {
      if (!g) return
      const L = LAYERS[i]
      const offset = 1 - i // top +1, middle 0, bottom -1
      g.position.set(
        L.from[0] * (1 - e) + offset * -0.35 * spread.current,
        L.from[1] * (1 - e) + offset * 0.28 * spread.current,
        L.from[2] * (1 - e) + offset * (0.95 * spread.current + breathe),
      )
      g.rotation.y = L.spin * (1 - e)
      g.rotation.x = L.spin * 0.4 * (1 - e)
    })

    if (!group.current) return
    const idleY = reduced ? 0 : Math.sin(t * 0.35) * 0.16
    group.current.rotation.y = damp(group.current.rotation.y, -0.42 + idleY + pointer.current.x * 0.35, 3, dt)
    group.current.rotation.x = damp(group.current.rotation.x, 0.2 - pointer.current.y * 0.2, 3, dt)
    group.current.position.y = reduced ? 0 : Math.sin(t * 0.8) * 0.07

    // Pin each HTML label to its layer: project the layer's anchor point to screen pixels.
    // Written straight to the DOM (no React state), so it costs nothing per frame.
    const { camera, size } = state
    layers.current.forEach((g, i) => {
      const el = labels.current[i]
      if (!g || !el) return
      g.updateWorldMatrix(true, false)
      anchor.set(LAYERS[i].label[0], LAYERS[i].label[1], DEPTH / 2)
      g.localToWorld(anchor).project(camera)
      const x = (anchor.x * 0.5 + 0.5) * size.width
      const y = (-anchor.y * 0.5 + 0.5) * size.height
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
    })
  })

  return (
    <group ref={group} position={[-1.55, 0, 0]}>
      {LAYERS.map((l, i) => (
        <Layer key={l.name} index={i} setRef={setRef} />
      ))}
    </group>
  )
}

export default function Scene() {
  const wrapper = useRef<HTMLDivElement>(null)
  const hovered = useRef(false)
  const pointer = useRef({ x: 0, y: 0 })
  const labels = useRef<(HTMLDivElement | null)[]>([])
  const [visible, setVisible] = useState(true)
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Track the pointer across the whole window (not just the canvas) for a smooth tilt.
  useEffect(() => {
    if (reduced) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  // Stop rendering while the hero is scrolled out of view.
  useEffect(() => {
    const el = wrapper.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={wrapper}
      className="absolute inset-0"
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
    >
      <Canvas
        frameloop={!visible ? 'never' : reduced ? 'demand' : 'always'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ overflow: 'visible' }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[3, 5, 7]} intensity={1.6} />
        <directionalLight position={[-6, -2, -4]} intensity={0.6} color={NEON} />
        {/* Studio lighting: soft white strips for highlights, neon strips so the dark sides pick up the brand colour. */}
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.4} position={[0, 5, 4]} rotation-x={Math.PI / 2.6} scale={[12, 2.5, 1]} />
          <Lightformer form="rect" intensity={3.2} color={NEON} position={[-6, 0.5, 1]} rotation-y={Math.PI / 2} scale={[10, 1.2, 1]} />
          <Lightformer form="rect" intensity={1.8} color={NEON} position={[6, -1, 0]} rotation-y={-Math.PI / 2} scale={[10, 0.8, 1]} />
          <Lightformer form="rect" intensity={1.2} position={[0, -4, 3]} rotation-x={-Math.PI / 2.4} scale={[10, 1.5, 1]} />
        </Environment>
        <ZModel reduced={reduced} hovered={hovered} pointer={pointer} labels={labels} />
      </Canvas>
      {LAYERS.map((L, i) => (
        <div
          key={L.name}
          ref={(el) => {
            labels.current[i] = el
          }}
          className="absolute left-0 top-0 pointer-events-none will-change-transform"
          style={{ transform: 'translate3d(-9999px, 0, 0)' }}
        >
          <div className="hero3d-label -translate-y-1/2 flex items-start gap-2.5 sm:gap-3 w-[13.5rem] max-w-[36vw] sm:max-w-[13.5rem]" style={{ animationDelay: `${1300 + i * 150}ms` }}>
            <span className="mt-[0.45rem] sm:mt-2 h-px w-4 sm:w-7 shrink-0 bg-gradient-to-r from-neon/0 to-neon" />
            <span>
              <span className="block text-[0.8rem] sm:text-[0.95rem] font-medium tracking-[-0.01em] text-paper leading-tight">{L.name}</span>
              <span className="block text-[0.68rem] sm:text-[0.8rem] leading-snug text-fog mt-0.5 sm:mt-1">{L.text}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
