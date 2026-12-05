import { useState } from "react"
import { Link } from "react-router-dom"

import { useLeaderboard } from "../hooks/useLeaderboard"
import { useRankLookup } from "../hooks/useRankLookup"

export default function LeaderboardPage({ apiBase }) {

  const [input, setInput] = useState("")
  const [submitted, setSubmitted] = useState(null)
  const [validationError, setValidationError] = useState(null)

  const {
    entries,
    total,
    error: leaderboardError,
    loading: leaderboardLoading
  } = useLeaderboard(apiBase)

  
  const {
    found,
    rank,
    score,
    total: rankTotal,
    claimed,
    inTop100,
    error: rankError,
    loading: rankLoading
  } = useRankLookup(submitted, apiBase)



  function validateUsername(username) {
    const pattern = /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/

    if (username.length < 1 || username.length > 39) {
      return "Username must be between 1 and 39 characters"
    }

    if (!pattern.test(username)) {
      return "Invalid GitHub username"
    }

    return null
  }


  function handleInputChange(e) {
    setInput(e.target.value)
    setSubmitted(null)
    setValidationError(null)
  }


  function handleSubmit(e) {
    e.preventDefault()

    const username = input.trim()
    const error = validateUsername(username)

    if (error) {
      setValidationError(error)
      return
    }

    setValidationError(null)
    setSubmitted(username)
  }


  function isSearchedUser(username) {
    return submitted &&
      username.toLowerCase() === submitted.toLowerCase()
  }


  return (
    <main className="leaderboard-page">

      <header className="leaderboard-header">
        <h1>Developer Leaderboard</h1>

        {!leaderboardLoading && !leaderboardError && (
          <p>
            {total} total developers
          </p>
        )}
      </header>


      <form onSubmit={handleSubmit} className="leaderboard-search">

        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Search a GitHub username..."
        />

        <button type="submit">
          Search
        </button>

      </form>


      <section className="rank-search-results">

        {validationError && (
          <p className="error-message">
            {validationError}
          </p>
        )}

        {!validationError && submitted && rankLoading && (
          <p>Looking up...</p>
        )}

        {!validationError && submitted && !rankLoading && rankError && (
          <p className="error-message">
            {rankError}
          </p>
        )}

        {!validationError && submitted && !rankLoading && !rankError && found === false && (
          <p>
            No GitHub user found with that name.
          </p>
        )}

        {!validationError && submitted && !rankLoading && !rankError && found === true && (

          <div className="rank-result-card">

            <h2>
              #{rank} of {rankTotal}
            </h2>

            <p>
              Score: {score}
            </p>

            <span className={claimed ? "claimed-badge" : "unclaimed-badge"}>
              {claimed ? "Claimed" : "Unclaimed"}
            </span>

            {inTop100 && (
              <p>This developer is in the top 100!</p>
            )}

            <Link to={`/u/${encodeURIComponent(submitted)}`}>
              View profile
            </Link>

          </div>

        )}

      </section>

      <section className="leaderboard-list">

        <h2>Top Developers</h2>

        {leaderboardLoading && (
          <div className="leaderboard-skeleton">
            Loading leaderboard...
          </div>
        )}

        {!leaderboardLoading && leaderboardError && (
          <div className="error-state-card">
            {leaderboardError}
          </div>
        )}

        {!leaderboardLoading && !leaderboardError && entries.length === 0 && (
          <p>No developers on the leaderboard yet.</p>
        )}

        {!leaderboardLoading && !leaderboardError && entries.length > 0 && (

          <div className="leaderboard-entries">

            {entries.map((entry, index) => (

              <Link
                key={entry.username}
                to={`/u/${encodeURIComponent(entry.username)}`}
                className={`leaderboard-row ${
                  isSearchedUser(entry.username) ? "highlighted" : ""
                }`}
              >

                <span className="leaderboard-rank">
                  #{index + 1}
                </span>

                <img
                  src={entry.avatar_url}
                  alt={`${entry.username}'s avatar`}
                />

                <span className="leaderboard-username">
                  {entry.username}
                </span>

                <span className="leaderboard-score">
                  {entry.final_score}
                </span>

                <span className={entry.claimed ? "claimed-badge" : "unclaimed-badge"}>
                  {entry.claimed ? "Claimed" : "Unclaimed"}
                </span>

              </Link>

            ))}

          </div>

        )}

      </section>

    </main>
  )
}