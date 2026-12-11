import {Link} from 'react-router-dom';
import {useLoginUrl} from "../hooks/useLoginUrl"
export default function UnclaimedCard({username, apiBase, isLoggedIn}){
  const loginUrl = useLoginUrl(apiBase)
 return(
  <div className="error-state-card">
    <div className="error-icon is-info">i</div>
    <h3>@{username} hasn't been claimed yet</h3>
    <p>Only the owner can unlock the full profile</p>
    {isLoggedIn? <Link className='error-retry-btn' to={`/results`}>Back</Link> : <a className='error-retry-btn' href={loginUrl} >Is this you</a>}   
  </div>
 )
}