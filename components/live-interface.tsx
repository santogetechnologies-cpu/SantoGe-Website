"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import {
  BarChart3,
  Bell,
  Bot,
  Box,
  CheckCircle2,
  CircleDot,
  Clock3,
  Cpu,
  FileText,
  GitBranch,
  LayoutDashboard,
  Loader2,
  Lock,
  Search,
  Send,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react"
import { TechLogo } from "@/components/tech-logo"
import type { TechSlug } from "@/lib/tech-logos"
import type { InterfaceKind } from "@/lib/page-theme"
export type { InterfaceKind }

const META: Record<
  InterfaceKind,
  { app: string; path: string; title: string; sub: string; logos: TechSlug[]; nav: React.ElementType[] }
> = {
  analytics: {
    app: "Insights",
    path: "dashboard/revenue",
    title: "Revenue & operations",
    sub: "Live · all regions",
    logos: ["postgresql", "stripe", "hubspot", "googlecloud"],
    nav: [LayoutDashboard, BarChart3, Users, Settings],
  },
  ai: {
    app: "Copilot",
    path: "assistant/knowledge",
    title: "AI knowledge assistant",
    sub: "Private RAG · zero retention",
    logos: ["anthropic", "langchain", "huggingface", "postgresql"],
    nav: [Bot, FileText, Search, Settings],
  },
  commerce: {
    app: "Commerce",
    path: "orders/live",
    title: "Commerce command centre",
    sub: "Orders · inventory · payments",
    logos: ["shopify", "stripe", "paypal", "odoo"],
    nav: [ShoppingBag, Box, BarChart3, Settings],
  },
  devops: {
    app: "Release",
    path: "pipelines/main",
    title: "Release pipeline · main",
    sub: "Zero-downtime deploys",
    logos: ["github", "githubactions", "docker", "kubernetes"],
    nav: [GitBranch, Cpu, Bell, Settings],
  },
  compliance: {
    app: "Trust",
    path: "security/posture",
    title: "Security posture",
    sub: "Continuous control monitoring",
    logos: ["cloudflare", "terraform", "sentry", "grafana"],
    nav: [ShieldCheck, Lock, FileText, Settings],
  },
  sprint: {
    app: "Delivery",
    path: "board/sprint-14",
    title: "Sprint 14 · delivery board",
    sub: "Dedicated pod · 6 engineers",
    logos: ["jira", "github", "figma", "sentry"],
    nav: [LayoutDashboard, GitBranch, Users, Settings],
  },
}

/** advances once per interval while on screen; frozen for reduced-motion users */
function useTicker(ms = 1700) {
  const ref = useRef<HTMLDivElement>(null)
  const [t, setT] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    let id: number | undefined
    const start = () => {
      if (id === undefined) id = window.setInterval(() => setT((v) => v + 1), ms)
    }
    const stop = () => {
      if (id !== undefined) window.clearInterval(id)
      id = undefined
    }
    const obs = new IntersectionObserver((e) => (e.some((x) => x.isIntersecting) ? start() : stop()), { threshold: 0.15 })
    obs.observe(el)
    return () => {
      obs.disconnect()
      stop()
    }
  }, [ms])
  return { ref, t }
}

/** deterministic pseudo-noise so SSR and first client render match */
function wave(i: number) {
  return Math.sin(i * 0.9) * 0.5 + Math.sin(i * 0.37 + 1.3) * 0.35 + Math.sin(i * 2.1) * 0.15
}

const fmt = (n: number) => n.toLocaleString("en-US")

/* ─────────────────────────── variants ─────────────────────────── */

function AnalyticsView({ t, symbol }: { t: number; symbol: string }) {
  const pts = Array.from({ length: 26 }, (_, i) => 54 + wave(i + t) * 26 + (i + t) * 0.6)
  const max = Math.max(...pts)
  const min = Math.min(...pts)
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * 300, 92 - ((v - min) / (max - min || 1)) * 78])
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
  const revenue = 184_200 + t * 1370
  const users = 12_480 + t * 23
  const conv = (3.8 + (t % 7) * 0.04).toFixed(2)
  const [lx, ly] = xy[xy.length - 1]
  return (
    <div className="li-stack">
      <div className="li-kpis">
        {[
          { k: "Revenue (MTD)", v: `${symbol}${fmt(revenue)}`, d: "+12.4%" },
          { k: "Active users", v: fmt(users), d: "+8.1%" },
          { k: "Conversion", v: `${conv}%`, d: "+0.6pt" },
        ].map((m) => (
          <div key={m.k} className="li-kpi">
            <span>{m.k}</span>
            <strong className="sg-tabular">{m.v}</strong>
            <em>{m.d}</em>
          </div>
        ))}
      </div>
      <div className="li-card">
        <div className="li-card-head">
          <span>Revenue trend</span>
          <span className="li-legend">
            <i /> This month
          </span>
        </div>
        <svg viewBox="0 0 300 100" className="li-chart" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="li-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.28 }} />
              <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          {[25, 50, 75].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(17,17,17,0.06)" strokeDasharray="3 4" />
          ))}
          <path d={`${line} L300 100 L0 100 Z`} fill="url(#li-area)" />
          <path d={line} fill="none" style={{ stroke: "var(--accent)" }} strokeWidth="2.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <circle cx={lx} cy={ly} r="3.5" style={{ fill: "var(--accent)" }} />
          <circle cx={lx} cy={ly} r="8" style={{ fill: "var(--accent)" }} opacity="0.2" className="li-pulse" />
        </svg>
      </div>
      <div className="li-rows">
        {[
          ["North America", 42 + (t % 5)],
          ["United Kingdom", 31 - (t % 3)],
          ["Middle East", 18 + (t % 4)],
        ].map(([r, p]) => (
          <div key={r as string} className="li-row">
            <span>{r}</span>
            <span className="li-bar">
              <i style={{ width: `${p}%` }} />
            </span>
            <b className="sg-tabular">{p}%</b>
          </div>
        ))}
      </div>
    </div>
  )
}

const QA = [
  {
    q: "Which enterprise contracts renew this quarter?",
    a: "Seven enterprise contracts renew before 30 June. Three carry auto-renew clauses and two include price-review terms worth flagging to finance.",
    src: ["Contracts.pdf", "CRM · accounts", "PostgreSQL · billing"],
  },
  {
    q: "Summarise last week's support escalations.",
    a: "Escalations fell 18% week on week. Most related to SSO set-up; a fix shipped Tuesday and no new tickets have been raised since.",
    src: ["Zendesk export", "Release notes", "Runbook.md"],
  },
  {
    q: "What is our current stock risk in the north warehouse?",
    a: "Two SKUs fall below safety stock within 9 days at current velocity. A replenishment order is suggested for both.",
    src: ["ERP · inventory", "Forecast model", "Supplier SLA"],
  },
]

function AiView({ t }: { t: number }) {
  const cycle = 9
  const qa = QA[Math.floor(t / cycle) % QA.length]
  const step = t % cycle
  const shown = step <= 1 ? 0 : Math.min(qa.a.length, Math.round(((step - 1) / 5) * qa.a.length))
  const typing = step === 1 || (shown > 0 && shown < qa.a.length)
  return (
    <div className="li-stack">
      <div className="li-chat">
        <div className="li-msg li-user">{qa.q}</div>
        <div className="li-msg li-bot">
          <span className="li-bot-icon">
            <Sparkles className="w-3 h-3" />
          </span>
          <div className="min-w-0">
            {shown === 0 ? (
              <span className="li-dots">
                <i />
                <i />
                <i />
              </span>
            ) : (
              <p>
                {qa.a.slice(0, shown)}
                {typing && <span className="li-caret" />}
              </p>
            )}
            {!typing && shown > 0 && (
              <div className="li-sources">
                {qa.src.map((s) => (
                  <span key={s}>
                    <FileText className="w-3 h-3" /> {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="li-input">
        <span>Ask about your contracts, tickets or stock…</span>
        <span className="li-send">
          <Send className="w-3.5 h-3.5" />
        </span>
      </div>
      <div className="li-meta">
        <span>
          <Lock className="w-3 h-3" /> Private VPC
        </span>
        <span>
          <Clock3 className="w-3 h-3" /> {780 + ((t * 37) % 160)} ms
        </span>
        <span>
          <CheckCircle2 className="w-3 h-3" /> Cited answers
        </span>
      </div>
    </div>
  )
}

const ITEMS = ["Linen overshirt", "Ceramic pour-over", "Trail runner GTX", "Wool throw", "Desk lamp Pro", "Travel kit"]
const PAY: TechSlug[] = ["stripe", "paypal", "shopify"]

function CommerceView({ t, symbol }: { t: number; symbol: string }) {
  const orders = Array.from({ length: 4 }, (_, k) => {
    const n = t - k
    const amt = 38 + ((Math.abs(n) * 53) % 210)
    return { id: 10482 + n, item: ITEMS[Math.abs(n) % ITEMS.length], amt, pay: PAY[Math.abs(n) % PAY.length], fresh: k === 0 && t > 0, status: k < 1 ? "Paid" : k < 3 ? "Packed" : "Shipped" }
  })
  return (
    <div className="li-stack">
      <div className="li-kpis">
        {[
          { k: "Today", v: `${symbol}${fmt(24_310 + t * 117)}`, d: "+9.2%" },
          { k: "Orders", v: fmt(412 + t), d: "+31" },
          { k: "Stock sync", v: "Live", d: "ERP" },
        ].map((m) => (
          <div key={m.k} className="li-kpi">
            <span>{m.k}</span>
            <strong className="sg-tabular">{m.v}</strong>
            <em>{m.d}</em>
          </div>
        ))}
      </div>
      <div className="li-card li-card-flush">
        <div className="li-card-head px-3 pt-3">
          <span>Live orders</span>
          <span className="li-live-dot">streaming</span>
        </div>
        <ul className="li-orders">
          {orders.map((o) => (
            <li key={o.id} className={o.fresh ? "is-new" : ""}>
              <TechLogo slug={o.pay} size={16} />
              <span className="li-order-main">
                <b>#{o.id}</b> {o.item}
              </span>
              <span className="sg-tabular li-amt">
                {symbol}
                {o.amt}.00
              </span>
              <span className={`li-chip ${o.status === "Paid" ? "is-accent" : ""}`}>{o.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const STAGES = ["Build", "Unit tests", "E2E (Playwright)", "Security scan", "Deploy"]
const LOGS = [
  "✓ Compiled 312 modules in 8.4s",
  "✓ 1,284 unit tests passed",
  "✓ 96 end-to-end journeys green",
  "✓ No critical CVEs · SBOM signed",
  "→ Rolling update 3/3 pods healthy",
  "✓ Canary at 100% · p95 182ms",
  "✓ Lighthouse 98 · CLS 0.01",
]

function DevopsView({ t }: { t: number }) {
  const active = t % (STAGES.length + 2)
  const logs = Array.from({ length: 4 }, (_, k) => LOGS[(t + k) % LOGS.length])
  return (
    <div className="li-stack">
      <div className="li-stages">
        {STAGES.map((s, i) => {
          const state = i < active ? "done" : i === active ? "run" : "wait"
          return (
            <div key={s} className={`li-stage is-${state}`}>
              {state === "done" ? <CheckCircle2 className="w-3.5 h-3.5" /> : state === "run" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CircleDot className="w-3.5 h-3.5" />}
              <span>{s}</span>
            </div>
          )
        })}
      </div>
      <div className="li-term" aria-hidden="true">
        {logs.map((l, i) => (
          <div key={`${t}-${i}`} className={i === 3 ? "is-new" : ""}>
            <span className="li-term-time">{`12:${String(10 + ((t + i) % 50)).padStart(2, "0")}`}</span> {l}
          </div>
        ))}
      </div>
      <div className="li-kpis">
        {[
          { k: "Deploys today", v: String(11 + Math.floor(t / 7)), d: "0 failed" },
          { k: "Lead time", v: "42 min", d: "−18%" },
          { k: "Uptime", v: "99.98%", d: "30 days" },
        ].map((m) => (
          <div key={m.k} className="li-kpi">
            <span>{m.k}</span>
            <strong className="sg-tabular">{m.v}</strong>
            <em>{m.d}</em>
          </div>
        ))}
      </div>
    </div>
  )
}

function ComplianceView({ t, region }: { t: number; region: string }) {
  const controls = ["MFA enforced for all users", "AES-256 encryption at rest", `Data residency · ${region}`, "Immutable audit logging", "Daily encrypted backups"]
  const passed = Math.min(controls.length, (t % (controls.length + 3)) + 1)
  const score = 86 + Math.round((passed / controls.length) * 12)
  const C = 2 * Math.PI * 30
  return (
    <div className="li-stack">
      <div className="li-posture">
        <svg viewBox="0 0 76 76" width="76" height="76" aria-hidden="true">
          <circle cx="38" cy="38" r="30" fill="none" stroke="rgba(17,17,17,0.08)" strokeWidth="7" />
          <circle
            cx="38"
            cy="38"
            r="30"
            fill="none"
            style={{ stroke: "var(--accent)", transition: "stroke-dashoffset 0.8s ease" }}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - score / 100)}
            transform="rotate(-90 38 38)"
          />
          <text x="38" y="43" textAnchor="middle" fontSize="17" fontWeight="800" fill="#14141a">
            {score}
          </text>
        </svg>
        <div>
          <strong>Posture score</strong>
          <span>
            {passed}/{controls.length} controls passing · SOC 2 · GDPR
          </span>
        </div>
      </div>
      <ul className="li-checks">
        {controls.map((c, i) => (
          <li key={c} className={i < passed ? "is-ok" : ""}>
            {i < passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{c}</span>
            <em>{i < passed ? "Passed" : "Checking"}</em>
          </li>
        ))}
      </ul>
    </div>
  )
}

const TICKETS = [
  { id: "SG-214", t: "SSO with Azure AD", who: "AK" },
  { id: "SG-219", t: "Invoice PDF export", who: "RN" },
  { id: "SG-221", t: "RAG source citations", who: "MS" },
  { id: "SG-226", t: "Inventory webhooks", who: "JP" },
  { id: "SG-230", t: "Audit log viewer", who: "DV" },
]

function SprintView({ t }: { t: number }) {
  const cols = ["In progress", "Review", "Shipped"] as const
  const placed = TICKETS.map((tk, i) => ({ ...tk, col: (i + t) % 3 }))
  return (
    <div className="li-stack">
      <div className="li-board">
        {cols.map((c, ci) => (
          <div key={c} className="li-col">
            <div className="li-col-head">
              <span>{c}</span>
              <b>{placed.filter((p) => p.col === ci).length}</b>
            </div>
            {placed
              .filter((p) => p.col === ci)
              .map((p) => (
                <div key={p.id} className={`li-ticket ${ci === 2 ? "is-done" : ""}`}>
                  <span className="li-ticket-id">{p.id}</span>
                  <span className="li-ticket-title">{p.t}</span>
                  <span className="li-avatar">{p.who}</span>
                </div>
              ))}
          </div>
        ))}
      </div>
      <div className="li-meta">
        <span>
          <Users className="w-3 h-3" /> 6 engineers online
        </span>
        <span>
          <BarChart3 className="w-3 h-3" /> Velocity {42 + (t % 4)} pts
        </span>
        <span>
          <GitBranch className="w-3 h-3" /> {18 + t} PRs merged
        </span>
      </div>
    </div>
  )
}

/* ─────────────────────────── window ─────────────────────────── */

export default function LiveInterface({
  kind = "analytics",
  symbol = "$",
  region = "EU / UK",
  brand = "yourcompany",
  className = "",
}: {
  kind?: InterfaceKind
  symbol?: string
  region?: string
  /** placeholder client domain label */
  brand?: string
  className?: string
}) {
  const { ref, t } = useTicker()
  const m = META[kind]
  return (
    <div ref={ref} className={`li-window ${className}`} role="img" aria-label={`Example ${m.title} interface built by SantoGe`}>
      <div className="li-chrome">
        <span className="li-lights">
          <i />
          <i />
          <i />
        </span>
        <span className="li-url">
          <Lock className="w-3 h-3" />
          app.{brand}.com/{m.path}
        </span>
        <span className="li-live">
          <i /> Live
        </span>
      </div>
      <div className="li-body">
        <aside className="li-side" aria-hidden="true">
          <span className="li-mark">{m.app.charAt(0)}</span>
          {m.nav.map((Icon, i) => (
            <span key={i} className={`li-nav ${i === 0 ? "is-active" : ""}`}>
              <Icon className="w-4 h-4" />
            </span>
          ))}
        </aside>
        <div className="li-main">
          <div className="li-head">
            <div className="min-w-0">
              <strong>{m.title}</strong>
              <span>{m.sub}</span>
            </div>
            <span className="li-avatars" aria-hidden="true">
              <i>AK</i>
              <i>RN</i>
              <i>+4</i>
            </span>
          </div>
          {kind === "analytics" && <AnalyticsView t={t} symbol={symbol} />}
          {kind === "ai" && <AiView t={t} />}
          {kind === "commerce" && <CommerceView t={t} symbol={symbol} />}
          {kind === "devops" && <DevopsView t={t} />}
          {kind === "compliance" && <ComplianceView t={t} region={region} />}
          {kind === "sprint" && <SprintView t={t} />}
        </div>
      </div>
      <div className="li-foot">
        <span>Connected</span>
        <span className="li-logos">
          {m.logos.map((s) => (
            <TechLogo key={s} slug={s} size={15} />
          ))}
        </span>
      </div>
    </div>
  )
}
