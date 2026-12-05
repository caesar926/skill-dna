import { useEffect, useState } from "react"

export function useLeaderboard(apiBase) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    async function loadLeaderboard() {
      try {
        const response = await fetch(`${apiBase}/api/leaderboard`)
        if (!response.ok) {
          const data = await response.json()
          if (ignore) return
          setResult({
            entries: [],
            total: null,
            error: data.error || "Failed to load the leaderboard"
          })
          return
        }

        const data = await response.json()
        if (ignore) return
        setResult({
          entries: data.entries,
          total: data.total,
          error: null
        })
      } catch (err) {
        if (ignore) return
        setResult({
          entries: [],
          total: null,
          error: err.message || 'Failed to load the leaderboard',
        })
      }
    }

    loadLeaderboard()
    return () => {
      ignore = true
    }
  }, [apiBase])

  return {
    entries: result?.entries ?? [],
    total: result?.total ?? null,
    error: result?.error ?? null,
    loading: result === null
  }
}