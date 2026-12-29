import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Support() {
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDraft('Support request (demo)\nTopic: ' + data.get('topic') + '\n\n' + data.get('message').trim());
    setStatus('Draft ready. Nothing was sent or stored.');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(draft); setStatus('Draft copied. Nothing was sent.'); }
    catch { setStatus('Clipboard unavailable. Select the draft text and copy it manually.'); }
  }
  return <section className="shop-section shop-support">
    <p className="shop-kicker">SUPPORT DEMO</p><h1>How can we help?</h1><p>Explore common questions or prepare a practice support message. This project has no connected support inbox; do not include personal information.</p>
    <div className="shop-support-grid"><div className="shop-form"><h2>Prepare a support draft</h2><form onSubmit={onSubmit}>
      <label htmlFor="support-topic">Topic</label><select id="support-topic" name="topic"><option>Product options</option><option>Demo cart</option><option>Website feedback</option></select>
      <label htmlFor="support-message">Message</label><textarea id="support-message" name="message" rows={5} required maxLength={1200} placeholder="Use fictional details only"/>
      <button type="submit" className="shop-button">Prepare draft</button>
    </form>{draft && <div className="shop-draft"><label htmlFor="draft-output">Your draft</label><textarea id="draft-output" rows={5} readOnly value={draft}/><button type="button" className="shop-secondary" onClick={copy}>Copy draft</button></div>}<p role="status">{status}</p></div>
    <aside className="shop-faq"><h2>Common questions</h2><details><summary>Can I place a real order?</summary><p>No. This is an educational project, not a merchant website.</p></details><details><summary>Will my cart survive refresh?</summary><p>Your demo cart stays in this browser when local storage is available.</p></details><details><summary>Can I send this support message?</summary><p>The form creates a draft on this page only. No message is transmitted.</p></details><Link to="/#Products">Back to catalog</Link></aside></div>
  </section>;
}
