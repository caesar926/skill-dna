import './Heatmap.css';
import { getStreaks } from '../utils/streak';

export function Heatmap({ contributionData }) {
  if (!contributionData) return null
  const { current, longest } = getStreaks(contributionData.weeks);
  const unit = (n) => (n === 1 ? 'day' : 'days');

  if (!contributionData) return null
  return (
    <section className="heatmap-container">
      <header className="heatmap-header">
        <h3>Contribution Graph</h3>
        <span>{contributionData.totalContributions} total contributions</span>
      </header>
      <div className="heatmap-streaks">
        <div className={`streak-stat${current > 0 ? ' is-active' : ''}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
          </svg>
          <div className="streak-text">
            <span>Current streak</span>
            <strong>{current} {unit(current)}</strong>
          </div>
        </div>

        <div className="streak-stat">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
          </svg>
          <div className="streak-text">
            <span>Longest streak</span>
            <strong>{longest} {unit(longest)}</strong>
          </div>
        </div>
      </div>

      <div className="heatmap-wrapper">
        <div className="heatmap-grid">
          {contributionData.weeks.map((week, wi) => (
            <div key={wi} className="heatmap-week">
              {week.contributionDays.map((day) => {
                const count = day.contributionCount;
                const level = count === 0 ? 0 : count < 4 ? 1 : count < 8 ? 2 : count < 12 ? 3 : 4;
                return (
                  <div
                    key={day.date}
                    className="heatmap-day"
                    data-level={level}
                    title={`${day.date}: ${count} contributions`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>



    </section>
  )
}

export default Heatmap
