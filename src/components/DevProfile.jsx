import { Link } from 'react-router-dom';
import './DevProfile.css'
import { RankChip } from './RankChip';
export function DevProfile({ profile, profileLink, apiBase, showRank= false }) {
  if (!profile) return null;

  const avatar = (
    <img
      src={profile.avatar_url}
      alt={profile.login}
      className="profile-avatar"
    />
  );

  return (
    <div className="profile-card">
      <div className="avatar-wrapper">
        {profileLink ? (
          <Link
            to={profileLink}
            className="profile-avatar-link"
            aria-label={`Open ${profile.login}'s full profile`}
          >
            {avatar}
          </Link>
        ) : (
          avatar
        )}
      </div>

      <h2 className="profile-username">
        {profileLink ? (
          <Link to={profileLink} className="profile-name-link">
            @{profile.login}
          </Link>
        ) : (
          `@${profile.login}`
        )}
      </h2>
       {showRank &&(
         <RankChip username={profile.login} apiBase={apiBase} />
       )}
     

      <p className="profile-bio">
        {profile.bio || 'Software Developer.'}
      </p>

      {profileLink && (
        <Link to={profileLink} className="profile-view-btn">
          View full profile
         
        </Link>
      )}

      <div className="profile-meta">
        <h3 className="meta-title">Meta</h3>
        <div className="meta-item">
          <span className="meta-label">Public Repos:</span>
          <span className="meta-value">{profile.public_repos}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Followers:</span>
          <span className="meta-value">{profile.followers}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Verified:</span>
          <span className="meta-value status-tag">GitHub</span>
        </div>
      </div>
    </div>
  );
}

export default DevProfile;
