"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

/**
 * The brand loader stays up for at least 2.3 s on every full page load, although
 * inner pages are readable almost at once. Inner pages show it only on a visitor's
 * first page: coming from another page of the site, or after a refresh, it is hidden
 * before the first paint. The homepage does not use this file and is unaffected.
 */
const SKIP_LOADER = `(function(){try{
var k="stg-seen",s=sessionStorage.getItem(k)||(document.referrer&&new URL(document.referrer).host===location.host);
sessionStorage.setItem(k,"1");
if(!s)return;
var l=document.getElementById("stg-loader");
if(l){l.style.transition="none";l.classList.add("done")}
document.documentElement.classList.remove("stg-loading")
}catch(e){}})()`

const MENU = ["/services", "/solutions", "/hire-developers", "/pricing", "/case-studies", "/cost-estimator", "/about", "/contact"]

/** The same-site path a link leads to, or null when a click on it would not change page. */
function target(e: Event) {
  const a = (e.target as Element | null)?.closest?.("a")
  if (!a || a.origin !== location.origin || (a.target && a.target !== "_self") || a.hasAttribute("download")) return null
  if (a.pathname === location.pathname || /\.\w+$/.test(a.pathname)) return null
  return a.pathname + a.search
}

export default function FastPages() {
  const router = useRouter()
  const [going, setGoing] = useState(false)

  useEffect(() => {
    const warmed = new Set<string>()
    const warm = (href: string | null) => {
      if (!href || warmed.has(href)) return
      warmed.add(href)
      router.prefetch(href)
    }
    // fetch the next page while the pointer is on its way to the click
    const onIntent = (e: Event) => warm(target(e))

    // answer a click at once when the next page still has to arrive
    let timer = 0
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !target(e)) return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setGoing(true), 120)
    }
    // the browser may restore this page from its cache with the bar still showing
    const onShow = () => setGoing(false)

    document.addEventListener("pointerover", onIntent, { passive: true })
    document.addEventListener("touchstart", onIntent, { passive: true })
    document.addEventListener("focusin", onIntent)
    document.addEventListener("click", onClick)
    window.addEventListener("pageshow", onShow)

    // the phone menu uses buttons, which Next does not prefetch
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    const menu = window.innerWidth < 1024 && !saveData ? window.setTimeout(() => MENU.forEach(warm), 1500) : 0

    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(menu)
      document.removeEventListener("pointerover", onIntent)
      document.removeEventListener("touchstart", onIntent)
      document.removeEventListener("focusin", onIntent)
      document.removeEventListener("click", onClick)
      window.removeEventListener("pageshow", onShow)
    }
  }, [router])

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_LOADER }} />
      {going && <div className="sg-going" role="progressbar" aria-label="Loading page" />}
    </>
  )
}
