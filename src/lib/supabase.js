const BASE_URL = import.meta.env.VITE_API_URL || '/api';

export async function fetchLeaderboard(difficulty = 'easy') {
  const res = await fetch(`${BASE_URL}/scores?difficulty=${difficulty}`);
  if (!res.ok) throw new Error('Failed to fetch leaderboard');
  return res.json();
}

export async function submitScore(playerName, timeRemaining, checksUsed, difficulty = 'easy') {
  const res = await fetch(`${BASE_URL}/scores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      player_name: playerName,
      time_remaining: timeRemaining,
      checks_used: checksUsed,
      difficulty,
    }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Failed to save score');
  }
  return res.json();
}
