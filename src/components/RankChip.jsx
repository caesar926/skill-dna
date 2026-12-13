import { Link } from 'react-router-dom'
import {useRankLookup} from '../hooks/useRankLookup'

export function RankChip({username, apiBase}){

  const {loading, error, found, rank, total} = useRankLookup(username, apiBase)

  if (loading) return (
    <div className="profile-rank">
      <span
        className="rank-chip is-loading"
        aria-hidden="true"
      />
    </div>
  );
  

  if (error) return null

  if (found !== true) {
    return null
  }
    return(
      <div className='profile-rank'>

        <Link
      to="/leaderboard"
      className='rank-chip'
      data-rank={rank}
      aria-label={`Ranked number ${rank} of ${total.toLocaleString()} developers. View the leaderboard.` }
      >
        

          <span> Rank #<strong>{rank}</strong> of {total.toLocaleString()}</span>
      </Link>
      </div>


    )
  }
