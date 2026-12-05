import { useState, useEffect } from "react"

export function useRankLookup(username, apiBase) {
  const [result, setResult] = useState(null)


  useEffect(() => {
    let ignore = false

    if (!username) return

    async function searchLeaderBoard() {
      try {
        const response = await fetch(`${apiBase}/api/leaderboard/rank/${encodeURIComponent(username)}`)

        if (!response.ok) {
          if (response.status === 404) {
            setResult({
              forUsername: username,
              found: false,
              rank: null,
              score: null,
              total: null,
              claimed: null,
              inTop100: null,
              error: null
            })
            return
          }

          const data = await response.json()
          if (ignore) return

          setResult({
            forUsername: username,
            found: null,
            rank: null,
            score: null,
            total: null,
            claimed: null,
            inTop100: null,
            error: data.error || "Failed to look up rank"
          })
          return
        }

        const data = await response.json()
        if (ignore) return
        setResult({
          forUsername: username,
          found: true,
          rank: data.rank,
          score: data.score,
          total: data.total,
          claimed: data.claimed,
          inTop100: data.inTop100,
          error: null
        })
      } catch (err) {
        if (ignore) return
        setResult({
          forUsername: username,
          found: false,
          rank: null,
          score: null,
          total: null,
          claimed: null,
          inTop100: null,
          error: err.message || "Failed to look up rank"
        })
      }
    }


    searchLeaderBoard()
    return () => {
      ignore = true
    }
  }, [username, apiBase])
  const isCurrentResult = result !== null && result.forUsername === username

  return {
    forUsername: username,
    found:  isCurrentResult ? result.found : null,
    rank:  isCurrentResult ? result.rank : null,
    score:  isCurrentResult ? result.score : null,
    total:  isCurrentResult ? result.total : null,
    claimed:  isCurrentResult ? result.claimed : null,
    inTop100:  isCurrentResult ? result.inTop100 : null,
    error:  isCurrentResult ? result.error : null,
    loading:  Boolean(username) && !isCurrentResult
  }
}
