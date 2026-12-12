import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useClaimProfile } from '../hooks/useClaimProfile';
import './AuthControl.css';

const STATUS_TEXT = {
  idle: 'Profile not claimed yet',
  loading: 'Claiming your profile...',
  success: 'Profile claimed',
  error: "Couldn't claim your profile",
};

function Avatar({ username, large = false }) {
  const avatarUrl = `https://github.com/${encodeURIComponent(username)}.png?size=88`;

  return (
    <span className={`account-avatar${large ? ' account-avatar-lg' : ''}`}>
     
      <span aria-hidden="true">{username.charAt(0).toUpperCase()}</span>
      <img
        src={avatarUrl}
        alt=""
        onError={(event) => { event.currentTarget.style.display = 'none'; }}
      />
    </span>
  );
}

export function AccountMenu({ apiBase, username }) {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(null);

  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const { claimStatus, errorMessage, claimProfile } = useClaimProfile(apiBase);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event) {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) menuRef.current?.querySelector('[role="menuitem"]')?.focus();
  }, [open]);

  function handleMenuKeyDown(event) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();

    const items = Array.from(
      menuRef.current.querySelectorAll('[role="menuitem"]:not([disabled])')
    );
    if (items.length === 0) return;

    const index = items.indexOf(document.activeElement);
    const next =
      event.key === 'ArrowDown'
        ? (index + 1) % items.length
        : index <= 0
          ? items.length - 1
          : index - 1;

    items[next].focus();
  }

  async function handleLogout() {
    setLoggingOut(true);
    setLogoutError(null);

    try {
      const response = await fetch(`${apiBase}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Logout failed');

      window.location.assign('/');
    } catch {
      setLogoutError("Couldn't log out. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <div className="auth-control">
      {claimStatus === 'error' && (
        <div className="auth-claim-error" role="alert">
          <button className="auth-retry-btn" onClick={claimProfile}>
            Retry
          </button>

          <span className="auth-claim-error-text">
            Error: {errorMessage}
          </span>
        </div>
      )}

      <div className="account-menu" ref={rootRef}>
        <button
          ref={buttonRef}
          type="button"
          className={`account-menu-button${claimStatus === 'loading' ? ' is-busy' : ''}`}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={`Account menu for ${username}`}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          <Avatar username={username} />
          <svg
            className="account-menu-chevron"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {open && (
          <div className="account-menu-panel">
            <div className="account-menu-header">
              <Avatar username={username} large />
              <div className="account-menu-identity">
                <strong>@{username}</strong>
                <span className={`account-menu-status is-${claimStatus}`}>
                  {STATUS_TEXT[claimStatus] ?? ''}
                </span>
              </div>
            </div>

            <div
              className="account-menu-list"
              role="menu"
              aria-label="Account"
              ref={menuRef}
              onKeyDown={handleMenuKeyDown}
            >
              <Link
                role="menuitem"
                className="account-menu-item"
                to={`/u/${encodeURIComponent(username)}`}
                onClick={() => setOpen(false)}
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
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                My profile
              </Link>

              {claimStatus === 'idle' && (
                <button
                  type="button"
                  role="menuitem"
                  className="account-menu-item"
                  onClick={claimProfile}
                >
                  Claim your profile
                </button>
              )}

              <button
                type="button"
                role="menuitem"
                className="account-menu-item is-danger"
                onClick={handleLogout}
                disabled={loggingOut}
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
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <path d="m16 17 5-5-5-5" />
                  <path d="M21 12H9" />
                </svg>
                {loggingOut ? 'Logging out...' : 'Log out'}
              </button>
            </div>

            {logoutError && (
              <p className="account-menu-error" role="alert">
                {logoutError}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AccountMenu;
