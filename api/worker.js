const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === '/api/scores' && request.method === 'GET') {
      const difficulty = url.searchParams.get('difficulty') || 'easy';
      return handleGetScores(env, difficulty);
    }

    if (url.pathname === '/api/scores' && request.method === 'POST') {
      return handlePostScore(request, env);
    }

    return json({ error: 'Not found' }, 404);
  },
};

async function handleGetScores(env, difficulty) {
  if (difficulty !== 'easy' && difficulty !== 'hard') {
    return json({ error: 'difficulty must be easy or hard' }, 400);
  }
  try {
    const { results } = await env.DB.prepare(
      'SELECT player_name, time_remaining, checks_used, difficulty, created_at FROM scores WHERE difficulty = ? ORDER BY checks_used ASC, time_remaining DESC LIMIT 10'
    ).bind(difficulty).all();
    return json(results);
  } catch (err) {
    return json({ error: 'Failed to fetch scores' }, 500);
  }
}

async function handlePostScore(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  let { player_name, time_remaining, checks_used, difficulty } = body;

  // Validate player_name
  if (typeof player_name !== 'string') {
    return json({ error: 'player_name is required' }, 400);
  }
  player_name = player_name.trim();
  if (player_name.length === 0) {
    return json({ error: 'player_name is required' }, 400);
  }
  if (player_name.length > 20) {
    return json({ error: 'player_name must be 20 characters or fewer' }, 400);
  }

  // Validate difficulty
  if (difficulty !== 'easy' && difficulty !== 'hard') {
    return json({ error: 'difficulty must be easy or hard' }, 400);
  }

  // Validate time_remaining
  if (!Number.isInteger(time_remaining) || time_remaining < 0) {
    return json({ error: 'time_remaining must be a positive integer' }, 400);
  }

  // Validate checks_used
  if (!Number.isInteger(checks_used) || checks_used < 0) {
    return json({ error: 'checks_used must be a positive integer' }, 400);
  }

  try {
    await env.DB.prepare(
      'INSERT INTO scores (player_name, time_remaining, checks_used, difficulty) VALUES (?, ?, ?, ?)'
    ).bind(player_name, time_remaining, checks_used, difficulty).run();
    return json({ success: true }, 201);
  } catch (err) {
    return json({ error: 'Failed to save score' }, 500);
  }
}
