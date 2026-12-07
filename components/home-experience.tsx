"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import type * as THREE_NS from "three"
import { drawFront, drawLeft, drawRight, type ScreenDraw } from "./home-screens"
import * as THREE_FALLBACK from "three"
import { RoomEnvironment as RoomEnvFallback } from "three/examples/jsm/environments/RoomEnvironment.js"
import { RoundedBoxGeometry as RoundedBoxFallback } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import "@/app/home.css"

const THREE_160_BASE = "https://cdn.jsdelivr.net/npm/three@0.160.0"
const THREE_160_CORE = `${THREE_160_BASE}/build/three.module.min.js`

interface ThreeBundle {
  THREE: typeof THREE_NS
  RoomEnvironment: { new (renderer?: THREE_NS.WebGLRenderer): THREE_NS.Scene }
  RoundedBoxGeometry: {
    new (w?: number, h?: number, d?: number, segments?: number, radius?: number): THREE_NS.BufferGeometry
  }
  is160: boolean
}

let three160Promise: Promise<ThreeBundle> | null = null

async function loadJsmFrom160(addonPath: string): Promise<Record<string, unknown>> {
  const res = await fetch(`${THREE_160_BASE}/examples/jsm/${addonPath}`)
  if (!res.ok) throw new Error(`Failed to fetch ${addonPath}`)
  const src = (await res.text()).replace(/from\s+(['"])three\1/g, `from '${THREE_160_CORE}'`)
  const blobUrl = URL.createObjectURL(new Blob([src], { type: "text/javascript" }))
  try {
    return (await import(/* webpackIgnore: true */ blobUrl)) as Record<string, unknown>
  } finally {
    URL.revokeObjectURL(blobUrl)
  }
}

function ensureThree160(): Promise<ThreeBundle> {
  if (three160Promise) return three160Promise
  three160Promise = (async () => {
    try {
      const [core, envMod, boxMod] = await Promise.all([
        import(/* webpackIgnore: true */ THREE_160_CORE),
        loadJsmFrom160("environments/RoomEnvironment.js"),
        loadJsmFrom160("geometries/RoundedBoxGeometry.js"),
      ])
      return {
        THREE: core as typeof THREE_NS,
        RoomEnvironment: envMod.RoomEnvironment as ThreeBundle["RoomEnvironment"],
        RoundedBoxGeometry: boxMod.RoundedBoxGeometry as ThreeBundle["RoundedBoxGeometry"],
        is160: true,
      }
    } catch {
      return {
        THREE: THREE_FALLBACK,
        RoomEnvironment: RoomEnvFallback as unknown as ThreeBundle["RoomEnvironment"],
        RoundedBoxGeometry: RoundedBoxFallback as unknown as ThreeBundle["RoundedBoxGeometry"],
        is160: false,
      }
    }
  })()
  return three160Promise
}

interface GsapTimeline {
  addLabel: (label: string, position: number) => GsapTimeline
  fromTo: (
    target: unknown,
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>,
    position?: number,
  ) => GsapTimeline
  to: (target: unknown, vars: Record<string, unknown>, position?: number) => GsapTimeline
  set: (target: unknown, vars: Record<string, unknown>, position?: number) => GsapTimeline
  time: (value?: number) => number
  kill: () => void
}

interface GsapScrollTriggerInstance {
  kill: () => void
}

interface GsapScrollTriggerStatic {
  create: (config: Record<string, unknown>) => GsapScrollTriggerInstance
  refresh: () => void
}

interface GsapStatic {
  registerPlugin: (plugin: unknown) => void
  timeline: (vars?: Record<string, unknown>) => GsapTimeline
  set: (target: unknown, vars: Record<string, unknown>) => void
  ticker: {
    add: (fn: () => void) => void
    remove: (fn: () => void) => void
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null
    if (existing) {
      if (existing.dataset.loaded === "1") {
        resolve()
        return
      }
      existing.addEventListener("load", () => resolve(), { once: true })
      existing.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true })
      return
    }
    const s = document.createElement("script")
    s.src = src
    s.async = true
    s.addEventListener(
      "load",
      () => {
        s.dataset.loaded = "1"
        resolve()
      },
      { once: true },
    )
    s.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true })
    document.head.appendChild(s)
  })
}

async function ensureGsap(): Promise<{ gsap: GsapStatic; ScrollTrigger: GsapScrollTriggerStatic }> {
  const w = window as unknown as {
    gsap?: GsapStatic
    ScrollTrigger?: GsapScrollTriggerStatic
  }
  if (!w.gsap) {
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js")
  }
  if (!w.ScrollTrigger) {
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js")
  }
  if (!w.gsap || !w.ScrollTrigger) {
    throw new Error("GSAP failed to initialize")
  }
  w.gsap.registerPlugin(w.ScrollTrigger)
  return { gsap: w.gsap, ScrollTrigger: w.ScrollTrigger }
}

const DEG = Math.PI / 180
const TAU = Math.PI * 2
const EL0 = 14 * DEG
const D = 12
const NAMES = ["Build", "Interface", "System", "Intelligence", "Method", "Contact"]

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ramp = (v: number, a: number, b: number) => clamp01((v - a) / (b - a))
const sm = (t: number) => t * t * (3 - 2 * t)
const back = (x: number, s = 1.4) => {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const c3 = s + 1
  const y = x - 1
  return 1 + c3 * y * y * y + s * y * y
}
const f1 = (n: number) => n.toFixed(1)

export default function HomeExperience() {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mailRef = useRef<HTMLAnchorElement>(null)
  const indNumRef = useRef<HTMLElement>(null)
  const indNameRef = useRef<HTMLElement>(null)

  const [today, setToday] = useState("—")
  const [loaderDone, setLoaderDone] = useState(false)
  const [mailOpen, setMailOpen] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return

    const html = document.documentElement
    html.classList.add("sg-home-root", "locked")

    setToday(
      new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    )

    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual"
    }
    window.scrollTo(0, 0)

    const $ = <T extends HTMLElement = HTMLElement>(s: string) =>
      root.querySelector(s) as T | null
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) =>
      Array.from(root.querySelectorAll(s)) as T[]

    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const MQ = window.matchMedia("(max-width: 767px)")

    let W = window.innerWidth
    let H = window.innerHeight
    let MOBILE = MQ.matches
    let RS = 1
    let PR = Math.min(window.devicePixelRatio, 1.5)
    let perfAcc = 0
    let perfN = 0

    const st = {
      shift: 0,
      flat: 0,
      ringFade: 0,
      win: 0,
      iso: 0,
      explode: 0,
      parts: 0,
      callouts: 0,
      calloutsOut: 0,
      dim: 0,
      pulse: 0,
      signal: 0,
      packets: 0,
      aiOut: 0,
      orbit: 0,
      clay: 0,
      cut: 0,
      rail: 0,
      deploy: 0,
      retract: 0,
      outro: 0,
      slot: 0,
    }
    const intro = { sphere: 0 }

    let renderer: THREE_NS.WebGLRenderer | null = null
    let scene: THREE_NS.Scene | null = null
    let camera: THREE_NS.PerspectiveCamera
    let rig: THREE_NS.Group
    let machine: THREE_NS.Group
    let tl: GsapTimeline
    let loaderTl: GsapTimeline | null = null
    let introTl: GsapTimeline | null = null
    let scrollTriggerInst: GsapScrollTriggerInstance | null = null
    let gsapApi: GsapStatic | null = null
    let tickerFnRef: (() => void) | null = null
    let points: THREE_NS.Points
    let pkGeo: THREE_NS.BufferGeometry
    let key: THREE_NS.DirectionalLight
    let floor: THREE_NS.Mesh
    let cobaltLight: THREE_NS.PointLight
    let pulseG: THREE_NS.Group
    let halo: THREE_NS.Sprite
    let haloTex: THREE_NS.CanvasTexture | null = null
    let envRT: THREE_NS.WebGLRenderTarget | null = null
    let cutViz: THREE_NS.Group
    let railG: THREE_NS.Group
    let heroG: THREE_NS.Group

    let THREE: typeof THREE_NS = THREE_FALLBACK
    let RoomEnvironment: ThreeBundle["RoomEnvironment"] =
      RoomEnvFallback as unknown as ThreeBundle["RoomEnvironment"]
    let RoundedBoxGeometry: ThreeBundle["RoundedBoxGeometry"] =
      RoundedBoxFallback as unknown as ThreeBundle["RoundedBoxGeometry"]
    let is160 = false

    interface GlowPart {
      o: THREE_NS.Mesh
      mode: "draw" | "scale" | "grow"
      count?: number
    }

    interface MachinePart {
      g: THREE_NS.Group
      d: number
      glows: GlowPart[]
      a?: number
      wf?: number
      curve?: THREE_NS.Curve<THREE_NS.Vector3>
    }

    interface WindowItem extends MachinePart {
      w: number
      h: number
      web: [number, number, number]
      cy: number
      ey: number
      els: THREE_NS.Object3D[]
      i: number
    }

    interface PipeItem extends MachinePart {
      x: number
      z: number
    }

    interface BlockItem {
      x: number
      y: number
      z: number
      mat: string
      mesh?: THREE_NS.InstancedMesh
      idx?: number
      flat: THREE_NS.Vector3
      p: THREE_NS.Vector3
      dir: THREE_NS.Vector3
      off: THREE_NS.Vector3
      axis: THREE_NS.Vector3
      delay: number
      phase: number
      flip: number
    }

    const wins: WindowItem[] = []
    interface ScreenItem {
      mesh: THREE_NS.Mesh
      cnv: HTMLCanvasElement
      ctx: CanvasRenderingContext2D
      tex: THREE_NS.CanvasTexture
      hu: number
      hv: number
      ha: number
      draw: ScreenDraw
      win: number
    }
    const SCREENS: ScreenItem[] = []
    let screenFrame = 0
    let screenHot = false
    let linkHot = false
    const parts: MachinePart[] = []
    const pipes: PipeItem[] = []
    const MACH: MachinePart[] = []
    const PK: { p: { m: MachinePart; curve: THREE_NS.Curve<THREE_NS.Vector3>; line?: boolean }; u: number; s: number }[] =
      []
    const PATHS: { m: MachinePart; curve: THREE_NS.Curve<THREE_NS.Vector3>; line?: boolean }[] = []
    const MLIST: { m: THREE_NS.MeshStandardMaterial; c: THREE_NS.Color; me: number; ro: number }[] = []
    const BLOCKS: BlockItem[] = []
    const HERO_MESHES: THREE_NS.InstancedMesh[] = []
    let DUMMY = new THREE_FALLBACK.Object3D() as THREE_NS.Object3D
    let HERO_BASE = new THREE_FALLBACK.Quaternion().setFromEuler(
      new THREE_FALLBACK.Euler(Math.atan(1 / Math.SQRT2) * 0.62, Math.PI / 4, 0, "XYZ"),
    ) as THREE_NS.Quaternion
    let cutPlane = new THREE_FALLBACK.Plane(new THREE_FALLBACK.Vector3(1, 0, 0), 1e4) as THREE_NS.Plane

    let spin = 0
    let time = 0
    let last = 0
    let raf = 0
    let running = true
    let scrollProg = 0
    let mx = 0
    let my = 0
    const tilt = { x: 0, y: 0 }

    const M: Record<string, THREE_NS.Material> = {}
    const GC: Record<string, THREE_NS.BufferGeometry> = {}

    function adaptQuality(dt: number) {
      if (!renderer) return
      perfAcc += dt
      perfN++
      if (perfN < 45) return
      const avg = perfAcc / perfN
      perfAcc = 0
      perfN = 0
      let next = PR
      if (avg > 0.024 && PR > 0.75) next = Math.max(0.75, PR - 0.25)
      else if (avg < 0.0135 && PR < Math.min(window.devicePixelRatio, 1.5)) {
        next = Math.min(Math.min(window.devicePixelRatio, 1.5), PR + 0.25)
      }
      if (next !== PR) {
        PR = next
        renderer.setPixelRatio(PR)
        renderer.setSize(W, H, false)
        if (points) {
          ;(points.material as THREE_NS.ShaderMaterial).uniforms.uSize.value = 14 * PR
        }
      }
    }

    function pbr(name: string, o: THREE_NS.MeshStandardMaterialParameters, clay = true) {
      const m = new THREE.MeshStandardMaterial(o)
      m.clippingPlanes = [cutPlane]
      m.clipShadows = true
      M[name] = m
      if (clay) MLIST.push({ m, c: m.color.clone(), me: m.metalness, ro: m.roughness })
      return m
    }

    function makeMaterials() {
      pbr("porcelain", { color: "#FFFFFF", roughness: 0.24 })
      pbr("panel", { color: "#EEECE6", roughness: 0.5 })
      pbr("panel2", { color: "#E2E0D9", roughness: 0.55 })
      pbr("ink", { color: "#18181A", roughness: 0.3 })
      pbr("inkSoft", { color: "#9A978F", roughness: 0.6 })
      pbr("dot", { color: "#D2CFC7", roughness: 0.35 })
      pbr("metal", { color: "#C9CCD1", metalness: 1, roughness: 0.26 })
      pbr("chrome", { color: "#EDEEF0", metalness: 1, roughness: 0.07 })
      pbr("graphite", { color: "#2B2C30", metalness: 0.45, roughness: 0.38 })
      pbr("ceramic", { color: "#F5F4F0", roughness: 0.2 })
      pbr("band", { color: "#3A3B40", metalness: 0.6, roughness: 0.32 })
      pbr("brass", { color: "#D2C29E", metalness: 1, roughness: 0.22 })
      pbr("crimson", { color: "#E01E1E", metalness: 0.12, roughness: 0.24 })
      pbr("gunmetal", { color: "#35363B", metalness: 0.9, roughness: 0.28 })
      M.glass = new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        metalness: 0.1,
        roughness: 0,
        transparent: true,
        opacity: 0.2,
        envMapIntensity: 2.6,
        depthWrite: false,
      })
      const glowMat = new THREE.MeshBasicMaterial({
        color: "#E01E1E",
        toneMapped: false,
        transparent: true,
      })
      glowMat.clippingPlanes = [cutPlane]
      M.glow = glowMat
    }

    function rr(w: number, h: number, r: number) {
      const s = new THREE.Shape()
      const x = -w / 2
      const y = -h / 2
      s.moveTo(x + r, y)
      s.lineTo(x + w - r, y)
      s.quadraticCurveTo(x + w, y, x + w, y + r)
      s.lineTo(x + w, y + h - r)
      s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
      s.lineTo(x + r, y + h)
      s.quadraticCurveTo(x, y + h, x, y + h - r)
      s.lineTo(x, y + r)
      s.quadraticCurveTo(x, y, x + r, y)
      return s
    }

    function slab(w: number, h: number, d: number, r: number, bev = 0.012) {
      const k = [w, h, d, r, bev].map((v) => v.toFixed(3)).join("|")
      if (GC[k]) return GC[k]
      const g = new THREE.ExtrudeGeometry(
        rr(w, h, Math.min(r, w / 2 - 0.001, h / 2 - 0.001)),
        {
          depth: d,
          bevelEnabled: true,
          bevelThickness: bev,
          bevelSize: bev,
          bevelSegments: 3,
          curveSegments: 8,
        },
      )
      g.translate(0, 0, -d / 2)
      GC[k] = g
      return g
    }

    const mesh = (g: THREE_NS.BufferGeometry, m: THREE_NS.Material, cast = false) => {
      const o = new THREE.Mesh(g, m)
      o.castShadow = cast
      return o
    }

    function loopTube(points3: THREE_NS.Vector3[], radius = 0.014, seg = 220) {
      const c = new THREE.CatmullRomCurve3(points3, true, "catmullrom", 0.05)
      return { geo: new THREE.TubeGeometry(c, seg, radius, 6, true), curve: c }
    }

    const circlePts = (r: number, y: number, n = 64) =>
      Array.from(
        { length: n },
        (_, i) => new THREE.Vector3(r * Math.cos((i / n) * TAU), y, r * Math.sin((i / n) * TAU)),
      )

    function computeRigScale() {
      RS = MOBILE
        ? Math.max(0.42, Math.min(0.7, (W / H) * 0.95))
        : Math.max(0.5, Math.min(1, W / H / 1.55))
    }

    function setupScene() {
      DUMMY = new THREE.Object3D()
      HERO_BASE = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(Math.atan(1 / Math.SQRT2) * 0.62, Math.PI / 4, 0, "XYZ"),
      )
      cutPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 1e4)
      _a = new THREE.Vector3()
      _b = new THREE.Vector3()
      _r = new THREE.Vector3()
      I = new THREE.Quaternion()
      spinQ = new THREE.Quaternion()
      YAX = new THREE.Vector3(0, 1, 0)
      CLAY = new THREE.Color("#D9D5CC")
      deployDir = new THREE.Vector3()

      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
      renderer.setPixelRatio(PR)
      renderer.setSize(W, H, false)
      renderer.setClearColor(0x000000, 0)
      renderer.localClippingEnabled = true
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = is160 ? 1.05 : 1.0
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = is160 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap

      scene = new THREE.Scene()
      scene.fog = new THREE.Fog(0xfafaf7, D + 1, D + 16)
      const pm = new THREE.PMREMGenerator(renderer)
      envRT = pm.fromScene(new RoomEnvironment(renderer), is160 ? 0.04 : 0.065)
      scene.environment = envRT.texture
      if (!is160 && "environmentIntensity" in scene) {
        ;(scene as unknown as { environmentIntensity: number }).environmentIntensity = 0.74
      }
      pm.dispose()

      camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 100)

      key = new THREE.DirectionalLight(0xffffff, is160 ? 2.2 : 1.75)
      key.position.set(2.5, 12, 3.5)
      key.castShadow = true
      key.shadow.mapSize.set(is160 ? 1024 : 2048, is160 ? 1024 : 2048)
      Object.assign(key.shadow.camera, {
        left: -8,
        right: 8,
        top: 8,
        bottom: -8,
        near: 1,
        far: 30,
      })
      key.shadow.bias = -0.0004
      key.shadow.normalBias = 0.025
      key.shadow.radius = is160 ? 4 : 5
      scene.add(key, new THREE.HemisphereLight(0xffffff, is160 ? 0xe9e6de : 0xf0ede6, is160 ? 0.5 : 0.72))

      floor = new THREE.Mesh(
        new THREE.PlaneGeometry(80, 80),
        new THREE.ShadowMaterial({ opacity: 0.09 }),
      )
      floor.rotation.x = -Math.PI / 2
      floor.receiveShadow = true
      scene.add(floor)

      rig = new THREE.Group()
      scene.add(rig)
      computeRigScale()
    }

    function buildHero() {
      heroG = new THREE.Group()
      rig.add(heroG)
      const S = 0.94
      const step = S + 0.08
      const geo = new RoundedBoxGeometry(S, S, S, 5, 0.15)
      const list: BlockItem[] = []
      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            if (!x && !y && !z) continue
            const k = Math.abs(x) + Math.abs(y) + Math.abs(z)
            const mat = k === 1 ? (z === 1 ? "crimson" : "graphite") : "porcelain"
            list.push({
              x,
              y,
              z,
              mat,
              flat: new THREE.Vector3(),
              p: new THREE.Vector3(),
              dir: new THREE.Vector3(),
              off: new THREE.Vector3(),
              axis: new THREE.Vector3(),
              delay: 0,
              phase: 0,
              flip: 0,
            })
          }
        }
      }
      const groups: Record<string, BlockItem[]> = {}
      list.forEach((b) => {
        if (!groups[b.mat]) groups[b.mat] = []
        groups[b.mat].push(b)
      })
      Object.entries(groups).forEach(([mat, arr]) => {
        const im = new THREE.InstancedMesh(geo, M[mat], arr.length)
        im.castShadow = true
        im.frustumCulled = false
        im.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
        heroG.add(im)
        HERO_MESHES.push(im)
        arr.forEach((b, idx) => {
          b.mesh = im
          b.idx = idx
        })
      })
      const order = list.slice().sort((a, b) => a.x - b.x || a.y - b.y || a.z - b.z)
      order.forEach((b, j) => {
        const col = j % 13
        const row = Math.floor(j / 13)
        b.flat = new THREE.Vector3((col - 6) * 0.62, (row - 0.5) * 0.62 - 0.2, 0)
      })
      let seed = 7
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      list.forEach((b) => {
        b.p = new THREE.Vector3(b.x * step, b.y * step, b.z * step)
        b.dir = b.p.clone().normalize()
        b.off = new THREE.Vector3(rnd() - 0.5, rnd() * 0.6, rnd() - 0.5).multiplyScalar(4)
        b.axis = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize()
        b.delay = (b.y + 1) * 0.12 + rnd() * 0.12
        b.phase = (b.x * 1.1 + b.y * 1.6 + b.z * 0.7) * 0.9
        b.flip = (rnd() > 0.5 ? 1 : -1) * Math.PI * 2
        BLOCKS.push(b)
      })
    }

    function windowModel(w: number, h: number, front: boolean) {
      const g = new THREE.Group()
      const els: THREE.Object3D[] = []
      const add = (o: THREE.Object3D, x: number, y: number, z: number, kind = "pop") => {
        o.position.set(x, y, z)
        o.userData = { x, y, z, kind, h: 0 }
        g.add(o)
        els.push(o)
        return o
      }
      const L = -w / 2
      const T = h / 2
      const B = -h / 2
      const m = 0.16
      const iw = w - 2 * m
      add(mesh(slab(w, h, 0.08, 0.14), M.porcelain, true), 0, 0, 0, "frame")
      add(mesh(slab(w - 0.1, 0.2, 0.014, 0.07), M.panel), 0, T - 0.15, 0.066)
      for (let i = 0; i < 3; i++) {
        const d = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 24), M.dot)
        d.rotation.x = Math.PI / 2
        add(d, L + 0.17 + i * 0.12, T - 0.15, 0.08)
      }
      add(mesh(slab(w * 0.42, 0.095, 0.01, 0.047), M.porcelain), 0.15, T - 0.15, 0.08)
      add(mesh(slab(iw, 0.15, 0.012, 0.05), M.panel2), 0, T - 0.42, 0.066)
      // live screen: charts drawn to a canvas every frame (see home-screens.ts)
      const st = T - 0.54
      const sh = st - (B + m)
      const cw = front ? 960 : 640
      const cnv = document.createElement("canvas")
      cnv.width = cw
      cnv.height = Math.round((cw * sh) / iw)
      const tex = new THREE.CanvasTexture(cnv)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 4
      const smat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false })
      smat.clippingPlanes = [cutPlane]
      const screen = mesh(new THREE.PlaneGeometry(iw, sh), smat)
      add(screen, 0, st - sh / 2, 0.072)
      if (front) {
        add(mesh(new THREE.SphereGeometry(0.05, 24, 16), M.chrome), w / 2 - 0.25, T - 0.42, 0.09)
      }
      return { g, els, screen: { mesh: screen, cnv, ctx: cnv.getContext("2d")!, tex, hu: 0.5, hv: 0.5, ha: 0 } }
    }

    function buildWindows() {
      machine = new THREE.Group()
      rig.add(machine)
      const defs: { w: number; h: number; web: [number, number, number]; cy: number; ey: number; d: number }[] = [
        { w: 3.8, h: 2.4, web: [0, -0.05, 0.7], cy: 0.3, ey: 2.0, d: 0.3 },
        { w: 3.0, h: 1.9, web: [-2.3, 0.45, -1.4], cy: 0, ey: 0, d: 0 },
        { w: 3.0, h: 1.9, web: [2.2, -0.4, -1.0], cy: -0.3, ey: -2.0, d: 0.3 },
      ]
      defs.forEach((d, i) => {
        const { g, els, screen } = windowModel(d.w, d.h, i === 0)
        SCREENS.push({ ...screen, draw: [drawFront, drawLeft, drawRight][i], win: i })
        machine.add(g)
        const pts = rr(d.w + 0.02, d.h + 0.02, 0.15)
          .getPoints(10)
          .map((p) => new THREE.Vector3(p.x, p.y, 0))
        pts.pop()
        const t = loopTube(pts, 0.018, 260)
        const glow = mesh(t.geo, M.glow)
        g.add(glow)
        const wn: WindowItem = { ...d, g, els, glows: [{ o: glow, mode: "draw" }], i }
        wins.push(wn)
        MACH.push(wn)
        PATHS.push({ m: wn, curve: t.curve })
      })
    }

    function gearGeo() {
      const s = new THREE.Shape()
      const n = 14
      const ri = 0.48
      const ro = 0.62
      const p = TAU / n
      for (let k = 0; k < n; k++) {
        const a = k * p
        ;[
          [ri, a],
          [ro, a + 0.17 * p],
          [ro, a + 0.43 * p],
          [ri, a + 0.6 * p],
        ].forEach(([r, an], j) => {
          const x = r * Math.cos(an)
          const y = r * Math.sin(an)
          if (k === 0 && j === 0) s.moveTo(x, y)
          else s.lineTo(x, y)
        })
      }
      const hole = new THREE.Path()
      hole.absarc(0, 0, 0.09, 0, TAU, true)
      s.holes.push(hole)
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU
        const h = new THREE.Path()
        h.absarc(0.29 * Math.cos(a), 0.29 * Math.sin(a), 0.07, 0, TAU, true)
        s.holes.push(h)
      }
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
        curveSegments: 10,
      })
      g.translate(0, 0, -0.06)
      g.rotateX(-Math.PI / 2)
      return g
    }

    function buildMachine() {
      const gear = new THREE.Group()
      machine.add(gear)
      gear.add(mesh(gearGeo(), M.metal, true))
      gear.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.2, 32), M.chrome, true))
      const gt = loopTube(circlePts(0.7, 0), 0.016, 160)
      const gg = mesh(gt.geo, M.glow)
      gear.add(gg)

      const db = new THREE.Group()
      machine.add(db)
      const dbGlows: GlowPart[] = []
      for (let c = 0; c < 3; c++) {
        const y = -0.28 + c * 0.28
        const cyl = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 64), M.ceramic, true)
        cyl.position.y = y
        db.add(cyl)
        const band = mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.035, 64), M.band, true)
        band.position.y = y + 0.14
        db.add(band)
        const t = loopTube(circlePts(0.445, y + 0.14), 0.014, 120)
        const o = mesh(t.geo, M.glow)
        db.add(o)
        dbGlows.push({ o, mode: "draw" })
      }
      const cap = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 48), M.metal)
      cap.position.y = 0.41
      db.add(cap)

      const sv = new THREE.Group()
      machine.add(sv)
      sv.add(mesh(new RoundedBoxGeometry(0.95, 0.62, 0.62, 4, 0.06), M.graphite, true))
      for (let i = 0; i < 5; i++) {
        const v = mesh(new RoundedBoxGeometry(0.5, 0.028, 0.02, 1, 0.01), M.band)
        v.position.set(-0.13, 0.17 - i * 0.07, 0.31)
        sv.add(v)
      }
      const ledBase = mesh(new RoundedBoxGeometry(0.18, 0.035, 0.018, 1, 0.01), M.inkSoft)
      ledBase.position.set(0.3, 0.17, 0.312)
      sv.add(ledBase)
      const led = mesh(new RoundedBoxGeometry(0.18, 0.035, 0.02, 1, 0.012), M.glow)
      led.position.set(0.3, 0.17, 0.315)
      sv.add(led)
      const sp = [
        [-0.49, 0.33, -0.33],
        [0.49, 0.33, -0.33],
        [0.49, 0.33, 0.33],
        [-0.49, 0.33, 0.33],
      ].map((a) => new THREE.Vector3(a[0], a[1], a[2]))
      const stt = loopTube(sp, 0.014, 120)
      const sg = mesh(stt.geo, M.glow)
      sv.add(sg)

      const machineDefs: { g: THREE.Group; d: number; glows: GlowPart[]; curve: THREE.Curve<THREE.Vector3> }[] = [
        { g: gear, d: 0.15, glows: [{ o: gg, mode: "draw" }], curve: gt.curve },
        { g: db, d: 0.15, glows: dbGlows, curve: new THREE.CatmullRomCurve3(circlePts(0.445, 0.42), true) },
        {
          g: sv,
          d: 0.22,
          glows: [
            { o: sg, mode: "draw" },
            { o: led, mode: "scale" },
          ],
          curve: stt.curve,
        },
      ]
      machineDefs.forEach((p) => {
        parts.push(p)
        MACH.push(p)
        PATHS.push({ m: p, curve: p.curve })
      })

      ;[
        { x: 0, z: 0, d: 0.06 },
        { x: -0.8, z: 0.1, d: 0.08 },
        { x: 0.8, z: -0.1, d: 0.1 },
      ].forEach((d) => {
        const g = new THREE.Group()
        machine.add(g)
        const pipe = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 24, 1, true), M.chrome, true)
        pipe.position.y = 0.5
        g.add(pipe)
        const cg = new THREE.CylinderGeometry(0.046, 0.046, 1, 24, 1, true)
        cg.translate(0, 0.5, 0)
        const core = mesh(cg, M.glow)
        g.add(core)
        const pp: PipeItem = { ...d, g, glows: [{ o: core, mode: "grow" }] }
        pipes.push(pp)
        MACH.push(pp)
        PATHS.push({
          m: pp,
          curve: new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0)),
          line: true,
        })
      })

      cutViz = new THREE.Group()
      cutViz.add(
        mesh(
          new THREE.PlaneGeometry(3.4, 5.2),
          new THREE.MeshStandardMaterial({
            color: "#ffffff",
            transparent: true,
            opacity: 0.28,
            roughness: 0.1,
            side: THREE.DoubleSide,
            depthWrite: false,
          }),
        ),
      )
      cutViz.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.4, 5.2)),
          new THREE.LineBasicMaterial({ color: 0xe01e1e, transparent: true, opacity: 0.7 }),
        ),
      )
      cutViz.rotation.y = Math.PI / 2
      machine.add(cutViz)

      railG = new THREE.Group()
      rig.add(railG)
      const rodGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 16)
      rodGeo.rotateZ(Math.PI / 2)
      rodGeo.translate(0.5, 0, 0)
      ;[-0.5, 0.5].forEach((z) => {
        const r = mesh(rodGeo, M.chrome, true)
        r.position.z = z
        r.scale.x = 18
        railG.add(r)
      })
      for (let x = 0; x < 18; x += 0.9) {
        const s = mesh(new RoundedBoxGeometry(0.12, 0.05, 1.25, 1, 0.02), M.graphite, true)
        s.position.set(x, -0.05, 0)
        railG.add(s)
      }

      MACH.forEach((m) => {
        m.a = 0
        m.wf = 0
        m.glows.forEach((gl) => {
          gl.o.visible = false
          gl.count = gl.o.geometry.index ? gl.o.geometry.index.count : 0
        })
      })
    }

    function glowTexture() {
      const c = document.createElement("canvas")
      c.width = c.height = 128
      const x = c.getContext("2d")!
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
      g.addColorStop(0, "rgba(224,30,30,1)")
      g.addColorStop(0.25, "rgba(224,30,30,.55)")
      g.addColorStop(1, "rgba(224,30,30,0)")
      x.fillStyle = g
      x.fillRect(0, 0, 128, 128)
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      return t
    }

    function buildThreads() {
      pulseG = new THREE.Group()
      machine.add(pulseG)
      pulseG.add(
        mesh(
          new THREE.SphereGeometry(0.13, 32, 24),
          new THREE.MeshBasicMaterial({ color: "#E01E1E", toneMapped: false }),
        ),
      )
      haloTex = glowTexture()
      halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTex,
          transparent: true,
          depthWrite: false,
          toneMapped: false,
        }),
      )
      halo.scale.setScalar(1.6)
      pulseG.add(halo)
      cobaltLight = new THREE.PointLight(0xe01e1e, 0, 9, 1.6)
      pulseG.add(cobaltLight)
      pulseG.visible = false

      const N = MOBILE ? 44 : 80
      for (let i = 0; i < N; i++) {
        PK.push({ p: PATHS[i % PATHS.length], u: Math.random(), s: 0.05 + Math.random() * 0.11 })
      }
      pkGeo = new THREE.BufferGeometry()
      pkGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3))
      pkGeo.setAttribute("aA", new THREE.BufferAttribute(new Float32Array(N), 1))
      points = new THREE.Points(
        pkGeo,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { uSize: { value: 14 * renderer!.getPixelRatio() } },
          vertexShader: `attribute float aA; uniform float uSize; varying float vA;
            void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uSize * (12.0 / -mv.z); }`,
          fragmentShader: `varying float vA;
            void main(){ float d = length(gl_PointCoord - 0.5);
              float core = smoothstep(0.16, 0.08, d), glow = smoothstep(0.5, 0.0, d) * 0.45;
              float a = max(core, glow) * vA; if (a < 0.01) discard;
              vec3 c = mix(vec3(0.878, 0.118, 0.118), vec3(1.0, 0.78, 0.80), core * 0.6);
              gl_FragColor = vec4(c, a); }`,
        }),
      )
      points.frustumCulled = false
      scene.add(points)
    }

    let _a = new THREE_FALLBACK.Vector3() as THREE_NS.Vector3
    let _b = new THREE_FALLBACK.Vector3() as THREE_NS.Vector3
    let _r = new THREE_FALLBACK.Vector3() as THREE_NS.Vector3
    function proj(v: THREE_NS.Vector3) {
      _b.copy(v).project(camera)
      return { x: (_b.x * 0.5 + 0.5) * W, y: (-_b.y * 0.5 + 0.5) * H }
    }

    const ch0 = $("#ch0")
    const ch1 = $("#ch1")
    const ch2 = $("#ch2")
    const ch3 = $("#ch3")
    const CALL: { el: HTMLElement | null; at: () => THREE_NS.Vector3; v?: number }[] = [
      { el: ch0, at: () => wins[0].g.localToWorld(_a.set(-1.4, 0.8, 0.05)) },
      { el: ch1, at: () => parts[0].g.localToWorld(_a.set(0.62, 0, 0)) },
      { el: ch2, at: () => parts[1].g.localToWorld(_a.set(-0.42, 0.1, 0)) },
      { el: ch3, at: () => parts[2].g.localToWorld(_a.set(0.48, 0.3, 0.3)) },
    ]

    function updateCallouts() {
      CALL.forEach((c, i) => {
        if (!c.el) return
        const t = ramp(st.callouts, i * 0.12, i * 0.12 + 0.6) * (1 - st.calloutsOut)
        if (t <= 0.001) {
          if (c.v !== 0) {
            c.el.style.opacity = "0"
            c.v = 0
          }
          return
        }
        c.v = 1
        const p = proj(c.at())
        c.el.style.opacity = t.toFixed(3)
        c.el.style.transform = `translate3d(${f1(p.x)}px,${f1(p.y)}px,0) scale(${lerp(0.85, 1, back(t)).toFixed(3)})`
      })
    }

    let I = new THREE_FALLBACK.Quaternion() as THREE_NS.Quaternion
    let spinQ = new THREE_FALLBACK.Quaternion() as THREE_NS.Quaternion
    let YAX = new THREE_FALLBACK.Vector3(0, 1, 0) as THREE_NS.Vector3
    let CLAY = new THREE_FALLBACK.Color("#D9D5CC") as THREE_NS.Color
    let deployDir = new THREE_FALLBACK.Vector3() as THREE_NS.Vector3
    let lastShift: number | null = null
    let lastClay = -1
    let lastEnv = -1

    function update(dt: number) {
      const S = st
      const range = MOBILE ? Math.PI : TAU
      const el = lerp(lerp(EL0, 6 * DEG, S.flat), 30 * DEG, S.iso)
      const az = 45 * DEG * S.iso + S.orbit * range
      camera.position.set(
        D * Math.cos(el) * Math.sin(az),
        D * Math.sin(el),
        D * Math.cos(el) * Math.cos(az),
      )
      camera.lookAt(0, 0, 0)
      const dx = MOBILE ? 0 : S.shift * W
      if (dx !== lastShift) {
        camera.setViewOffset(W, H, -dx, 0, W, H)
        camera.updateProjectionMatrix()
        lastShift = dx
      }
      camera.updateMatrixWorld()

      const rt = sm(S.retract)
      rig.scale.setScalar(RS)
      rig.rotation.set(tilt.x, tilt.y, 0)
      rig.position.set(0, MOBILE ? 1.05 : 0, 0)
      floor.position.y = rig.position.y - 3.15 * RS

      const f = S.flat
      const XM = MOBILE ? 0.5 : 1
      const sf = sm(f)
      const fade = sm(S.ringFade)
      const out = S.outro
      heroG.visible = fade < 0.999 || out > 0.001

      if (heroG.visible && out > 0.001) {
        spinQ.setFromAxisAngle(YAX, spin)
        heroG.quaternion.copy(spinQ).multiply(HERO_BASE)
        const sl = S.slot
        const slc = clamp01(sl)
        heroG.scale.setScalar(0.86 * (1 + Math.sin(Math.PI * ramp(sl, 0.55, 1)) * 0.045))
        BLOCKS.forEach((b) => {
          const a = back(ramp(out, b.delay * 0.8, b.delay * 0.8 + 0.45), 1.5)
          const ac = clamp01(a)
          _r.copy(b.p).multiplyScalar(3.2).add(b.off)
          if (b.mat === "crimson") {
            const bob = RM ? 0 : Math.sin(time * 1.4) * 0.12
            _a.copy(b.p).addScaledVector(b.dir, 1.9 * (1 - slc))
            _a.y += (0.45 + bob) * (1 - slc)
            _a.lerpVectors(_r, _a, ac)
            DUMMY.quaternion.setFromAxisAngle(YAX, (RM ? 0.4 : time * 0.7) * (1 - slc) + (1 - ac) * 2.4)
          } else {
            const wave = RM ? 0 : Math.pow(Math.max(0, Math.sin(time * 1.1 - b.phase)), 6) * 0.12 * slc
            _a.copy(b.p).addScaledVector(b.dir, wave)
            _a.lerpVectors(_r, _a, ac)
            DUMMY.quaternion.setFromAxisAngle(b.axis, (1 - ac) * 2.4)
          }
          DUMMY.position.copy(_a)
          DUMMY.scale.setScalar(Math.max(0.0001, a))
          DUMMY.updateMatrix()
          b.mesh!.setMatrixAt(b.idx!, DUMMY.matrix)
        })
        HERO_MESHES.forEach((m) => (m.instanceMatrix.needsUpdate = true))
      } else if (heroG.visible) {
        spinQ.setFromAxisAngle(YAX, spin)
        heroG.scale.setScalar(1)
        heroG.quaternion.copy(spinQ).multiply(HERO_BASE).slerp(I, sf)
        BLOCKS.forEach((b) => {
          const a = back(ramp(intro.sphere, b.delay, b.delay + 0.42), 1.5)
          const ac = clamp01(a)
          const wave = RM ? 0 : Math.pow(Math.max(0, Math.sin(time * 1.1 - b.phase)), 6) * 0.16
          _a.copy(b.p).addScaledVector(b.dir, wave)
          _r.copy(b.p).multiplyScalar(3.2).add(b.off)
          _a.lerpVectors(_r, _a, ac)
          _r.set(b.flat.x * XM, b.flat.y, b.flat.z)
          _a.lerp(_r, sf)
          DUMMY.position.copy(_a)
          DUMMY.quaternion.setFromAxisAngle(b.axis, (1 - ac) * 2.4 + sf * b.flip)
          DUMMY.scale.setScalar(Math.max(0.0001, a * lerp(1, 0.52, sf) * (1 - fade)))
          DUMMY.updateMatrix()
          b.mesh!.setMatrixAt(b.idx!, DUMMY.matrix)
        })
        HERO_MESHES.forEach((m) => (m.instanceMatrix.needsUpdate = true))
      }

      const iso = S.iso
      const ex = S.explode
      wins.forEach((w, i) => {
        const wfRaw = ramp(S.win, i * 0.18, i * 0.18 + 0.64)
        const wf = wfRaw * (1 - S.retract)
        const ys = lerp(w.cy, w.ey, ex)
        const bob = RM ? 0 : Math.sin(time * 0.9 + i * 1.7) * 0.05 * (1 - iso)
        w.g.position.set(
          lerp(w.web[0] * XM, 0, iso),
          lerp(w.web[1] - (1 - sm(wfRaw)) * 0.8 + bob, ys, iso),
          lerp(w.web[2], 0, iso),
        )
        w.g.rotation.set(
          (-Math.PI / 2) * iso + (1 - iso) * Math.sin(time * 0.6 + i) * 0.03 * (RM ? 0 : 1),
          (1 - iso) * (i - 1) * -0.12,
          0,
        )
        w.wf = wf
        const n = w.els.length
        w.els.forEach((e, k) => {
          const u = e.userData
          const lt = ramp(wf, (k / n) * 0.55, (k / n) * 0.55 + 0.45)
          const b = back(lt)
          e.visible = lt > 0.001
          if (u.kind === "frame") e.scale.setScalar(Math.max(0.0001, b))
          else if (u.kind === "bar") {
            const s = Math.max(0.0001, sm(lt))
            e.scale.set(1, s, 1)
            e.position.y = u.y - (u.h / 2) * (1 - s)
            e.position.z = u.z
          } else {
            e.scale.setScalar(Math.max(0.0001, b))
            e.position.z = lerp(-0.02, u.z, clamp01(b))
          }
        })
      })
      const yL = wins.map((w) => w.g.position.y)

      const pS = Math.max(0.0001, S.parts)
      const pD = clamp01(S.parts) * (1 - S.retract)
      parts[0].g.position.set(0, (yL[0] + yL[1]) / 2, 0)
      parts[1].g.position.set(-0.8, (yL[1] + yL[2]) / 2, 0.1)
      parts[2].g.position.set(0.8, (yL[1] + yL[2]) / 2, -0.1)
      parts.forEach((p) => {
        p.g.scale.setScalar(pS)
        p.g.visible = S.parts > 0.002
        p.wf = pD
      })
      if (!RM) parts[0].g.rotation.y += dt * 0.45
      ;(
        [
          [0, 1],
          [2, 1],
          [2, 1],
        ] as [number, number][]
      ).forEach(([a, b], i) => {
        const p = pipes[i]
        p.g.position.set(p.x, yL[a], p.z)
        p.g.scale.set(pS, Math.max(0.0001, (yL[b] - yL[a]) * clamp01(S.parts)), pS)
        p.g.visible = S.parts > 0.002
        p.wf = pD
      })

      const azD = 45 * DEG + 0.75 * range
      deployDir.set(Math.cos(azD), 0, -Math.sin(azD))
      machine.position.copy(deployDir).multiplyScalar(Math.pow(S.deploy, 2) * 12)
      machine.position.y += Math.sin(S.deploy * Math.PI) * 0.15
      railG.rotation.y = azD
      railG.position.copy(deployDir).multiplyScalar(-2.5)
      railG.position.y = -2.7
      const rl = S.rail * (1 - S.retract)
      railG.visible = rl > 0.002
      railG.scale.set(Math.max(0.0001, rl), 1, Math.max(0.0001, clamp01(rl * 3)))
      machine.visible = rt < 0.999

      if (Math.abs(S.clay - lastClay) > 0.002) {
        lastClay = S.clay
        MLIST.forEach((o) => {
          o.m.color.copy(o.c).lerp(CLAY, S.clay)
          o.m.metalness = lerp(o.me, 0, S.clay)
          o.m.roughness = lerp(o.ro, 0.92, S.clay)
        })
      }
      const env = lerp(1, 0.4, S.dim * (1 - S.aiOut))
      if (Math.abs(env - lastEnv) > 0.002) {
        lastEnv = env
        MLIST.forEach((o) => (o.m.envMapIntensity = env))
      }
      key.intensity = lerp(is160 ? 2.2 : 1.75, is160 ? 1.1 : 0.9, S.dim * (1 - S.aiOut))

      const breathe = RM ? 1 : 0.85 + 0.15 * Math.sin((time * TAU) / 3)
      ;(M.glow as THREE_NS.MeshBasicMaterial).opacity = breathe * (1 - S.aiOut)
      MACH.forEach((m) => {
        m.a = ramp(S.signal, m.d, m.d + 0.4)
        const on = m.a > 0.001 && S.aiOut < 1 && (m.wf ?? 0) > 0
        m.glows.forEach((gl) => {
          gl.o.visible = on
          if (!on) return
          if (gl.mode === "draw") gl.o.geometry.setDrawRange(0, Math.floor(((gl.count || 0) * m.a!) / 3) * 3)
          else if (gl.mode === "grow") gl.o.scale.set(1, Math.max(0.0001, m.a!), 1)
          else gl.o.scale.setScalar(Math.max(0.0001, m.a!))
        })
      })
      const p = S.pulse
      pulseG.visible = p > 0 && S.aiOut < 1
      if (pulseG.visible) {
        const s = p < 0.6 ? 1.4 * (p / 0.6) : 1.4 - 0.4 * ((p - 0.6) / 0.4)
        pulseG.position.set(0, yL[1], 0)
        pulseG.children[0].scale.setScalar(Math.max(0.0001, s * (1 - S.aiOut)))
        halo.scale.setScalar(
          Math.max(0.0001, (1.2 + s * 1.2 + (RM ? 0 : Math.sin(time * 3) * 0.1)) * (1 - S.aiOut)),
        )
        halo.material.opacity = (1 - S.aiOut) * 0.9
        cobaltLight.intensity = (s * 14 + S.signal * 10) * breathe * (1 - S.aiOut)
      }

      const sg = -Math.sign(Math.sin(45 * DEG + 0.5 * range)) || 1
      const k = -6 * (1 - sm(S.cut))
      cutViz.visible = S.cut > 0.002
      cutViz.position.set(sg * k, 0, 0)
      cutViz.scale.setScalar(Math.max(0.0001, sm(S.cut)))
      scene!.updateMatrixWorld()
      if (S.cut > 0) {
        const n = _a.set(sg, 0, 0).transformDirection(machine.matrixWorld)
        _r.set(sg * k, 0, 0)
        machine.localToWorld(_r)
        cutPlane.setFromNormalAndCoplanarPoint(n, _r)
      } else {
        cutPlane.set(_a.set(1, 0, 0), 1e4)
      }

      const pkVis = S.packets > 0 && S.aiOut < 1
      points.visible = pkVis
      if (pkVis) {
        const pos = pkGeo.attributes.position.array as Float32Array
        const al = pkGeo.attributes.aA.array as Float32Array
        PK.forEach((q, i) => {
          if (!RM) q.u = (q.u + dt * q.s) % 1
          const pth = q.p
          const u = pth.line ? 1 - Math.abs(1 - 2 * q.u) : q.u
          pth.curve.getPointAt(u, _a)
          pth.m.g.localToWorld(_a)
          pos[i * 3] = _a.x
          pos[i * 3 + 1] = _a.y
          pos[i * 3 + 2] = _a.z
          al[i] =
            ramp(pth.m.a ?? 0, 0.6, 1) * S.packets * (1 - S.aiOut) * ((pth.m.wf ?? 0) > 0 ? 1 : 0)
        })
        pkGeo.attributes.position.needsUpdate = true
        pkGeo.attributes.aA.needsUpdate = true
      }

      updateCallouts()
    }

    function buildTimeline(gsap: GsapStatic) {
      tl = gsap.timeline({ paused: true, defaults: { ease: "none" } })
      ;["hero", "web", "software", "ai", "process"].forEach((l, i) => tl.addLabel(l, i))
      tl.addLabel("footer", 6)

      const T = (k: keyof typeof st, a: number, b: number, at: number, dur: number, ease = "none") =>
        tl.fromTo(st, { [k]: a }, { [k]: b, duration: dur, ease, immediateRender: false }, at)
      const DM = (
        target: string,
        a: Record<string, unknown>,
        b: Record<string, unknown>,
        at: number,
        dur: number,
        ease = "power2.out",
      ) => {
        const els = $$(target)
        if (!els.length) return
        tl.fromTo(els, a, { ...b, duration: dur, ease, immediateRender: false }, at)
      }

      const wIn = [null, 0.85, 1.95, 2.95, 4.0, 6.05]
      const wOut = [0.75, 1.85, 2.85, 3.9, 5.95, null]
      wIn.forEach((t, i) => {
        if (t !== null) DM("#w" + i, { opacity: 0 }, { opacity: 1 }, t, 0.25, "power1.out")
        if (wOut[i] !== null) DM("#w" + i, { opacity: 1 }, { opacity: 0 }, wOut[i]!, 0.2, "power1.in")
      })

      const cIn = (id: string, at: number) => {
        DM(id, { autoAlpha: 0 }, { autoAlpha: 1 }, at, 0.2, "power1.out")
        DM(id + " .copy-in", { y: 28 }, { y: 0 }, at, 0.25, "power3.out")
      }
      const cOut = (id: string, at: number) => DM(id, { autoAlpha: 1 }, { autoAlpha: 0 }, at, 0.12, "power1.in")

      cOut("#c-hero", 0.6)
      cIn("#c-web", 1.3)
      cOut("#c-web", 1.85)
      cIn("#c-sw", 2.3)
      cOut("#c-sw", 2.9)
      cIn("#c-ai", 3.35)
      cOut("#c-ai", 3.9)
      cIn("#c-proc", 4.05)
      cOut("#c-proc", 5.9)
      cIn("#c-foot", 6.4)
      DM("#c-foot .card", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 }, 6.55, 0.25, "power3.out")
      DM("#c-foot .cta", { scale: 0.85 }, { scale: 1 }, 6.78, 0.15, "back.out(2)")
      DM("#colophon", { autoAlpha: 0 }, { autoAlpha: 1 }, 6.7, 0.2)

      // web
      T("shift", 0, -0.12, 0.8, 0.5, "power2.inOut")
      T("flat", 0, 1, 0.8, 0.5, "power2.inOut")
      T("win", 0, 1, 1.05, 0.55)
      T("ringFade", 0, 1, 1.3, 0.35)
      // software
      T("shift", -0.12, 0.12, 2.0, 0.4, "power2.inOut")
      T("iso", 0, 1, 2.0, 0.35, "power2.inOut")
      T("explode", 0, 1, 2.35, 0.4, "power1.inOut")
      T("parts", 0, 1, 2.45, 0.25, "back.out(1.4)")
      T("callouts", 0, 1, 2.55, 0.2)
      T("calloutsOut", 0, 1, 2.92, 0.1)
      // AI
      T("shift", 0.12, -0.12, 3.0, 0.3, "power2.inOut")
      T("dim", 0, 1, 3.0, 0.12)
      T("pulse", 0, 1, 3.1, 0.15)
      T("signal", 0, 1, 3.25, 0.45)
      T("packets", 0, 1, 3.4, 0.2)
      // process
      T("shift", -0.12, 0.12, 4.0, 0.2, "power2.inOut")
      T("aiOut", 0, 1, 4.0, 0.15)
      T("clay", 0, 1, 4.02, 0.12)
      T("orbit", 0, 0.25, 4.15, 0.3, "power2.inOut")
      T("clay", 1, 0, 4.4, 0.15)
      T("orbit", 0.25, 0.5, 4.6, 0.3, "power2.inOut")
      T("cut", 0, 1, 4.85, 0.2, "power2.out")
      T("cut", 1, 0, 5.3, 0.1)
      T("orbit", 0.5, 0.75, 5.15, 0.3, "power2.inOut")
      T("rail", 0, 1, 5.42, 0.18, "power2.out")
      T("deploy", 0, 1, 5.6, 0.3, "power1.in")
      T("orbit", 0.75, 1, 5.6, 0.35, "power2.inOut")
      DM("#badge", { autoAlpha: 0, scale: 0.6, y: 20 }, { autoAlpha: 1, scale: 1, y: 0 }, 5.72, 0.12, "back.out(1.6)")
      DM("#badge", { autoAlpha: 1 }, { autoAlpha: 0 }, 5.95, 0.1, "power1.in")
      // footer
      T("shift", 0.12, -0.15, 6.0, 0.35, "power2.inOut")
      T("outro", 0, 1, 6.15, 0.5, "power1.out")
      T("slot", 0, 1, 6.72, 0.2, "back.out(1.8)")
      T("rail", 1, 0, 6.0, 0.25, "power2.in")
      T("retract", 0, 1, 6.0, 0.4, "power2.inOut")
      tl.set({}, {}, 7)
    }

    const stepRows = $$(".steps li")
    const progBar = $("#prog i")
    const progNum = $("#prog span")
    let lastScene = -1
    let lastRev = -2
    let lastProg = -1

    function updUI() {
      const t = tl.time()
      const sc = t < 0.9 ? 0 : t < 1.9 ? 1 : t < 2.9 ? 2 : t < 3.9 ? 3 : t < 5.95 ? 4 : 5
      if (sc !== lastScene) {
        lastScene = sc
        if (indNumRef.current) indNumRef.current.textContent = `0${sc + 1}`
        if (indNameRef.current) indNameRef.current.textContent = NAMES[sc]
      }
      const rv = t < 4 || t > 5.97 ? -1 : t < 4.4 ? 0 : t < 4.8 ? 1 : t < 5.35 ? 2 : 3
      if (rv !== lastRev) {
        lastRev = rv
        stepRows.forEach((r, i) => r.classList.toggle("on", i === rv))
      }
      const p = Math.round(scrollProg * 1000) / 1000
      if (p !== lastProg) {
        lastProg = p
        if (progBar) progBar.style.transform = `scaleY(${p})`
        if (progNum) progNum.textContent = String(Math.round(p * 100)).padStart(3, "0")
      }
    }


    let ray: THREE_NS.Raycaster | null = null
    let rayNdc: THREE_NS.Vector2 | null = null
    function updateScreens(dt: number) {
      if (!SCREENS.length || !camera) return
      if (!ray) {
        ray = new THREE.Raycaster()
        rayNdc = new THREE.Vector2()
      }
      // which screen is under the pointer (desktop only)
      let hit: { s: ScreenItem; u: number; v: number } | null = null
      const live = SCREENS.filter((sc) => sc.mesh.visible && (wins[sc.win].wf || 0) > 0.02)
      if (FINE && !MOBILE && pointerOn && live.length) {
        rayNdc!.set(mx, -my)
        ray.setFromCamera(rayNdc!, camera)
        const hits = ray.intersectObjects(
          live.map((sc) => sc.mesh),
          false,
        )
        const h = hits[0]
        if (h && h.uv) {
          const sc = live.find((x) => x.mesh === h.object)
          if (sc) hit = { s: sc, u: h.uv.x, v: 1 - h.uv.y }
        }
      }
      if (!!hit !== screenHot) {
        screenHot = !!hit
        ring?.classList.toggle("hot", screenHot || linkHot)
      }
      screenFrame++
      const k = 1 - Math.exp(-dt * 10)
      SCREENS.forEach((sc) => {
        const target = hit && hit.s === sc ? 1 : 0
        if (target) {
          sc.hu += (hit!.u - sc.hu) * (sc.ha < 0.05 ? 1 : k * 1.6)
          sc.hv += (hit!.v - sc.hv) * (sc.ha < 0.05 ? 1 : k * 1.6)
        }
        sc.ha += (target - sc.ha) * k
        const w = wins[sc.win]
        const p = w.wf || 0
        if (!sc.mesh.visible || p < 0.001) return
        // keep the texture upload light: 30 fps while hovered or building, 20 fps otherwise
        const every = sc.ha > 0.02 || p < 0.999 ? 2 : 3
        if ((screenFrame + sc.win) % every !== 0 && !RM) return
        sc.draw(sc.ctx, sc.cnv.width, sc.cnv.height, RM ? 0 : time, p, sc.hu, sc.hv, sc.ha)
        sc.tex.needsUpdate = true
      })
    }

    function frame(now: number) {
      if (!running || !renderer || !scene) return
      raf = requestAnimationFrame(frame)
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
      last = now
      time += dt
      if (!RM) spin += dt * 0.1 * intro.sphere
      const allow = FINE && !MOBILE && !RM
      tilt.x += ((allow ? my * 6 * DEG : 0) - tilt.x) * 0.06
      tilt.y += ((allow ? mx * 6 * DEG : 0) - tilt.y) * 0.06
      update(dt)
      updateScreens(dt)
      updUI()
      renderer.render(scene, camera)
      adaptQuality(dt)
    }

    function onResize() {
      W = window.innerWidth
      H = window.innerHeight
      MOBILE = MQ.matches
      if (!renderer || !camera || !points) return
      renderer.setPixelRatio(PR)
      renderer.setSize(W, H, false)
      camera.aspect = W / H
      camera.updateProjectionMatrix()
      lastShift = null
      ;(points.material as THREE_NS.ShaderMaterial).uniforms.uSize.value =
        14 * renderer.getPixelRatio()
      computeRigScale()
      lastScene = -1
    }

    const cur = $("#cur")
    const ring = $("#ring")
    let rx = 0
    let ry = 0
    let cx = 0
    let cy = 0
    let pointerOn = false

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      cx = e.clientX
      cy = e.clientY
      mx = (cx / W) * 2 - 1
      my = (cy / H) * 2 - 1
      if (!pointerOn && cur && ring) {
        pointerOn = true
        rx = cx
        ry = cy
        cur.style.opacity = "1"
        ring.style.opacity = "1"
      }
      if (cur) cur.style.transform = `translate3d(${cx}px,${cy}px,0)`
      if (ring) {
        linkHot = !!(e.target as Element | null)?.closest("a,button")
        ring.classList.toggle("hot", linkHot || screenHot)
      }
    }

    const onMouseLeave = () => {
      pointerOn = false
      if (cur) cur.style.opacity = "0"
      if (ring) ring.style.opacity = "0"
    }

    const tickerFn = () => {
      if (!ring) return
      rx += (cx - rx) * 0.16
      ry += (cy - ry) * 0.16
      ring.style.transform = `translate3d(${f1(rx)}px,${f1(ry)}px,0)`
    }

    if (FINE) {
      html.classList.add("fine")
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      document.addEventListener("mouseleave", onMouseLeave)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running && renderer && scene) {
        running = true
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }

    window.addEventListener("resize", onResize)
    document.addEventListener("visibilitychange", onVisibility)

    function runLoader(gsap: GsapStatic) {
      return new Promise<void>((res) => {
        const n = $(".ld-n")
        const c = { v: 0 }
        loaderTl = gsap
          .timeline({ onComplete: res })
          .to(
            c,
            {
              v: 100,
              duration: 1.5,
              ease: "power2.inOut",
              onUpdate: () => {
                if (n) n.textContent = String(Math.round(c.v)).padStart(3, "0")
              },
            },
            0,
          )
          .to($$(".ld-b i"), { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
          .to($$(".ld"), { y: -24, opacity: 0, duration: 0.5, ease: "power2.in" }, 1.6)
          .to($$("#loader"), { opacity: 0, duration: 0.5 }, 1.85)
          .to($$("#ind-bar, #prog"), { opacity: 1, duration: 0.6 }, 2.0)
      })
    }

    function runIntro(gsap: GsapStatic) {
      introTl = gsap
        .timeline()
        .fromTo(
          $$("#w0 span"),
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.1, stagger: 0.06, ease: "power3.out" },
          0,
        )
        .to(intro, { sphere: 1, duration: 2.2, ease: "power1.out" }, 0.1)
        .fromTo(
          $$("#c-hero .copy-in"),
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          1.1,
        )
    }

    let rmTimeout: number | null = null
    let cancelled = false

    Promise.all([ensureGsap(), ensureThree160()])
      .then(([{ gsap, ScrollTrigger }, threeBundle]) => {
        if (cancelled) return
        THREE = threeBundle.THREE
        RoomEnvironment = threeBundle.RoomEnvironment
        RoundedBoxGeometry = threeBundle.RoundedBoxGeometry
        is160 = threeBundle.is160

        gsapApi = gsap
        if (FINE) {
          tickerFnRef = tickerFn
          gsap.ticker.add(tickerFn)
        }

        setupScene()
        makeMaterials()
        buildHero()
        buildWindows()
        buildMachine()
        buildThreads()
        buildTimeline(gsap)

        gsap.set($$("#c-web, #c-sw, #c-ai, #c-proc, #c-foot, #colophon"), { autoAlpha: 0 })
        update(0)
        renderer!.compile(scene!, camera)
        raf = requestAnimationFrame(frame)

        if (RM) {
          setLoaderDone(true)
          gsap.set($$("#ind-bar, #prog"), { opacity: 1 })
          intro.sphere = 1
          html.classList.remove("locked")
          const STATIC = [0, 1.75, 2.8, 3.8, 4.55, 7]
          let curIdx = 0
          const scrollEl = $("#scroll")
          if (scrollEl) {
            scrollTriggerInst = ScrollTrigger.create({
              trigger: scrollEl,
              start: "top top",
              end: "bottom bottom",
              onUpdate(self: { progress: number }) {
                scrollProg = self.progress
                const t = self.progress * 7
                const idx = t < 0.9 ? 0 : t < 1.9 ? 1 : t < 2.9 ? 2 : t < 3.9 ? 3 : t < 5.95 ? 4 : 5
                if (idx !== curIdx) {
                  curIdx = idx
                  const s = $("#stage")
                  if (s) {
                    s.style.opacity = "0"
                    rmTimeout = window.setTimeout(() => {
                      tl.time(STATIC[idx])
                      s.style.opacity = "1"
                    }, 220)
                  }
                }
              },
            })
          }
        } else {
          gsap.set($$("#w0 span"), { opacity: 0 })
          gsap.set($$("#c-hero .copy-in"), { opacity: 0 })
          runLoader(gsap).then(() => {
            if (cancelled) return
            setLoaderDone(true)
            window.scrollTo(0, 0)
            html.classList.remove("locked")
            const scrollEl = $("#scroll")
            if (scrollEl) {
              scrollTriggerInst = ScrollTrigger.create({
                trigger: scrollEl,
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
                animation: tl,
                onUpdate: (s: { progress: number }) => {
                  scrollProg = s.progress
                },
              })
              ScrollTrigger.refresh()
            }
            runIntro(gsap)
          })
        }
      })
      .catch(() => {
        if (cancelled) return
        setLoaderDone(true)
        html.classList.remove("locked")
      })

    return () => {
      cancelled = true
      running = false
      cancelAnimationFrame(raf)
      if (rmTimeout !== null) clearTimeout(rmTimeout)
      loaderTl?.kill()
      introTl?.kill()
      scrollTriggerInst?.kill()
      tl?.kill()

      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("mouseleave", onMouseLeave)
      if (gsapApi && tickerFnRef) gsapApi.ticker.remove(tickerFnRef)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)

      html.classList.remove("sg-home-root", "locked", "fine")

      if (scene) {
        scene.traverse((obj) => {
          if ((obj as THREE_NS.Mesh).geometry) {
            ;(obj as THREE_NS.Mesh).geometry.dispose()
          }
        })
      }
      Object.values(GC).forEach((g) => g.dispose())
      Object.values(M).forEach((m) => m.dispose())
      if (points) {
        ;(points.material as THREE_NS.Material).dispose()
      }
      pkGeo?.dispose()
      haloTex?.dispose()
      envRT?.dispose()
      renderer?.dispose()
    }
  }, [])

  const handleCtaClick = () => {
    setMailOpen(true)
    window.setTimeout(() => {
      mailRef.current?.focus({ preventScroll: true })
    }, 300)
  }

  return (
    <div ref={rootRef} className="sg-home">
      <div id="backdrop" aria-hidden="true"></div>

      <div id="stage" aria-hidden="true">
        <div id="words">
          <div className="word" id="w0" style={{ "--n": 5 } as React.CSSProperties}>
            <span>B</span>
            <span>U</span>
            <span>I</span>
            <span>L</span>
            <span>D</span>
          </div>
          <div className="word" id="w1" style={{ "--n": 9 } as React.CSSProperties}>
            INTERFACE
          </div>
          <div className="word" id="w2" style={{ "--n": 6 } as React.CSSProperties}>
            SYSTEM
          </div>
          <div className="word" id="w3" style={{ "--n": 12 } as React.CSSProperties}>
            INTELLIGENCE
          </div>
          <div className="word" id="w4" style={{ "--n": 6 } as React.CSSProperties}>
            METHOD
          </div>
          <div className="word" id="w5" style={{ "--n": 7 } as React.CSSProperties}>
            CONTACT
          </div>
        </div>
        <canvas id="gl" ref={canvasRef}></canvas>
        <div className="chip l" id="ch0">
          <i></i>
          <s></s>
          <b>
            <em>01</em>API GATEWAY
          </b>
        </div>
        <div className="chip r" id="ch1">
          <i></i>
          <s></s>
          <b>
            <em>02</em>AUTH
          </b>
        </div>
        <div className="chip l" id="ch2">
          <i></i>
          <s></s>
          <b>
            <em>03</em>DATA LAYER
          </b>
        </div>
        <div className="chip r" id="ch3">
          <i></i>
          <s></s>
          <b>
            <em>04</em>SERVICES
          </b>
        </div>
        <div id="badge">
          <i>
            <svg viewBox="0 0 14 14" fill="none">
              <path
                d="M2.5 7.5l3 3 6-7"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </i>
          <div>
            Deployed to production<span>v1.0 · ALL CHECKS PASSED</span>
          </div>
        </div>
      </div>

      <div id="ind-bar">
        <span id="ind" className="mono" aria-live="polite">
          <b ref={indNumRef}>01</b>
          <u></u>06 <b ref={indNameRef}>Build</b>
        </span>
      </div>
      <div id="prog" aria-hidden="true">
        <i></i>
        <span>000</span>
      </div>

      <main id="scroll">
        <span id="top"></span>
        <section className="copy pos-bl" id="c-hero" aria-labelledby="h-hero">
          <div className="copy-in">
            <h1 id="h-hero">We engineer software that thinks.</h1>
            <p>Web apps, custom software and AI — designed and built with precision.</p>
            <span className="mono hint">
              <i aria-hidden="true"></i>Scroll to explore
            </span>
          </div>
        </section>
        <section className="copy pos-r" id="c-web" aria-labelledby="h-web">
          <div className="copy-in">
            <span className="mono eyebrow">02 — Interface</span>
            <h2 id="h-web">Web Applications</h2>
            <p>Fast, accessible interfaces engineered from the grid up and built to carry real traffic.</p>
            <div className="tags">
              <span>React</span>
              <span>Next</span>
              <span>Node</span>
            </div>
          </div>
        </section>
        <section className="copy pos-l" id="c-sw" aria-labelledby="h-sw">
          <div className="copy-in">
            <span className="mono eyebrow">03 — System</span>
            <h2 id="h-sw">Custom Software</h2>
            <p>
              Systems shaped around how you actually operate: APIs, data layers and services that fit together.
            </p>
            <div className="tags">
              <span>APIs</span>
              <span>Data</span>
              <span>Cloud</span>
              <span>Integrations</span>
            </div>
          </div>
        </section>
        <section className="copy pos-r" id="c-ai" aria-labelledby="h-ai">
          <div className="copy-in">
            <span className="mono eyebrow">04 — Intelligence</span>
            <h2 id="h-ai">AI Development</h2>
            <p>Models, agents and automation woven into the systems you already run.</p>
            <div className="tags ai">
              <span>LLMs</span>
              <span>Agents</span>
              <span>RAG</span>
              <span>Automation</span>
            </div>
          </div>
        </section>
        <section className="copy pos-l" id="c-proc" aria-labelledby="h-proc">
          <div className="copy-in">
            <span className="mono eyebrow">05 — Method</span>
            <h2 id="h-proc">Four stages, one standard.</h2>
            <p>Every project moves through the same disciplined process, from first sketch to production.</p>
            <ol className="steps">
              <li>
                <em>01</em>
                <strong>Discover</strong>
                <small>WK 01</small>
              </li>
              <li>
                <em>02</em>
                <strong>Design</strong>
                <small>WK 02–03</small>
              </li>
              <li>
                <em>03</em>
                <strong>Develop</strong>
                <small>WK 04–10</small>
              </li>
              <li>
                <em>04</em>
                <strong>Deploy</strong>
                <small>WK 11</small>
              </li>
            </ol>
          </div>
        </section>
        <section className="copy" id="c-foot" aria-labelledby="h-foot">
          <div className="copy-in" id="contact">
            <span className="mono eyebrow">06 — Contact</span>
            <h2 id="h-foot">
              Your idea is the
              <br />
              missing piece.
            </h2>
            <p>
              Tell us what you&apos;re building. We&apos;ll come back within one working day with a plan, a team
              and a timeline.
            </p>
            <div className="cta-row">
              <button
                className="cta"
                id="cta"
                type="button"
                aria-controls="mail"
                onClick={handleCtaClick}
              >
                Start a project <span aria-hidden="true">→</span>
              </button>
              <a
                ref={mailRef}
                className={`mail${mailOpen ? " open" : ""}`}
                id="mail"
                href="mailto:hello@santoge.com"
                tabIndex={mailOpen ? 0 : -1}
              >
                hello@santoge.com →
              </a>
            </div>
            <div className="card">
              <div>
                <span className="mono">Project</span>
                <strong>Your idea</strong>
              </div>
              <div>
                <span className="mono">Built by</span>
                <strong>SantoGe</strong>
              </div>
              <div>
                <span className="mono">Contact</span>
                <a href="mailto:hello@santoge.com">hello@santoge.com</a>
              </div>
              <div>
                <span className="mono">Date</span>
                <strong id="today">{today}</strong>
              </div>
            </div>
          </div>
        </section>
        <p id="colophon" className="mono">
          © SantoGe — Rendered live in code, no images
        </p>
      </main>

      <div id="ring" aria-hidden="true"></div>
      <div id="cur" aria-hidden="true"></div>

      {!loaderDone && (
        <div id="loader" aria-hidden="true">
          <div className="ld">
            <div className="ld-n">000</div>
            <div className="ld-b">
              <i></i>
            </div>
            <div className="mono">SantoGe</div>
          </div>
        </div>
      )}
    </div>
  )
}
