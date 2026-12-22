"use client"

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react"
import { hashString, type SceneName } from "./hero-3d-names"

/**
 * 3D hero objects for inner pages, in the homepage's material language:
 * glossy red, warm white and ink, lit by a studio environment with soft
 * shadows on the paper. One object per page type; the seed (a slug) varies
 * proportions, counts and timing so detail pages differ from each other.
 * three.js is loaded only when the hero scrolls into view, and rendering
 * stops while it is off screen.
 */

type Rnd = () => number
function rng(seed: string): Rnd {
  let a = hashString(seed) || 1
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Kit = ReturnType<typeof makeKit>
type Built = { group: any; tick: (t: number) => void; fit?: number }

function makeKit(THREE: any, RoundedBox: any) {
  const red = new THREE.MeshPhysicalMaterial({ color: 0xc20a12, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1 })
  const white = new THREE.MeshPhysicalMaterial({ color: 0xf5f4f0, roughness: 0.38, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.2 })
  const ink = new THREE.MeshPhysicalMaterial({ color: 0x161616, roughness: 0.3, metalness: 0.05, clearcoat: 0.8, clearcoatRoughness: 0.15 })
  const grey = new THREE.MeshPhysicalMaterial({ color: 0xcfcdc6, roughness: 0.45, metalness: 0, clearcoat: 0.3 })
  const mesh = (geo: any, mat: any) => {
    const m = new THREE.Mesh(geo, mat)
    m.castShadow = true
    m.receiveShadow = true
    return m
  }
  const box = (w: number, h: number, d: number, r: number, mat: any) =>
    mesh(new RoundedBox(w, h, d, 4, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), mat)
  const sph = (r: number, mat: any) => mesh(new THREE.SphereGeometry(r, 48, 32), mat)
  const tor = (R: number, tube: number, mat: any, arc = Math.PI * 2, radial = 24) => mesh(new THREE.TorusGeometry(R, tube, radial, 128, arc), mat)
  const rod = (a: any, b: any, r: number, mat: any) => {
    const dir = new THREE.Vector3().subVectors(b, a)
    const m = mesh(new THREE.CylinderGeometry(r, r, dir.length(), 12), mat)
    m.position.copy(a).addScaledVector(dir, 0.5)
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
    return m
  }
  const tube = (pts: any[], r: number, mat: any) => {
    const curve = new THREE.CatmullRomCurve3(pts)
    return { m: mesh(new THREE.TubeGeometry(curve, 96, r, 16, false), mat), curve }
  }
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
  const group = () => new THREE.Group()
  return { THREE, red, white, ink, grey, mesh, box, sph, tor, rod, tube, v, group }
}

const TAU = Math.PI * 2
const s01 = (x: number) => 0.5 + 0.5 * Math.sin(x)
const smooth = (x: number) => x * x * (3 - 2 * x)

/* ────────────────────────────── objects ────────────────────────────── */

const BUILD: Record<SceneName, (k: Kit, r: Rnd) => Built> = {
  /** about: a studio core with work and people in orbit */
  orbit(k, r) {
    const g = k.group()
    const core = k.sph(0.72, k.red)
    g.add(core)
    const rings = [
      { R: 1.3, tube: 0.035, mat: k.white, tilt: [1.25, 0.2], speed: 0.5, sat: k.white, sr: 0.14 },
      { R: 1.72, tube: 0.028, mat: k.ink, tilt: [1.7, -0.5], speed: -0.32, sat: k.red, sr: 0.12 },
    ].map((o) => {
      const holder = k.group()
      holder.rotation.set(o.tilt[0], o.tilt[1] + r() * 0.4, 0)
      const ring = k.tor(o.R, o.tube, o.mat)
      const spin = k.group()
      const sat = k.sph(o.sr, o.sat)
      sat.position.x = o.R
      spin.add(sat)
      const sat2 = k.sph(o.sr * 0.7, k.grey)
      sat2.position.x = -o.R
      spin.add(sat2)
      holder.add(ring, spin)
      g.add(holder)
      return { spin, speed: o.speed, off: r() * TAU }
    })
    return {
      group: g,
      tick(t) {
        rings.forEach((o) => (o.spin.rotation.z = o.off + t * o.speed))
        core.position.y = Math.sin(t * 1.1) * 0.06
      },
    }
  },

  /** pricing: predictable steps, with a marker climbing them */
  stairs(k, r) {
    const g = k.group()
    const n = 5
    const base = -1.25
    const steps: any[] = []
    for (let i = 0; i < n; i++) {
      const h = 0.32 + i * (0.36 + r() * 0.05)
      const mat = i === n - 1 ? k.red : i === 2 ? k.ink : k.white
      const b = k.box(0.56, h, 0.9, 0.08, mat)
      b.geometry.translate(0, h / 2, 0)
      b.position.set(-1.2 + i * 0.6, base, 0)
      g.add(b)
      steps.push({ b, h })
    }
    const ball = k.sph(0.14, k.red)
    g.add(ball)
    g.rotation.y = -0.55
    return {
      group: g,
      tick(t) {
        steps.forEach((s, i) => (s.b.scale.y = 1 + 0.04 * Math.sin(t * 1.4 - i * 0.7)))
        const f = (t * 0.7) % n
        const i = Math.floor(f)
        const p = smooth(f - i)
        const a = steps[i]
        const b = steps[Math.min(n - 1, i + 1)]
        const y0 = base + a.h + 0.14
        const y1 = base + b.h + 0.14
        ball.position.set(-1.2 + (i + (i < n - 1 ? p : 0)) * 0.6, y0 + (y1 - y0) * p + Math.sin(p * Math.PI) * 0.35, 0)
      },
    }
  },

  /** services: modules rising in a wave */
  tiles(k, r) {
    const g = k.group()
    const tiles: any[] = []
    const reds = new Set([Math.floor(r() * 9), Math.floor(r() * 9)])
    const inkI = Math.floor(r() * 9)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const idx = i * 3 + j
        const mat = reds.has(idx) ? k.red : idx === inkI ? k.ink : k.white
        const b = k.box(0.72, 0.22, 0.72, 0.09, mat)
        b.position.set((j - 1) * 0.86, 0, (i - 1) * 0.86)
        g.add(b)
        tiles.push({ b, ph: (i + j) * 0.55 })
      }
    g.rotation.set(0.62, -0.62, 0)
    return {
      group: g,
      tick(t) {
        tiles.forEach((o) => (o.b.position.y = 0.32 * Math.pow(s01(t * 1.5 - o.ph), 3)))
      },
    }
  },

  /** service detail: interface panels floating in depth */
  blueprint(k, r) {
    const g = k.group()
    const mk = (mat: any, z: number, x: number, y: number) => {
      const p = k.group()
      p.add(k.box(2.1, 1.4, 0.08, 0.07, mat))
      p.position.set(x, y, z)
      g.add(p)
      return p
    }
    const back = mk(k.ink, -0.7, 0.35, 0.3)
    const mid = mk(k.grey, -0.35, 0.18, 0.15)
    const front = mk(k.white, 0, 0, 0)
    const bar = k.box(0.9, 0.16, 0.06, 0.05, k.red)
    bar.geometry.translate(0.45, 0, 0)
    bar.position.set(-0.85, 0.38, 0.07)
    const cards = 2 + Math.floor(r() * 2)
    for (let i = 0; i < cards; i++) {
      const c = k.box(0.5, 0.42, 0.06, 0.05, i === 0 ? k.ink : k.grey)
      c.position.set(-0.7 + i * 0.6, -0.15, 0.07)
      front.add(c)
    }
    front.add(bar)
    g.rotation.set(-0.12, -0.5, 0)
    const ph = r() * TAU
    return {
      group: g,
      tick(t) {
        front.position.y = Math.sin(t * 0.9 + ph) * 0.06
        mid.position.y = 0.15 + Math.sin(t * 0.9 + ph + 0.7) * 0.06
        back.position.y = 0.3 + Math.sin(t * 0.9 + ph + 1.4) * 0.06
        bar.scale.x = 0.35 + 0.65 * s01(t * 1.2)
      },
    }
  },

  /** solutions: systems connected, data flowing between them */
  flow(k, r) {
    const g = k.group()
    const ys = [r() * 0.8 - 0.4, 0, r() * 0.8 - 0.4]
    const nodes = [-1.45, 0, 1.45].map((x, i) => {
      const b = k.box(0.62, 0.62, 0.62, 0.14, [k.white, k.ink, k.red][i])
      b.position.set(x, ys[i], 0)
      g.add(b)
      return b
    })
    const curves = [0, 1].map((i) => {
      const a = nodes[i].position
      const b = nodes[i + 1].position
      const { m, curve } = k.tube([k.v(a.x + 0.3, a.y, 0), k.v((a.x + b.x) / 2, (a.y + b.y) / 2 + 0.45, 0.2), k.v(b.x - 0.3, b.y, 0)], 0.035, k.grey)
      g.add(m)
      return curve
    })
    const pulses = [0, 1, 2, 3].map(() => {
      const s = k.sph(0.08, k.red)
      g.add(s)
      return s
    })
    g.rotation.set(0.25, -0.35, 0)
    return {
      group: g,
      tick(t) {
        pulses.forEach((s, i) => s.position.copy(curves[i % 2].getPointAt((t * 0.35 + i * 0.27) % 1)))
        nodes.forEach((n, i) => (n.rotation.y = Math.sin(t * 0.8 + i) * 0.25))
      },
    }
  },

  /** hire developers: a team around a core */
  team(k, r) {
    const g = k.group()
    const core = k.sph(0.5, k.red)
    g.add(core)
    const ring = k.group()
    ring.rotation.x = 1.2
    ring.add(k.tor(1.45, 0.02, k.grey))
    const n = 7
    const members: any[] = []
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU
      const m = k.sph(0.2, i === 0 ? k.ink : k.white)
      m.position.set(Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0)
      ring.add(m)
      members.push({ m, ph: r() * TAU })
    }
    g.add(ring)
    return {
      group: g,
      tick(t) {
        ring.rotation.z = t * 0.28
        members.forEach((o) => (o.m.position.z = Math.sin(t * 1.6 + o.ph) * 0.12))
        core.scale.setScalar(1 + 0.03 * Math.sin(t * 2))
      },
    }
  },

  /** hire a role: code being written on a dark slab */
  code(k, r) {
    const g = k.group()
    g.add(k.box(2.5, 1.9, 0.14, 0.1, k.ink))
    const lines: any[] = []
    for (let i = 0; i < 6; i++) {
      let x = -1.0 + Math.floor(r() * 3) * 0.18
      const toks = 1 + Math.floor(r() * 3)
      for (let j = 0; j < toks && x < 0.9; j++) {
        const w = Math.min(0.2 + r() * 0.5, 1.05 - x)
        const mat = r() < 0.2 ? k.red : j === 0 ? k.white : k.grey
        const b = k.box(w, 0.11, 0.06, 0.05, mat)
        b.geometry.translate(w / 2, 0, 0)
        b.position.set(x, 0.65 - i * 0.24, 0.1)
        g.add(b)
        lines.push({ b, i })
        x += w + 0.08
      }
    }
    g.rotation.set(-0.15, -0.45, 0.04)
    const cyc = 9
    return {
      group: g,
      tick(t) {
        const f = (t % cyc) / cyc
        lines.forEach((o) => {
          const start = 0.04 + o.i * 0.1
          const p = f > 0.9 ? 1 - (f - 0.9) / 0.1 : Math.min(1, Math.max(0, (f - start) / 0.08))
          o.b.scale.x = Math.max(0.001, smooth(p))
        })
      },
    }
  },

  /** how we work: the sprint loop */
  loop(k, r) {
    const g = k.group()
    const n = 4 + Math.floor(r() * 2)
    const gap = 0.16
    const segs = Array.from({ length: n }).map((_, i) => {
      const m = k.tor(1.25, 0.16, k.white, TAU / n - gap)
      m.rotation.z = (i / n) * TAU + gap / 2
      g.add(m)
      return m
    })
    const runner = k.sph(0.24, k.red)
    g.add(runner)
    const hub = k.box(0.5, 0.5, 0.5, 0.12, k.ink)
    g.add(hub)
    g.rotation.set(-0.55, 0.35, 0)
    return {
      group: g,
      tick(t) {
        const a = t * 0.9
        runner.position.set(Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0)
        const cur = Math.floor((((a % TAU) + TAU) % TAU) / (TAU / n))
        segs.forEach((m, i) => (m.material = i === cur ? k.ink : k.white))
        hub.rotation.set(t * 0.4, t * 0.6, 0)
      },
    }
  },

  /** case studies / results: bars rising, the last one red */
  rise(k, r) {
    const g = k.group()
    const n = 6
    const bars: any[] = []
    for (let i = 0; i < n; i++) {
      const h = 0.35 + Math.pow(i / (n - 1), 1.4) * 1.8 + r() * 0.15
      const b = k.box(0.36, h, 0.36, 0.07, i === n - 1 ? k.red : i % 2 ? k.ink : k.white)
      b.geometry.translate(0, h / 2, 0)
      b.position.set(-1.15 + i * 0.46, -1.2, 0)
      g.add(b)
      bars.push(b)
    }
    g.rotation.set(0.12, -0.6, 0)
    return {
      group: g,
      tick(t) {
        bars.forEach((b, i) => (b.scale.y = 0.88 + 0.12 * s01(t * 1.3 - i * 0.5)))
        g.rotation.y = -0.6 + Math.sin(t * 0.3) * 0.18
      },
    }
  },

  /** industries: a radar sweep lighting up sectors */
  radar(k, r) {
    const g = k.group()
    ;[0.6, 1.1, 1.6].forEach((R, i) => {
      const m = k.tor(R, 0.022, i === 2 ? k.ink : k.grey)
      m.rotation.x = Math.PI / 2
      g.add(m)
    })
    g.add(k.box(0.3, 0.3, 0.3, 0.08, k.ink))
    const arm = k.group()
    const a = k.box(1.6, 0.05, 0.05, 0.02, k.red)
    a.geometry.translate(0.8, 0, 0)
    arm.add(a)
    g.add(arm)
    const blips = Array.from({ length: 7 }).map((_, i) => {
      const ang = r() * TAU
      const R = 0.4 + r() * 1.2
      const s = k.sph(0.1, i < 2 ? k.red : k.white)
      s.position.set(Math.cos(ang) * R, 0.05, -Math.sin(ang) * R)
      g.add(s)
      return { s, ang }
    })
    g.rotation.set(0.55, 0, 0)
    return {
      group: g,
      tick(t) {
        const sweep = (t * 1.1) % TAU
        arm.rotation.y = sweep
        blips.forEach((b) => {
          const d = (((sweep - b.ang) % TAU) + TAU) % TAU
          const p = Math.max(0, 1 - d / 1.6)
          b.s.scale.setScalar(0.6 + p * 0.9)
          b.s.position.y = 0.05 + p * 0.25
        })
      },
    }
  },

  /** niches: specialist points joined into a constellation */
  constellation(k, r) {
    const g = k.group()
    const pts = Array.from({ length: 10 }).map(() => {
      const u = r() * TAU
      const w = Math.acos(2 * r() - 1)
      const R = 0.8 + r() * 0.8
      return k.v(Math.sin(w) * Math.cos(u) * R, Math.cos(w) * R * 0.8, Math.sin(w) * Math.sin(u) * R)
    })
    pts.forEach((p, i) => {
      const s = k.sph(i < 2 ? 0.2 : 0.09 + r() * 0.08, i < 2 ? k.red : i % 3 ? k.white : k.ink)
      s.position.copy(p)
      g.add(s)
    })
    const seen = new Set<string>()
    pts.forEach((p, i) =>
      pts
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)
        .forEach((o) => {
          const key = i < o.j ? `${i}-${o.j}` : `${o.j}-${i}`
          if (seen.has(key)) return
          seen.add(key)
          g.add(k.rod(p, pts[o.j], 0.012, k.grey))
        }),
    )
    return {
      group: g,
      tick(t) {
        g.rotation.y = t * 0.22
        g.rotation.x = Math.sin(t * 0.3) * 0.15
      },
    }
  },

  /** compare: weighing two options */
  versus(k, r) {
    const g = k.group()
    const base = k.mesh(new k.THREE.ConeGeometry(0.3, 0.6, 4), k.ink)
    base.position.y = -1.0
    base.rotation.y = Math.PI / 4
    g.add(base)
    const beam = k.group()
    beam.position.y = -0.68
    beam.add(k.box(3.0, 0.1, 0.5, 0.04, k.white))
    const left = 2 + Math.floor(r() * 2)
    const right = 3 + Math.floor(r() * 2)
    for (let i = 0; i < left; i++) {
      const b = k.box(0.5, 0.3, 0.42, 0.07, k.grey)
      b.position.set(-1.1, 0.2 + i * 0.32, 0)
      beam.add(b)
    }
    for (let i = 0; i < right; i++) {
      const b = k.box(0.5, 0.3, 0.42, 0.07, i === right - 1 ? k.red : k.ink)
      b.position.set(1.1, 0.2 + i * 0.32, 0)
      beam.add(b)
    }
    g.add(beam)
    g.rotation.set(0.15, -0.4, 0)
    return {
      group: g,
      tick(t) {
        beam.rotation.z = -0.1 + Math.sin(t * 0.8) * 0.1
      },
    }
  },

  /** security: a shield with a check, under a scanning ring */
  shield(k) {
    const T = k.THREE
    const g = k.group()
    const sh = new T.Shape()
    sh.moveTo(0, 1.05)
    sh.bezierCurveTo(0.45, 0.85, 0.75, 0.82, 0.82, 0.8)
    sh.bezierCurveTo(0.84, 0.0, 0.6, -0.65, 0, -1.05)
    sh.bezierCurveTo(-0.6, -0.65, -0.84, 0.0, -0.82, 0.8)
    sh.bezierCurveTo(-0.75, 0.82, -0.45, 0.85, 0, 1.05)
    const geo = new T.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 6, curveSegments: 48 })
    geo.center()
    const shield = k.mesh(geo, k.red)
    const check = k.group()
    const a = k.box(0.16, 0.42, 0.12, 0.05, k.white)
    a.position.set(-0.17, -0.06, 0)
    a.rotation.z = 0.8
    const b = k.box(0.16, 0.78, 0.12, 0.05, k.white)
    b.position.set(0.14, 0.08, 0)
    b.rotation.z = -0.62
    check.add(a, b)
    check.position.z = 0.2
    const body = k.group()
    body.add(shield, check)
    g.add(body)
    const ring = k.tor(1.45, 0.025, k.ink)
    ring.rotation.x = Math.PI / 2
    g.add(ring)
    return {
      group: g,
      tick(t) {
        body.rotation.y = Math.sin(t * 0.7) * 0.45
        ring.position.y = Math.sin(t * 1.1) * 1.0
        ring.scale.setScalar(1 - Math.abs(Math.sin(t * 1.1)) * 0.25)
      },
    }
  },

  /** estimators: a gauge settling on a number */
  gauge(k, r) {
    const g = k.group()
    const arc = k.tor(1.3, 0.13, k.white, Math.PI)
    g.add(arc)
    const span = Math.PI * (0.35 + r() * 0.15)
    const fill = k.tor(1.3, 0.135, k.red, span)
    fill.rotation.z = Math.PI - span
    g.add(fill)
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * Math.PI
      const s = k.sph(0.045, k.ink)
      s.position.set(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0.05)
      g.add(s)
    }
    const needle = k.group()
    const nd = k.box(0.08, 1.05, 0.08, 0.035, k.ink)
    nd.geometry.translate(0, 0.5, 0)
    needle.add(nd)
    g.add(needle)
    g.add(k.sph(0.17, k.red))
    g.position.y = -0.35
    g.rotation.set(-0.2, -0.35, 0)
    const lo = 1.1 + r() * 0.3
    const hi = -0.5 - r() * 0.4
    return {
      group: g,
      tick(t) {
        const p = smooth(s01(t * 0.7))
        needle.rotation.z = lo + (hi - lo) * p + Math.sin(t * 7) * 0.012
      },
    }
  },

  /** readiness quiz: answers ticked one by one */
  checklist(k, r) {
    const g = k.group()
    const rows = [0, 1, 2].map((i) => {
      const row = k.group()
      row.add(k.box(2.3, 0.5, 0.14, 0.1, k.white))
      const bar = k.box(0.9 + r() * 0.4, 0.1, 0.06, 0.04, k.grey)
      bar.position.set(0.25, 0, 0.09)
      row.add(bar)
      const tick = k.group()
      const a = k.box(0.08, 0.2, 0.08, 0.03, k.red)
      a.position.set(-0.05, -0.03, 0)
      a.rotation.z = 0.8
      const b = k.box(0.08, 0.36, 0.08, 0.03, k.red)
      b.position.set(0.08, 0.03, 0)
      b.rotation.z = -0.6
      tick.add(a, b)
      tick.position.set(-0.85, 0, 0.12)
      row.add(tick)
      row.position.y = 0.65 - i * 0.65
      g.add(row)
      return { row, tick }
    })
    g.rotation.set(-0.1, -0.5, 0)
    const cyc = 5
    return {
      group: g,
      tick(t) {
        const f = (t % cyc) / cyc
        rows.forEach((o, i) => {
          const p = f > 0.92 ? 0 : Math.min(1, Math.max(0, (f - 0.08 - i * 0.2) / 0.08))
          o.tick.scale.setScalar(Math.max(0.001, p < 1 ? p * 1.2 : 1))
          o.row.position.z = p > 0 && p < 1 ? 0.08 : 0
        })
      },
    }
  },

  /** architecture audit: a scan plane passing through the system */
  scan(k, r) {
    const T = k.THREE
    const g = k.group()
    const cubes: any[] = []
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 3; j++) {
        if (r() < 0.15) continue
        const c = k.box(0.42, 0.42, 0.42, 0.09, (i + j) % 4 === 0 ? k.grey : k.white)
        c.position.set((i - 1.5) * 0.62, (j - 1) * 0.62, 0)
        g.add(c)
        cubes.push({ c, base: c.material, flag: r() < 0.2 })
      }
    const plane = new T.Mesh(new T.PlaneGeometry(0.04, 2.3), new T.MeshBasicMaterial({ color: 0xe01e1e }))
    const glow = new T.Mesh(new T.PlaneGeometry(0.5, 2.3), new T.MeshBasicMaterial({ color: 0xe01e1e, transparent: true, opacity: 0.12, depthWrite: false }))
    const scanner = k.group()
    scanner.add(plane, glow)
    scanner.rotation.y = Math.PI / 2
    g.add(scanner)
    g.rotation.set(0.3, -0.55, 0)
    return {
      group: g,
      tick(t) {
        const x = ((t * 0.6) % 3.2) - 1.6
        scanner.position.x = x
        cubes.forEach((o) => {
          const near = Math.abs(o.c.position.x - x) < 0.22
          o.c.material = near || (o.flag && o.c.position.x < x) ? k.red : o.base
        })
      },
    }
  },

  /** request a demo: a cursor pressing a button */
  cursor(k) {
    const T = k.THREE
    const g = k.group()
    g.add(k.box(2.6, 1.7, 0.12, 0.1, k.white))
    const t1 = k.box(1.0, 0.14, 0.05, 0.05, k.ink)
    t1.position.set(-0.6, 0.5, 0.08)
    const t2 = k.box(0.6, 0.09, 0.05, 0.04, k.grey)
    t2.position.set(-0.8, 0.3, 0.08)
    g.add(t1, t2)
    const btn = k.box(0.8, 0.3, 0.12, 0.13, k.red)
    btn.position.set(0.65, -0.45, 0.1)
    g.add(btn)
    const sh = new T.Shape()
    sh.moveTo(0, 0)
    sh.lineTo(0, -0.42)
    sh.lineTo(0.11, -0.31)
    sh.lineTo(0.2, -0.5)
    sh.lineTo(0.27, -0.47)
    sh.lineTo(0.18, -0.28)
    sh.lineTo(0.33, -0.28)
    sh.closePath()
    const arrow = k.mesh(new T.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 3 }), k.ink)
    g.add(arrow)
    g.rotation.set(-0.2, -0.45, 0)
    const A = k.v(-0.7, 0.1, 0.35)
    const B = k.v(0.62, -0.42, 0.25)
    return {
      group: g,
      tick(t) {
        const f = (t % 4) / 4
        const p = f < 0.45 ? smooth(f / 0.45) : f < 0.7 ? 1 : 1 - smooth((f - 0.7) / 0.3)
        arrow.position.lerpVectors(A, B, p)
        arrow.position.z += Math.sin(p * Math.PI) * 0.2
        const press = f > 0.5 && f < 0.6 ? Math.sin(((f - 0.5) / 0.1) * Math.PI) : 0
        btn.position.z = 0.1 - press * 0.06
        arrow.position.z -= press * 0.1
      },
    }
  },

  /** regions: a globe with a line home to India */
  globe(k, r) {
    const g = k.group()
    const globe = k.group()
    globe.add(k.sph(1.05, k.white))
    ;[-0.55, 0, 0.55].forEach((y) => {
      const m = k.tor(Math.sqrt(1.07 * 1.07 - y * y), 0.008, k.grey)
      m.rotation.x = Math.PI / 2
      m.position.y = y
      globe.add(m)
    })
    const ll = (lat: number, lon: number, R = 1.06) => k.v(R * Math.cos(lat) * Math.cos(lon), R * Math.sin(lat), R * Math.cos(lat) * Math.sin(lon))
    const home = ll(0.32, 1.25)
    const there = ll(-0.25 + r() * 1.05, 1.95 + r() * 1.3)
    const mid = home.clone().add(there).multiplyScalar(0.5).normalize().multiplyScalar(1.95)
    const { m: arcM, curve } = k.tube([home, mid, there], 0.022, k.red)
    globe.add(arcM)
    const pinA = k.sph(0.08, k.ink)
    pinA.position.copy(home)
    const pinB = k.sph(0.1, k.red)
    pinB.position.copy(there)
    const runner = k.sph(0.06, k.red)
    globe.add(pinA, pinB, runner)
    ;[0, 1, 2].forEach((i) => {
      const m = k.tor(1.07, 0.008, k.grey)
      m.rotation.y = (i / 3) * Math.PI
      globe.add(m)
    })
    globe.rotation.set(0.15, 0, 0)
    g.add(globe)
    const orbit = k.group()
    orbit.rotation.set(1.2, 0.3 + r() * 0.6, 0)
    orbit.add(k.tor(1.6, 0.018, k.ink))
    const sat = k.box(0.16, 0.16, 0.16, 0.04, k.red)
    sat.position.x = 1.6
    const spin = k.group()
    spin.add(sat)
    orbit.add(spin)
    g.add(orbit)
    return {
      group: g,
      tick(t) {
        globe.rotation.y = Math.sin(t * 0.3) * 0.35
        spin.rotation.z = t * 0.6
        sat.rotation.set(t, t * 1.3, 0)
        runner.position.copy(curve.getPointAt((t * 0.4) % 1))
        pinB.scale.setScalar(1 + 0.25 * s01(t * 3))
      },
    }
  },

  /** AI ethics: a network with a human checkpoint at its heart */
  neural(k, r) {
    const g = k.group()
    const layers = [3, 4, 3].map((c, li) =>
      Array.from({ length: c }).map((_, i) => k.v((li - 1) * 1.25, (i - (c - 1) / 2) * 0.62, (r() - 0.5) * 0.3)),
    )
    const edges: Array<[any, any]> = []
    for (let l = 0; l < 2; l++) layers[l].forEach((a) => layers[l + 1].forEach((b) => edges.push([a, b])))
    edges.forEach(([a, b]) => g.add(k.rod(a, b, 0.01, k.grey)))
    layers.forEach((col, li) =>
      col.forEach((p, i) => {
        const core = li === 1 && i === 1
        const s = k.sph(core ? 0.26 : 0.14, core ? k.red : li === 1 ? k.ink : k.white)
        s.position.copy(p)
        g.add(s)
      }),
    )
    const pulses = edges
      .filter(() => r() < 0.4)
      .slice(0, 6)
      .map((e, i) => {
        const s = k.sph(0.05, k.red)
        g.add(s)
        return { s, e, ph: i * 0.23 }
      })
    g.rotation.set(0.1, -0.4, 0)
    return {
      group: g,
      tick(t) {
        pulses.forEach((p) => p.s.position.lerpVectors(p.e[0], p.e[1], (t * 0.5 + p.ph) % 1))
        g.rotation.y = -0.4 + Math.sin(t * 0.35) * 0.25
      },
    }
  },

  /** services × industries: a grid with one cell moving through it */
  matrix(k, r) {
    const g = k.group()
    const n = 5
    const cells: any[] = []
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const c = k.box(0.34, 0.12, 0.34, 0.06, r() < 0.12 ? k.ink : k.white)
        c.position.set((j - 2) * 0.44, 0, (i - 2) * 0.44)
        g.add(c)
        cells.push(c)
      }
    const hot = k.box(0.36, 0.36, 0.36, 0.1, k.red)
    g.add(hot)
    const path = Array.from({ length: 6 }).map(() => [Math.floor(r() * n), Math.floor(r() * n)])
    g.rotation.set(0.7, -0.7, 0)
    return {
      group: g,
      tick(t) {
        const f = (t * 0.5) % path.length
        const i = Math.floor(f)
        const p = smooth(Math.min(1, (f - i) * 1.6))
        const a = path[i]
        const b = path[(i + 1) % path.length]
        const x = ((a[1] + (b[1] - a[1]) * p) - 2) * 0.44
        const z = ((a[0] + (b[0] - a[0]) * p) - 2) * 0.44
        hot.position.set(x, 0.24 + Math.sin(p * Math.PI) * 0.35, z)
        cells.forEach((c) => {
          const d = Math.hypot(c.position.x - x, c.position.z - z)
          c.position.y = Math.max(0, 0.18 - d * 0.25)
        })
      },
    }
  },

  /** why SanToGe: everything narrows to one clear choice */
  focus(k, r) {
    const g = k.group()
    const core = k.box(0.62, 0.62, 0.62, 0.16, k.red)
    g.add(core)
    const frames = [0, 1, 2].map((i) => {
      const f = k.tor(1, 0.035, i === 0 ? k.ink : k.white, TAU, 16)
      f.geometry.dispose()
      f.geometry = new k.THREE.TorusGeometry(1, 0.035, 16, 4)
      f.rotation.z = Math.PI / 4
      g.add(f)
      return f
    })
    g.rotation.set(0.15, -0.35 + r() * 0.2, 0)
    return {
      group: g,
      tick(t) {
        core.rotation.set(t * 0.5, t * 0.7, 0)
        frames.forEach((f, i) => {
          const p = ((t * 0.35 + i / 3) % 1)
          f.scale.setScalar(2.1 - p * 1.55)
          f.position.z = -0.6 + p * 0.6
        })
      },
    }
  },

  /** careers: a path of people spiralling upwards */
  sprout(k, r) {
    const g = k.group()
    const n = 14
    const turns = 1.6 + r() * 0.3
    const pts: any[] = []
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1)
      const a = f * turns * TAU
      const R = 1.15 - f * 0.45
      pts.push(k.v(Math.cos(a) * R, -1.35 + f * 2.6, Math.sin(a) * R))
    }
    const { m } = k.tube(pts, 0.03, k.grey)
    g.add(m)
    const stem = k.rod(k.v(0, -1.6, 0), k.v(0, 1.05, 0), 0.06, k.ink)
    g.add(stem)
    const beads = pts.map((p, i) => {
      const top = i === n - 1
      const s = k.sph(top ? 0.24 : 0.1 + (i / n) * 0.07, top ? k.red : i % 4 === 3 ? k.ink : k.white)
      s.position.copy(p)
      g.add(s)
      return { s, i }
    })
    return {
      group: g,
      tick(t) {
        g.rotation.y = t * 0.35
        const wave = (t * 1.2) % (n + 4)
        beads.forEach((b) => b.s.scale.setScalar(1 + 0.45 * Math.max(0, 1 - Math.abs(wave - b.i) / 1.5)))
      },
    }
  },

  /** blog: articles fanned like a stack of cards */
  sheets(k, r) {
    const g = k.group()
    const cards = [0, 1, 2].map((i) => {
      const c = k.group()
      c.add(k.box(1.5, 2.0, 0.05, 0.08, i === 2 ? k.white : i === 1 ? k.grey : k.ink))
      c.position.z = i * 0.14
      g.add(c)
      return c
    })
    const top = cards[2]
    const img = k.box(1.2, 0.6, 0.03, 0.05, k.grey)
    img.position.set(0, 0.55, 0.04)
    const tag = k.box(0.4, 0.12, 0.03, 0.05, k.red)
    tag.position.set(-0.4, 0.08, 0.04)
    top.add(img, tag)
    for (let i = 0; i < 4; i++) {
      const w = i === 0 ? 1.1 : 0.6 + r() * 0.5
      const l = k.box(w, i === 0 ? 0.1 : 0.06, 0.03, 0.025, i === 0 ? k.ink : k.grey)
      l.position.set(-0.6 + w / 2, -0.18 - i * 0.18, 0.04)
      top.add(l)
    }
    g.rotation.set(-0.1, -0.5, 0)
    const base = [-0.22 - r() * 0.1, 0.1 + r() * 0.08, 0]
    return {
      group: g,
      tick(t) {
        const fan = 0.6 + 0.4 * s01(t * 0.8)
        cards.forEach((c, i) => {
          c.rotation.z = base[i] * fan
          c.position.y = Math.sin(t * 0.9 + i) * 0.04
        })
      },
    }
  },

  /** tech: the stack, layer on layer */
  layers(k, r) {
    const g = k.group()
    const n = 4
    const hotI = Math.floor(r() * n)
    const slabs = Array.from({ length: n }).map((_, i) => {
      const s = k.box(1.9, 0.16, 1.9, 0.12, i === hotI ? k.red : i % 2 ? k.ink : k.white)
      g.add(s)
      return s
    })
    g.rotation.set(0.55, Math.PI / 4, 0)
    return {
      group: g,
      tick(t) {
        const gap = 0.42 + 0.12 * s01(t * 1.1)
        slabs.forEach((s, i) => {
          s.position.y = (i - (n - 1) / 2) * gap
          s.rotation.y = Math.sin(t * 0.6 + i * 0.5) * 0.08
        })
      },
    }
  },
}

/* ────────────────────────────── renderer ────────────────────────────── */

let threePromise: Promise<any> | null = null
function loadThree() {
  if (!threePromise)
    threePromise = Promise.all([
      import("three"),
      import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
      import("three/examples/jsm/environments/RoomEnvironment.js"),
    ]).then(([THREE, rb, env]: any[]) => ({ THREE, RoundedBox: rb.RoundedBoxGeometry, RoomEnvironment: env.RoomEnvironment }))
  return threePromise
}

export function Hero3D({ scene, seed }: { scene: SceneName; seed?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let disposed = false
    let cleanup = () => {}

    const start = async () => {
      const { THREE, RoundedBox, RoomEnvironment } = await loadThree()
      if (disposed) return
      const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches

      let renderer: any
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
      } catch {
        return
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 0.95
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      el.appendChild(renderer.domElement)

      const sc = new THREE.Scene()
      const pmrem = new THREE.PMREMGenerator(renderer)
      const envTex = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture
      sc.environment = envTex
      pmrem.dispose()

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
      camera.position.set(0, 0.6, 8.6)
      camera.lookAt(0, -0.05, 0)

      const key = new THREE.DirectionalLight(0xffffff, 1.6)
      key.position.set(2.5, 5, 3.5)
      key.castShadow = true
      key.shadow.mapSize.set(1024, 1024)
      key.shadow.camera.left = -3
      key.shadow.camera.right = 3
      key.shadow.camera.top = 3
      key.shadow.camera.bottom = -3
      key.shadow.radius = 6
      key.shadow.bias = -0.0005
      sc.add(key)
      sc.add(new THREE.HemisphereLight(0xffffff, 0xe9e4dc, 0.6))
      const rim = new THREE.DirectionalLight(0xffe2e2, 0.6)
      rim.position.set(-4, 2, -3)
      sc.add(rim)

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ color: 0x111111, opacity: 0.12 }))
      floor.rotation.x = -Math.PI / 2
      floor.position.y = -1.75
      floor.receiveShadow = true
      sc.add(floor)

      const kit = makeKit(THREE, RoundedBox)
      const built = BUILD[scene](kit, rng(`${scene}:${seed ?? ""}`))
      const pivot = new THREE.Group()
      pivot.add(built.group)
      sc.add(pivot)

      const resize = () => {
        const w = el.clientWidth
        const h = el.clientHeight
        if (!w || !h) return
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }
      resize()
      const ro = new ResizeObserver(resize)
      ro.observe(el)

      let tx = 0
      let ty = 0
      let px = 0
      let py = 0
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
        ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
      }
      if (FINE && !RM) window.addEventListener("pointermove", onMove, { passive: true })

      let visible = true
      const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting))
      io.observe(el)

      const t0 = performance.now()
      let last = t0
      let raf = 0
      const draw = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        const t = Math.max(0, (now - t0) / 1000)
        built.tick(t)
        const k = 1 - Math.exp(-dt * 3)
        px += (tx - px) * k
        py += (ty - py) * k
        pivot.rotation.y = px * 0.28
        pivot.rotation.x = py * 0.14
        pivot.position.y = Math.sin(t * 0.8) * 0.05
        renderer.render(sc, camera)
      }
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop)
        if (!visible || document.hidden) {
          last = now
          return
        }
        draw(now)
      }
      if (RM) {
        built.tick(2.2)
        renderer.render(sc, camera)
      } else {
        raf = requestAnimationFrame(loop)
      }
      setReady(true)

      cleanup = () => {
        cancelAnimationFrame(raf)
        io.disconnect()
        ro.disconnect()
        window.removeEventListener("pointermove", onMove)
        sc.traverse((o: any) => {
          o.geometry?.dispose?.()
        })
        ;[kit.red, kit.white, kit.ink, kit.grey].forEach((m) => m.dispose())
        envTex.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    }

    // load only when the hero is about to be seen
    const gate = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return
        gate.disconnect()
        // let the page paint and take input before building the 3D scene
        if (window.requestIdleCallback) window.requestIdleCallback(() => void (disposed || start()), { timeout: 1200 })
        else window.setTimeout(() => void (disposed || start()), 200)
      },
      { rootMargin: "200px" },
    )
    gate.observe(el)

    return () => {
      disposed = true
      gate.disconnect()
      cleanup()
    }
  }, [scene, seed])

  return <div ref={host} className={`h3d ${ready ? "is-ready" : ""}`} aria-hidden="true" />
}
