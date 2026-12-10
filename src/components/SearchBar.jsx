import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthControl } from '../components/AuthControl';
import './SearchBar.css';

export function SearchBar({ onSearch, authToken, apiBase, hideSearch = false }) {
  const [userName, setUserName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = userName.trim();
    if (name) onSearch(name);
  };

  return (
    <header className={`search-header${hideSearch ? ' no-search' : ''}`}>

      <Link to="/" className="sd-logo" aria-label="Skill DNA home">
        <span className="sd-mark" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </span>

        <span className="sd-word">Skill<b>DNA</b></span>
      </Link>

      {!hideSearch && (
        <form className="search-header-search" onSubmit={handleSubmit} role="search">
          <input
            className="search-header-input"
            type="text"
            aria-label="Search developer"
            placeholder="Search developer..."
            value={userName}
            onChange={(event) => setUserName(event.target.value)}
            autoComplete="off"
          />
          <button
            className="search-header-submit"
            type="submit"
            aria-label="Search"
          >
            <img className="search-header-icon" src="/icons/search.svg" alt="" />
          </button>
        </form>
      )}

      <div className="search-header-actions">
        <Link
          to="/leaderboard"
          className="search-header-link"
          aria-label="Leaderboard"
          title="Leaderboard"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
          </svg>
          <span className="search-header-link-text">Leaderboard</span>
        </Link>
        <AuthControl apiBase={apiBase} authToken={authToken} />
      </div>
    </header>
  );
}

export default SearchBar;
