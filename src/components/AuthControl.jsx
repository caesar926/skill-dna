import { AccountMenu } from './AccountMenu';
import { useAuthToken } from '../hooks/useAuthToken';
import { useLoginUrl } from '../hooks/useLoginUrl';
import './AuthControl.css';

export function AuthControl({ apiBase }) {
  const [isLoggedIn, , username, checkingAuth] = useAuthToken(apiBase);
  const loginUrl = useLoginUrl(apiBase);

  if (checkingAuth) {
    return <div className="auth-control auth-control-placeholder" aria-hidden="true" />;
  }

  if (!isLoggedIn || !username) {
    return (
      <div className="auth-control">
        <a href={loginUrl} className="auth-login-btn">
          Login <span> with GitHub</span>
        </a>
      </div>
    );
  }

  return <AccountMenu apiBase={apiBase} username={username} />;
}

export default AuthControl;
