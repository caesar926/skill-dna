import { AuthControl } from './AuthControl';
import '../pages/HomePage.css';

// Same header markup + classes as HomePage, so both pages look identical.
export function SiteHeader({ apiBase, isLoggedIn }) {
  return (
    <header className="skill-home-header">
      <a className="skill-home-brand" href="/" aria-label="SkillDNA home">
        <span className="sd-logo">
          <span className="sd-mark" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          </span>
        </span>
      </a>
      <div className="skill-home-auth">
        <AuthControl apiBase={apiBase} authToken={isLoggedIn} />
      </div>
    </header>
  );
}

export default SiteHeader;
