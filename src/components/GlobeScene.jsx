import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'

// Текстуры лежат в public/textures (взяты из three-globe@2.31.0), чтобы не зависеть от CDN
const WATER_URL = '/textures/earth-water.png'
const COLOR_URL = '/textures/earth-blue-marble.jpg'

function loadImage(src) {
  return new Promise((res, rej) => {
    const im = new Image()
    im.crossOrigin = 'anonymous'
    im.onload = () => res(im)
    im.onerror = rej
    im.src = src
  })
}

// Правильная география (по реальным картам) + мультяшные плоские цвета
function buildCartoonEarth(waterImg, colorImg) {
  const w = 1024, h = 512

  const wc = document.createElement('canvas')
  wc.width = w; wc.height = h
  const wg = wc.getContext('2d')
  wg.drawImage(waterImg, 0, 0, w, h)
  const wd = wg.getImageData(0, 0, w, h).data

  const cc = document.createElement('canvas')
  cc.width = w; cc.height = h
  const cg = cc.getContext('2d')
  cg.drawImage(colorImg, 0, 0, w, h)
  const cd = cg.getImageData(0, 0, w, h).data

  // определяем полярность маски воды по точке посреди Тихого океана
  const sIdx = (Math.floor(h * 0.55) * w + Math.floor(w * 0.08)) * 4
  const oceanIsBright = wd[sIdx] > 127

  const out = document.createElement('canvas')
  out.width = w; out.height = h
  const og = out.getContext('2d')
  const od = og.createImageData(w, h)
  const dd = od.data

  for (let y = 0; y < h; y++) {
    const v = y / h
    const latN = 1 - v
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const isWater = oceanIsBright ? wd[i] > 127 : wd[i] <= 127
      const r = cd[i], g = cd[i + 1], b = cd[i + 2]
      const n = ((x * 7919 + y * 104729) % 97) / 97
      let R, G, B

      if (isWater) {
        R = 55 + n * 22
        G = 168 + n * 26
        B = 230 + n * 20
      } else if (r > 195 && g > 195 && b > 195) {
        R = 238; G = 250; B = 252                          // лёд/снег
      } else if (r > g + 12) {
        R = 244 - n * 14; G = 208 - n * 14; B = 122        // пустыни
      } else if (g >= r) {
        R = 92 + n * 30; G = 192 + n * 18; B = 84          // зелень
      } else {
        R = 58; G = 168; B = 88                            // тёмные леса
      }

      if (latN > 0.962 || latN < 0.028) { R = 240; G = 250; B = 252 }

      dd[i] = R; dd[i + 1] = G; dd[i + 2] = B; dd[i + 3] = 255
    }
  }
  og.putImageData(od, 0, 0)

  const t = new THREE.CanvasTexture(out)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

// Резервная мультяшная текстура (если CDN недоступен)
function makeFallbackTexture() {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const g = c.getContext('2d')
  const ocean = g.createLinearGradient(0, 0, 0, 256)
  ocean.addColorStop(0, '#55cdf3')
  ocean.addColorStop(1, '#2ba7e0')
  g.fillStyle = ocean
  g.fillRect(0, 0, 512, 256)
  const blobs = [
    [60, 75, 42], [135, 55, 30], [185, 125, 36], [90, 155, 32],
    [265, 85, 46], [325, 145, 28], [385, 65, 38], [435, 125, 32],
    [35, 185, 24], [235, 195, 28], [355, 205, 32], [480, 185, 26],
    [200, 35, 24], [410, 220, 22],
  ]
  g.fillStyle = '#7ed957'
  blobs.forEach(([x, y, r]) => {
    g.beginPath()
    for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.4) {
      const rr = r * (0.75 + Math.random() * 0.5)
      a === 0
        ? g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8)
        : g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8)
    }
    g.closePath(); g.fill()
  })
  g.fillStyle = '#eafcff'
  g.fillRect(0, 0, 512, 12)
  g.fillRect(0, 244, 512, 12)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// Кэш уровня модуля: текстура и угол вращения живут между монтированиями Canvas,
// поэтому при возврате на главную планета не «прыгает» в нулевое положение
let cachedTexture = null
let cachedLoad = null
let savedRotation = 0

function useCartoonEarth() {
  const [tex, setTex] = useState(cachedTexture)
  useEffect(() => {
    if (tex) return undefined
    let alive = true
    if (!cachedLoad) {
      cachedLoad = Promise.all([loadImage(WATER_URL), loadImage(COLOR_URL)])
        .then(([water, color]) => buildCartoonEarth(water, color))
        .catch(() => makeFallbackTexture())
    }
    cachedLoad.then(t => {
      cachedTexture = t
      if (alive) setTex(t)
    })
    return () => { alive = false }
  }, [tex])
  return tex
}

// Корректная привязка широты/долготы к three.js сфере (equirectangular UV)
function latLon(lat, lon, r = 1) {
  const phi = (lon + 180) * Math.PI / 180
  const theta = (90 - lat) * Math.PI / 180
  return new THREE.Vector3(
    -r * Math.cos(phi) * Math.sin(theta),
    r * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta)
  )
}

function Palm({ lat, lon, scale = 0.12 }) {
  const pos = useMemo(() => latLon(lat, lon, 0.995), [lat, lon])
  const quat = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize()),
    [pos]
  )
  return (
    <group position={pos} quaternion={quat} scale={scale}>
      <mesh position={[0, 0.42, 0]} rotation={[0, 0, -0.08]}>
        <cylinderGeometry args={[0.05, 0.1, 0.85, 7]} />
        <meshToonMaterial color="#a4653b" />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map(i => (
        <group key={i} rotation={[0, (i / 6) * Math.PI * 2, 0]}>
          <mesh position={[0.3, 0.86, 0]} rotation={[0, 0, -0.5]} scale={[0.55, 0.1, 0.16]}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshToonMaterial color="#3fbf60" />
          </mesh>
        </group>
      ))}
      <mesh position={[0.1, 0.76, 0.06]}>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshToonMaterial color="#6d4423" />
      </mesh>
      <mesh position={[-0.09, 0.74, -0.05]}>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshToonMaterial color="#6d4423" />
      </mesh>
    </group>
  )
}

function Cloud({ lat, lon, r = 1.14, s = 0.42 }) {
  const pos = useMemo(() => latLon(lat, lon, r), [lat, lon, r])
  return (
    <group position={pos} scale={s}>
      <mesh scale={[0.5, 0.16, 0.28]}><sphereGeometry args={[1, 12, 10]} /><meshToonMaterial color="#ffffff" /></mesh>
      <mesh position={[0.22, 0.06, 0.02]} scale={[0.3, 0.13, 0.2]}><sphereGeometry args={[1, 12, 10]} /><meshToonMaterial color="#ffffff" /></mesh>
      <mesh position={[-0.2, 0.04, -0.03]} scale={[0.26, 0.12, 0.18]}><sphereGeometry args={[1, 12, 10]} /><meshToonMaterial color="#ffffff" /></mesh>
    </group>
  )
}

function Planet() {
  const group = useRef()
  const clouds = useRef()
  const tex = useCartoonEarth()
  const { gl } = useThree()
  const intro = useRef(null) // время начала анимации появления

  const drag = useRef({ down: false, lastX: 0, vel: 0 })

  useEffect(() => {
    const el = gl.domElement
    el.style.touchAction = 'pan-y'
    el.style.cursor = 'grab'
    const down = e => {
      drag.current.down = true
      drag.current.lastX = e.clientX
      drag.current.vel = 0
      el.style.cursor = 'grabbing'
    }
    const move = e => {
      if (!drag.current.down) return
      drag.current.vel = (e.clientX - drag.current.lastX) * 0.006
      drag.current.lastX = e.clientX
    }
    const up = () => {
      drag.current.down = false
      el.style.cursor = 'grab'
    }
    el.addEventListener('pointerdown', down)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
    }
  }, [gl])

  useFrame((state, dt) => {
    if (!group.current || !tex) return // планета скрыта, пока текстура не готова
    const t = state.clock.elapsedTime
    const d = drag.current
    // авто-вращение останавливается, пока тянут курсором; после отпускания — инерция
    group.current.rotation.y += (d.down ? 0 : 0.12) * dt + d.vel
    if (!d.down) d.vel *= 0.93
    group.current.position.y = Math.sin(t * 0.55) * 0.04
    clouds.current.rotation.y += dt * 0.05
    savedRotation = group.current.rotation.y

    // плавное появление: рост с 80% до полного размера за ~0.8 c
    if (intro.current === null) intro.current = t
    const k = Math.min(1, (t - intro.current) / 0.8)
    const ease = 1 - Math.pow(1 - k, 3)
    group.current.scale.setScalar(0.92 * (0.8 + 0.2 * ease))
  })

  return (
    <group ref={group} rotation-y={savedRotation} scale={0.736}>
      {tex && (
        <>
          <mesh>
            <sphereGeometry args={[1, 64, 64]} />
            <meshToonMaterial map={tex} />
          </mesh>
          <mesh scale={1.035}>
            <sphereGeometry args={[1, 48, 48]} />
            <meshBasicMaterial color="#9adcf5" transparent opacity={0.16} side={THREE.BackSide} />
          </mesh>
          <group ref={clouds}>
            <Cloud lat={32} lon={-30} />
            <Cloud lat={-18} lon={40} />
            <Cloud lat={10} lon={130} />
            <Cloud lat={-40} lon={-100} />
          </group>
          {/* пальмы на суше: Борнео, Карибы, Филиппины */}
          <Palm lat={-1.5} lon={113.5} scale={0.12} />
          <Palm lat={18.5} lon={-69.5} scale={0.1} />
          <Palm lat={7.5} lon={125} scale={0.085} />
        </>
      )}
    </group>
  )
}

function FitCamera() {
  const { camera, size } = useThree()
  useEffect(() => {
    const aspect = size.width / size.height
    const tanHalf = Math.tan((38 / 2) * Math.PI / 180)
    const zForWidth = 0.95 / (tanHalf * aspect)
    const zForHeight = 1.32 / tanHalf
    camera.position.set(0, 0.15, Math.max(zForHeight, zForWidth))
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }, [camera, size])
  return null
}

export default function GlobeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.15, 4.4], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <FitCamera />
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 4, 5]} intensity={1.1} />
      <directionalLight position={[-4, -2, -3]} intensity={0.25} />
      <Planet />
    </Canvas>
  )
}
