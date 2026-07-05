import React, { useRef, useEffect, useState } from 'react';
import useCouncil from '../../hooks/useCouncil';
import { EXECUTIVES } from './TravellingCouncil';

/**
 * CouncilChat — full-screen chat overlay that appears after the intro.
 * Displays the boardroom with a real input field and streamed executive responses.
 */
export default function CouncilChat({ visible }) {
  const { messages, loading, send, reset } = useCouncil();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat becomes visible
  useEffect(() => {
    if (visible) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [visible]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    send(input);
    setInput('');
  };

  // Find the executive's avatar image from EXECUTIVES array
  const getExecAvatar = (authorInfo) => {
    const exec = EXECUTIVES.find(
      (e) => e.name === authorInfo?.name || e.role.includes(authorInfo?.role?.split(' ').pop())
    );
    return exec?.img;
  };

  if (!visible) return null;

  return (
    <div className="council-chat" data-testid="council-chat">
      {/* Header */}
      <div className="council-chat-header">
        <div className="council-chat-title">
          <span className="council-chat-dot" />
          COUNCIL-AI · Boardroom Session
        </div>
        <button className="council-chat-reset" onClick={reset} title="New Session">
          ↻ New Session
        </button>
      </div>

      {/* Messages area */}
      <div className="council-chat-messages">
        {messages.length === 0 && !loading && (
          <div className="council-chat-empty">
            <div className="council-chat-empty-icon">⬡</div>
            <div className="council-chat-empty-title">The Council Awaits</div>
            <div className="council-chat-empty-sub">
              State your business challenge below. The executives will analyze it
              from every angle — strategy, technology, finance, marketing, and risk.
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-message chat-message--${msg.role}`}
            data-testid={`chat-message-${msg.id}`}
          >
            {msg.role === 'user' ? (
              <div className="chat-message-user">
                <div className="chat-user-label">YOUR DIRECTIVE</div>
                <div className="chat-user-content">{msg.content}</div>
              </div>
            ) : msg.role === 'system' ? (
              <div className="chat-message-system">
                <div className="chat-system-content">{msg.content}</div>
              </div>
            ) : (
              <div
                className="chat-message-exec"
                style={{ '--exec-color': msg.authorInfo?.color || '#ffd18a' }}
              >
                <div className="chat-exec-header">
                  {getExecAvatar(msg.authorInfo) && (
                    <img
                      src={getExecAvatar(msg.authorInfo)}
                      alt={msg.authorInfo?.name}
                      className="chat-exec-avatar"
                    />
                  )}
                  <div className="chat-exec-info">
                    <span className="chat-exec-name">{msg.authorInfo?.name}</span>
                    <span className="chat-exec-role">{msg.authorInfo?.role}</span>
                  </div>
                </div>
                <div className="chat-exec-content">
                  {msg.content.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < msg.content.split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="chat-message chat-message--loading">
            <div className="chat-typing">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-label">The Council is deliberating…</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <form className="council-chat-input" onSubmit={handleSubmit}>
        <span className="prompt-caret">▍</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="State your challenge…"
          disabled={loading}
          className="council-input-field"
          data-testid="council-input"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="council-send-btn"
          data-testid="council-send"
        >
          {loading ? '◌' : '→'}
        </button>
      </form>
    </div>
  );
}
