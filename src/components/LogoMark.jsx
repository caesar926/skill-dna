export function LogoMark() {
  return (
    <span className="sd-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="1" y="1" width="62" height="62" rx="14" strokeWidth="2"
          style={{ fill: 'var(--bg-input)', stroke: 'var(--border-color)' }}
        />
        <path
          d="M48 16H16V32H48V48H16"
          fill="none" strokeWidth="3" strokeLinejoin="round"
          style={{ stroke: 'var(--text-body)' }}
        />
        <rect x="42" y="10" width="12" height="12" rx="2" style={{ fill: 'var(--color-primary)' }} />
        <rect x="26" y="26" width="12" height="12" rx="2" style={{ fill: 'var(--text-main)' }} />
        <rect x="10" y="42" width="12" height="12" rx="2" style={{ fill: 'var(--text-main)' }} />
      </svg>
    </span>
  );
}

export default LogoMark;