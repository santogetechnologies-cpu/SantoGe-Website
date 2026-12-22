"use client"

import { useEffect } from "react"

/**
 * Next renders nested 404 pages in the browser, where the brand loader's inline
 * script does not run, so the loader would cover the page for good. Close it here.
 */
export default function DismissLoader() {
  useEffect(() => {
    document.getElementById("stg-loader")?.classList.add("done")
    document.documentElement.classList.remove("stg-loading")
  }, [])
  return null
}
