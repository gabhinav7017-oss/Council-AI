import { useState, useCallback, useRef } from 'react';
import { sendMessage, createSession } from '../services/councilApi';

/**
 * useCouncil — manages chat state between the user and the Council-AI agent pipeline.
 *
 * Returns:
 *   messages  — array of { id, role, author, authorInfo, content, timestamp }
 *   loading   — boolean, true while waiting for the agent
 *   send      — function(text) to send a new user message
 *   reset     — function() to clear the conversation
 */
export default function useCouncil() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const sessionRef = useRef(null);

  const send = useCallback(async (text) => {
    if (!text.trim() || loading) return;

    // Add user message
    const userMsg = {
      id: 'msg-' + Date.now(),
      role: 'user',
      author: 'user',
      authorInfo: { name: 'You', role: 'User', color: '#ffffff' },
      content: text.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      // Create a session on first message (or after reset)
      if (!sessionRef.current) {
        sessionRef.current = await createSession();
      }

      // Send to the Council and wait for all responses
      const responses = await sendMessage({
        message: text.trim(),
        sessionId: sessionRef.current,
      });

      // Add each executive response as a separate message
      const execMessages = responses.map((r, i) => ({
        id: 'msg-' + Date.now() + '-' + i,
        role: 'assistant',
        author: r.author,
        authorInfo: r.authorInfo,
        content: r.content,
        timestamp: new Date(),
      }));

      setMessages((prev) => [...prev, ...execMessages]);
    } catch (err) {
      const errMsg = {
        id: 'msg-err-' + Date.now(),
        role: 'system',
        author: 'system',
        authorInfo: { name: 'System', role: 'Error', color: '#e74c3c' },
        content: `Error: ${err.message}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const reset = useCallback(() => {
    setMessages([]);
    setLoading(false);
    sessionRef.current = null;
  }, []);

  return { messages, loading, send, reset };
}
