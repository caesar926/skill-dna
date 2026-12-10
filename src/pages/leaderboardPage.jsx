import { useState } from "react"
import { Link } from "react-router-dom"

import { SiteHeader } from "../components/SiteHeader"
import { useLeaderboard } from "../hooks/useLeaderboard"
import { useRankLookup } from "../hooks/useRankLookup"
import "./leaderboardPage.css"

const MEDAL_LABELS = { 1: "Champion", 2: "Runner-up", 3: "Third place" }

function validateUsername(username) {
  const pattern = /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/
  if (username.length < 1 || username.length > 39) {
    return "Username must be between 1 and 39 characters"
  }
  if (!pattern.test(username)) return "Invalid GitHub username"
  return null
}

function formatNumber(value) {
  return typeof value === "number" ? value.toLocaleString("en-US") : value
}

function cardLabel(username, rank, score, claimed) {
  return `${username}, rank ${rank}, score ${score}, ${claimed ? "claimed" : "unclaimed"}`
}

function Avatar({ username, avatarUrl, eager }) {
  return (
    <img
      className="lb-avatar"
      src={avatarUrl || `https://github.com/${username}.png`}
      alt=""
      loading={eager ? "eager" : "lazy"}
    />
  )
}

function Status({ claimed }) {
  return (
    <span className={`lb-status${claimed ? " is-claimed" : ""}`}>
      <i aria-hidden="true"></i>
      {claimed ? "CLAIMED" : "UNCLAIMED"}
    </span>
  )
}

function PodiumCard({ username, rank, avatarUrl, score, claimed, highlighted }) {
  return (
    <Link
      to={`/u/${encodeURIComponent(username)}`}
      className={`lb-podium-card${highlighted ? " is-highlighted" : ""}`}
      data-rank={rank}
      aria-label={cardLabel(username, rank, score, claimed)}
    >
      <span className="lb-podium-rank">#{rank}</span>
      <span className="lb-podium-label">{MEDAL_LABELS[rank]}</span>
      <Avatar username={username} avatarUrl={avatarUrl} eager />
      <span className="lb-podium-name">{username}</span>
      <Status claimed={claimed} />
      <span className="lb-podium-bottom">
        <span>DEV SCORE</span>
        <strong>{formatNumber(score)}</strong>
      </span>
    </Link>
  )
}

function RankRow({ username, rank, avatarUrl, score, claimed, highlighted, topScore }) {
  const percent = topScore > 0 ? Math.max(4, Math.min(100, Math.round((score / topScore) * 100))) : 4
  return (
    <Link
      to={`/u/${encodeURIComponent(username)}`}
      className={`lb-row${highlighted ? " is-highlighted" : ""}`}
      aria-label={cardLabel(username, rank, score, claimed)}
    >
      <span className="lb-row-rank">{rank}</span>
      <Avatar username={username} avatarUrl={avatarUrl} />
      <span className="lb-row-who">
        <span className="lb-row-name">{username}</span>
        <Status claimed={claimed} />
      </span>
      <span className="lb-row-bar" aria-hidden="true">
        <span style={{ width: `${percent}%` }}></span>
      </span>
      <strong className="lb-row-score">{formatNumber(score)}</strong>
    </Link>
  )
}

function ResultCard({ username, rank, score, claimed }) {
  return (
    <Link
      to={`/u/${encodeURIComponent(username)}`}
      className="lb-result-card"
      aria-label={cardLabel(username, rank, score, claimed)}
    >
      <Avatar username={username} eager />
      <span className="lb-row-who">
        <span className="lb-result-name">{username}</span>
        <Status claimed={claimed} />
      </span>
      <span className="lb-result-rank">
        <strong>#{formatNumber(rank)}</strong>
        <span>DEV {formatNumber(score)}</span>
      </span>
    </Link>
  )
}

export default function LeaderboardPage({ apiBase, isLoggedIn }) {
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

  const isSearchedUser = (username) =>
    Boolean(submitted) && username.toLowerCase() === submitted.toLowerCase()

  const showLookup = !validationError && submitted
  const podium = entries.slice(0, 3)
  const rest = entries.slice(3)
  const topScore = entries[0]?.score ?? 0
  const hasEntries = !leaderboardLoading && !leaderboardError && entries.length > 0

  return (
    <main className="skill-home lb-page">
      <SiteHeader apiBase={apiBase} isLoggedIn={isLoggedIn} />

      <section className="lb-hero" aria-labelledby="lb-title">
        <div className="lb-hero-inner">
          {total !== null && (
            <p className="lb-total">
              <i aria-hidden="true"></i>
              {formatNumber(total)} DEVELOPERS RANKED
            </p>
          )}

          <h1 id="lb-title">Leaderboard</h1>

          <form className="skill-home-search lb-search" onSubmit={handleSubmit} role="search">
            <input
              type="text"
              aria-label="GitHub username"
              placeholder="Find a developer's rank"
              value={input}
              onChange={handleInputChange}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit">Search</button>
          </form>

          <div className="lb-lookup" aria-live="polite">
            {validationError && <p className="lb-msg is-error">{validationError}</p>}
            {showLookup && rankLoading && <p className="lb-msg">Looking up…</p>}
            {showLookup && !rankLoading && rankError && (
              <p className="lb-msg is-error">{rankError}</p>
            )}
            {showLookup && !rankLoading && !rankError && found === false && (
              <p className="lb-msg">No GitHub user found with that name.</p>
            )}
            {showLookup && !rankLoading && !rankError && found === true && (
              <div className="lb-result">
                <ResultCard username={submitted} rank={rank} score={score} claimed={claimed} />
                <p className="lb-msg">
                  Ranked #{formatNumber(rank)} of {formatNumber(rankTotal)}
                  {inTop100 ? " · in the top 100" : ""}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="skill-home-discover lb-list" aria-labelledby="lb-list-title">
        <div className="lb-list-inner">
          <div className="lb-list-head">
            <h2 id="lb-list-title">Skill DNA's Top 100</h2>
            <span>RANKED BY DEV SCORE</span>
          </div>

          {leaderboardLoading && (
            <div aria-busy="true" aria-label="Loading leaderboard">
              <div className="lb-podium">
                {[2, 1, 3].map((slot) => (
                  <div className="lb-podium-card lb-skeleton" data-rank={slot} key={slot} />
                ))}
              </div>
              <div className="lb-rows">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div className="lb-row lb-skeleton" key={i} />
                ))}
              </div>
            </div>
          )}

          {!leaderboardLoading && leaderboardError && (
            <div className="lb-state">{leaderboardError}</div>
          )}

          {!leaderboardLoading && !leaderboardError && entries.length === 0 && (
            <div className="lb-state">No developers on the leaderboard yet.</div>
          )}

          {hasEntries && (
            <>
              <div className="lb-podium">
                {podium.map((entry) => (
                  <PodiumCard
                    key={entry.username}
                    username={entry.username}
                    rank={entry.rank}
                    avatarUrl={entry.avatarUrl}
                    score={entry.score}
                    claimed={entry.claimed}
                    highlighted={isSearchedUser(entry.username)}
                  />
                ))}
              </div>

              {rest.length > 0 && (
                <ol className="lb-rows">
                  {rest.map((entry) => (
                    <li key={entry.username}>
                      <RankRow
                        username={entry.username}
                        rank={entry.rank}
                        avatarUrl={entry.avatarUrl}
                        score={entry.score}
                        claimed={entry.claimed}
                        highlighted={isSearchedUser(entry.username)}
                        topScore={topScore}
                      />
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  )
}