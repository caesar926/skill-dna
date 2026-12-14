export function getStreaks(weeks = []) {
  const today = new Date().toISOString().slice(0, 10); 

  const days = weeks
    .flatMap((week) => week.contributionDays)
    .filter((day) => day.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  let longest = 0;
  let run = 0;
  for (const day of days) {
    run = day.contributionCount > 0 ? run + 1 : 0;
    if (run > longest) longest = run;
  }

  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].contributionCount === 0) i--; 
  for (; i >= 0 && days[i].contributionCount > 0; i--) current++;

  return { current, longest };
}