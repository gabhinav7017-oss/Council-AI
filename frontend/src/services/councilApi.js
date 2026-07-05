/**
 * councilApi.js — API client for the ADK Council-AI backend.
 *
 * The ADK FastAPI app exposes:
 *   POST /apps/{app}/users/{user}/sessions  — create a session
 *   POST /run  — run the agent and return all events
 *
 * This module provides a thin wrapper that creates sessions,
 * sends user messages, and returns parsed executive responses.
 */

const API_BASE = ''; // Uses the dev proxy (same origin)

/**
 * Create a new session on the ADK backend and return its ID.
 */
export async function createSession(appName = 'app', userId = 'user') {
  const res = await fetch(`${API_BASE}/apps/${appName}/users/${userId}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
  });
  if (!res.ok) {
    throw new Error(`Failed to create session: ${res.status} ${res.statusText}`);
  }
  const data = await res.json();
  return data.id;
}

/**
 * Send a message to the Council-AI agent and return parsed responses.
 *
 * Uses POST /run which returns the full array of events after completion.
 *
 * @param {Object} params
 * @param {string} params.message     — The user's challenge / prompt
 * @param {string} params.sessionId   — A session ID (from createSession)
 * @param {string} [params.appName]   — ADK app name (default: "app")
 * @param {string} [params.userId]    — User identifier (default: "user")
 * @returns {Promise<Array>}          — Array of { author, authorInfo, content }
 */
export async function sendMessage({
  message,
  sessionId,
  appName = 'app',
  userId = 'user',
}) {
  const url = `${API_BASE}/run`;
  const body = JSON.stringify({
    app_name: appName,
    user_id: userId,
    session_id: sessionId,
    new_message: {
      role: 'user',
      parts: [{ text: message }],
    },
    streaming: false,
  });

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Backend returned ${response.status}: ${response.statusText}. ${errText}`);
  }

  const events = await response.json();

  // Parse events: extract model text responses with their author
  const results = [];
  const seen = new Set();

  for (const event of events) {
    // Only pick up model text responses (skip tool calls, function responses, etc.)
    if (
      event.content &&
      event.content.role === 'model' &&
      event.content.parts
    ) {
      const text = event.content.parts
        .filter((p) => p.text)
        .map((p) => p.text)
        .join('');

      if (!text) continue;

      const author = event.author || 'agent';

      // Use nodeInfo path to get a unique key per node execution
      const nodeKey = event.nodeInfo?.path || author;

      // Deduplicate: keep only the last response per unique node+invocation
      const dedupeKey = `${nodeKey}::${event.invocationId || ''}`;
      if (seen.has(dedupeKey)) {
        // Update existing entry
        const existing = results.find((r) => r._key === dedupeKey);
        if (existing) existing.content = text;
        continue;
      }
      seen.add(dedupeKey);

      results.push({
        _key: dedupeKey,
        author,
        authorInfo: resolveExecutive(author),
        content: text,
      });
    }

    // Also capture the workflow output (the final consolidated response)
    if (event.output && event.author === 'executive_workflow') {
      const dedupeKey = 'final_output';
      if (!seen.has(dedupeKey)) {
        seen.add(dedupeKey);
        results.push({
          _key: dedupeKey,
          author: 'executive_workflow',
          authorInfo: { name: 'Council Decision', role: 'Final Verdict', color: '#ffd18a' },
          content: event.output,
        });
      }
    }
  }

  return results;
}

/**
 * Map an ADK author name to an executive role for display purposes.
 */
export const EXECUTIVE_MAP = {
  executive_workflow: { name: 'Council', role: 'Workflow', color: '#ffd18a' },
  security_checkpoint: { name: 'Security', role: 'Security Checkpoint', color: '#e74c3c' },
  ceo_orchestrator: { name: 'Aura Vekkar', role: 'Chief Executive', color: '#f2c98a' },
  ceo_finalizer: { name: 'Aura Vekkar', role: 'Chief Executive', color: '#f2c98a' },
  ceo: { name: 'Aura Vekkar', role: 'Chief Executive', color: '#f2c98a' },
  ceo_agent: { name: 'Aura Vekkar', role: 'Chief Executive', color: '#f2c98a' },
  cto: { name: 'Ryn Halvorsen', role: 'Chief Technology', color: '#7ecbff' },
  cto_agent: { name: 'Ryn Halvorsen', role: 'Chief Technology', color: '#7ecbff' },
  cfo: { name: 'Ilse Marchetti', role: 'Chief Financial', color: '#9ef2b2' },
  cfo_agent: { name: 'Ilse Marchetti', role: 'Chief Financial', color: '#9ef2b2' },
  cmo: { name: 'Sena Okafor', role: 'Chief Marketing', color: '#f5a3d4' },
  cmo_agent: { name: 'Sena Okafor', role: 'Chief Marketing', color: '#f5a3d4' },
  cra: { name: 'Vale Corvino', role: 'Chief Risk Advisor', color: '#e5eaf5' },
  cra_agent: { name: 'Vale Corvino', role: 'Chief Risk Advisor', color: '#e5eaf5' },
  cra_reviewer: { name: 'Vale Corvino', role: 'Chief Risk Advisor', color: '#e5eaf5' },
};

export function resolveExecutive(author) {
  return EXECUTIVE_MAP[author] || { name: author || 'Council', role: 'Agent', color: '#ffd18a' };
}
