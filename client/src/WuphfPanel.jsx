import { useState, useEffect } from 'react';
import './WuphfPanel.css';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

const CHANNELS = [
  { id: 'slack', label: 'Slack' },
  { id: 'email', label: 'Email' },
  { id: 'sms', label: 'SMS' },
];

export default function WuphfPanel() {
  const [message, setMessage] = useState('');
  const [selected, setSelected] = useState(['slack']);
  const [sending, setSending] = useState(false);
  const [results, setResults] = useState(null); // null | array
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const res = await fetch(`${API_BASE}/api/wuphf/history`);
      const data = await res.json();
      setHistory(data);
    } catch {
      // history is a nice-to-have; a failed load shouldn't block sending
    }
  }

  function toggleChannel(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!message.trim() || selected.length === 0) return;

    setSending(true);
    setResults(selected.map((c) => ({ channel: c, status: 'pending' })));

    try {
      const res = await fetch(`${API_BASE}/api/wuphf`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, channels: selected }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Send failed');
      setResults(data.results);
      setMessage('');
      loadHistory();
    } catch (err) {
      setResults(selected.map((c) => ({ channel: c, status: 'failed', error: err.message })));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="wuphf-panel">
      <header className="wuphf-header">
        <span className="wuphf-mark">W</span>
        <div>
          <h1>WUPHF</h1>
          <p className="wuphf-tagline">One message. Every inbox. No regrets.</p>
        </div>
      </header>

      <form className="wuphf-form" onSubmit={handleSend}>
        <label htmlFor="wuphf-message">Message</label>
        <textarea
          id="wuphf-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What do you want to WUPHF to the world?"
          rows={3}
        />

        <fieldset className="wuphf-channels">
          <legend>Send to</legend>
          {CHANNELS.map((c) => (
            <label key={c.id} className="wuphf-checkbox">
              <input
                type="checkbox"
                checked={selected.includes(c.id)}
                onChange={() => toggleChannel(c.id)}
              />
              {c.label}
            </label>
          ))}
        </fieldset>

        <button type="submit" disabled={sending || !message.trim() || selected.length === 0}>
          {sending ? 'WUPHFing\u2026' : 'WUPHF it'}
        </button>
      </form>

      {results && (
        <ul className="wuphf-results">
          {results.map((r) => (
            <li key={r.channel} className={`wuphf-result wuphf-result--${r.status}`}>
              <span className="wuphf-result-icon">
                {r.status === 'success' && '\u2713'}
                {r.status === 'failed' && '\u2717'}
                {r.status === 'pending' && '\u22EF'}
              </span>
              <span className="wuphf-result-channel">{r.channel}</span>
              <span className="wuphf-result-detail">{r.info || r.error || ''}</span>
            </li>
          ))}
        </ul>
      )}

      <section className="wuphf-history">
        <h2>Recent WUPHFs</h2>
        {history.length === 0 && <p className="wuphf-empty">Nothing sent yet.</p>}
        <ul>
          {history.map((log) => (
            <li key={log._id}>
              <p className="wuphf-history-message">{log.message}</p>
              <div className="wuphf-history-channels">
                {log.channels.map((c) => (
                  <span key={c.channel} className={`wuphf-pill wuphf-pill--${c.status}`}>
                    {c.channel}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
