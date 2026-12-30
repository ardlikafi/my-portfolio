import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

/*
 * Museum of Digital Craft — one physical room, not pasted UI rectangles.
 * Wall, floor, track lights, frames and bench share one camera, one light
 * direction and real shadow maps (Canvas shadows = PCFSoft per R3F docs).
 * Text stays HTML for sharpness and accessibility; the canvas is the room.
 */

function canvasTexture(draw, w = 512, h = 512) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function plasterTexture() {
  const tex = canvasTexture((g, w, h) => {
    g.fillStyle = '#f1eadd'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 26000; i++) {
      const v = 225 + Math.random() * 26
      g.fillStyle = `rgba(${v},${v - 8},${v - 26},${0.16 + Math.random() * 0.2})`
      g.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6)
    }
    for (let i = 0; i < 46; i++) {
      g.fillStyle = `rgba(190,176,150,${0.03 + Math.random() * 0.05})`
      g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 30 + Math.random() * 90, 14 + Math.random() * 40, Math.random(), 0, 7); g.fill()
    }
  })
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 1.4)
  return tex
}

function woodTexture() {
  const tex = canvasTexture((g, w, h) => {
    const rows = 6
    for (let r = 0; r < rows; r++) {
      const y = (r * h) / rows
      const base = 158 + Math.random() * 26
      g.fillStyle = `rgb(${base + 22},${base - 8},${base - 52})`
      g.fillRect(0, y, w, h / rows)
      for (let i = 0; i < 90; i++) {
        g.strokeStyle = `rgba(96,70,42,${0.05 + Math.random() * 0.13})`
        g.lineWidth = 1 + Math.random() * 1.6
        g.beginPath()
        const gy = y + Math.random() * (h / rows)
        g.moveTo(0, gy)
        g.bezierCurveTo(w * 0.3, gy + 3 - Math.random() * 6, w * 0.7, gy + 3 - Math.random() * 6, w, gy)
        g.stroke()
      }
      g.fillStyle = 'rgba(70,50,30,.55)'; g.fillRect(0, y, w, 2)
      g.fillRect(((r * 197) % w), y, 2, h / rows)
    }
  }, 1024, 1024)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(2.4, 2.4)
  return tex
}

/* Honest presentation panel: editorial typography, explicitly not a screenshot. */
function panelTexture(project, bg, glow) {
  return canvasTexture((g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w * 0.4, h)
    grad.addColorStop(0, glow); grad.addColorStop(0.55, bg); grad.addColorStop(1, '#101010')
    g.fillStyle = grad; g.fillRect(0, 0, w, h)
    g.fillStyle = 'rgba(245,241,230,.62)'
    g.font = '600 21px Archivo, sans-serif'
    g.fillText(`EXHIBIT ${project.n} · PRESENTATION PANEL`, 44, 66)
    g.fillStyle = '#f5f1e6'
    g.font = '800 64px Archivo, sans-serif'
    const words = project.title.split(' ')
    words.forEach((word, i) => g.fillText(word, 44, h - 330 + i * 68))
    g.font = '500 27px Inter, sans-serif'
    g.fillStyle = 'rgba(245,241,230,.8)'
    g.fillText(project.meta, 44, h - 330 + words.length * 68 + 10)
    g.strokeStyle = 'rgba(245,241,230,.28)'; g.lineWidth = 2
    g.beginPath(); g.moveTo(44, h - 128); g.lineTo(w - 44, h - 128); g.stroke()
    g.font = '500 25px Inter, sans-serif'
    g.fillStyle = 'rgba(245,241,230,.72)'
    g.fillText(project.panelText, 44, h - 76)
  }, 640, 760)
}

function Artwork({ project, x, onOpen }) {
  const [hovered, setHovered] = useState(false)
  const group = useRef(null)
  const texture = useMemo(() => {
    if (project.img) {
      const tex = new THREE.TextureLoader().setCrossOrigin('anonymous').load(project.img)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 8
      return tex
    }
    return project.n === '02'
      ? panelTexture(project, '#24231e', '#4a4636')
      : panelTexture(project, '#14313a', '#1f4a52')
  }, [project])

  useFrame((_, delta) => {
    if (!group.current) return
    const target = hovered ? 0.09 : 0
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, -1.02 + target, 7, delta)
  })

  return (
    <group ref={group} position={[x, 1.92, -1.02]}>
      {/* frame body casts a real shadow onto the wall behind it */}
      <mesh castShadow receiveShadow
        onClick={(e) => { e.stopPropagation(); onOpen(project) }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = '' }}>
        <boxGeometry args={[1.78, 2.14, 0.09]} />
        <meshStandardMaterial color="#171614" roughness={0.42} metalness={0.08} />
      </mesh>
      {/* matboard */}
      <mesh position={[0, 0, 0.052]} receiveShadow>
        <planeGeometry args={[1.62, 1.98]} />
        <meshStandardMaterial color="#fffdf4" roughness={0.92} />
      </mesh>
      {/* artwork surface */}
      <mesh position={[0, 0.04, 0.058]}>
        <planeGeometry args={[1.38, 1.64]} />
        <meshStandardMaterial map={texture} roughness={0.62} />
      </mesh>
      {/* glass sheen, same light direction as the track heads */}
      <mesh position={[0, 0, 0.064]}>
        <planeGeometry args={[1.62, 1.98]} />
        <meshPhysicalMaterial transparent opacity={0.07} roughness={0.08} metalness={0} color="#ffffff" />
      </mesh>
    </group>
  )
}

function TrackLight({ x, targetX }) {
  const light = useRef(null)
  const target = useMemo(() => new THREE.Object3D(), [])
  useEffect(() => {
    target.position.set(targetX, 1.75, -1.05)
    if (light.current) light.current.target = target
  }, [target, targetX])
  return (
    <group>
      <primitive object={target} />
      <group position={[x, 3.62, 0.55]} rotation={[0.62, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.055, 0.075, 0.3, 24]} />
          <meshStandardMaterial color="#141312" roughness={0.35} metalness={0.35} />
        </mesh>
        <mesh position={[0, -0.16, 0]}>
          <circleGeometry args={[0.062, 24]} />
          <meshBasicMaterial color="#ffe9bd" />
        </mesh>
      </group>
      <spotLight ref={light} position={[x, 3.55, 0.55]} angle={0.52} penumbra={1}
        intensity={58} distance={14} decay={1.9} color="#ffe3b0"
        castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
    </group>
  )
}

function Bench() {
  return (
    <group position={[0, 0, 1.35]}>
      <RoundedBox args={[2.2, 0.15, 0.56]} radius={0.035} position={[0, 0.52, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#3a352c" roughness={0.42} metalness={0.05} />
      </RoundedBox>
      {[-1.02, 1.02].map((x) => (
        <mesh key={x} position={[x, 0.24, 0]} castShadow>
          <boxGeometry args={[0.11, 0.48, 0.5]} />
          <meshStandardMaterial color="#2b2822" roughness={0.45} metalness={0.15} />
        </mesh>
      ))}
    </group>
  )
}

function Room({ projects, onOpen }) {
  const wall = useMemo(plasterTexture, [])
  const floor = useMemo(woodTexture, [])
  return (
    <>
      <hemisphereLight args={['#fff8ea', '#a08c68', 0.95]} />
      <ambientLight intensity={0.62} color="#fff2dd" />
      {/* back wall */}
      <mesh position={[0, 2.1, -1.18]} receiveShadow>
        <planeGeometry args={[11.5, 4.6]} />
        <meshStandardMaterial map={wall} roughness={0.96} />
      </mesh>
      {/* side walls close the room */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 5.4, 2.1, 1.6]} rotation={[0, -s * Math.PI / 2.35, 0]} receiveShadow>
          <planeGeometry args={[6.4, 4.6]} />
          <meshStandardMaterial map={wall} color="#e9e0cd" roughness={0.96} />
        </mesh>
      ))}
      {/* skirting */}
      <mesh position={[0, 0.07, -1.15]} receiveShadow>
        <boxGeometry args={[11.5, 0.14, 0.04]} />
        <meshStandardMaterial color="#ddd2bc" roughness={0.8} />
      </mesh>
      {/* wood floor receding to the wall */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.9]} receiveShadow>
        <planeGeometry args={[11.5, 6.4]} />
        <meshStandardMaterial map={floor} roughness={0.58} metalness={0.02} />
      </mesh>
      {/* ceiling track */}
      <mesh position={[0, 3.78, 0.55]} castShadow>
        <boxGeometry args={[6.6, 0.055, 0.09]} />
        <meshStandardMaterial color="#121110" roughness={0.4} metalness={0.3} />
      </mesh>
      {projects.map((p, i) => {
        const x = (i - 1) * 2.28
        return (
          <group key={p.title}>
            <TrackLight x={x} targetX={x} />
            <Artwork project={p} x={x} onOpen={onOpen} />
          </group>
        )
      })}
      <Bench />
      <ContactShadows position={[0, 0.012, 1.55]} scale={4.6} blur={2.6} opacity={0.5} far={1.1} resolution={512} color="#2e2416" />
    </>
  )
}

function CameraRig({ reducedMotion }) {
  const { camera, pointer } = useThree()
  useFrame((_, delta) => {
    if (reducedMotion) { camera.lookAt(0, 1.72, -1); return }
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.42, 2.4, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 1.78 + pointer.y * 0.16, 2.4, delta)
    camera.lookAt(0, 1.72, -1)
  })
  return null
}

class GalleryErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export default function MuseumGallery({ projects, onOpen, fallback }) {
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [narrow] = useState(() => typeof window !== 'undefined' && window.innerWidth < 860)

  return (
    <GalleryErrorBoundary fallback={fallback}>
    <div className="museumCanvas" role="img"
      aria-label="Ruang galeri museum dengan tiga karya berbingkai: Calm Trading, King Ardli Room, dan StressSight">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ fov: narrow ? 52 : 37, near: 0.1, far: 40, position: [0, 1.78, narrow ? 8.4 : 7.4] }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.38
        }}
        fallback={fallback}>
        <color attach="background" args={['#efe8d8']} />
        <fog attach="fog" args={['#efe8d8', 11, 20]} />
        <Suspense fallback={null}>
          <Room projects={projects} onOpen={onOpen} />
        </Suspense>
        <CameraRig reducedMotion={reducedMotion} />
      </Canvas>
    </div>
    </GalleryErrorBoundary>
  )
}
