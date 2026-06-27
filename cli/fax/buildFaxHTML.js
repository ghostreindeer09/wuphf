function pad(num) {
  return String(num).padStart(2, '0');
}

function fakeTransmissionId() {
  return Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');
}

function buildFaxHTML({ message, fromName, toName, characterLabel }) {
  const now = new Date();
  const dateStr = `${pad(now.getMonth() + 1)}/${pad(now.getDate())}/${now.getFullYear()}`;
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const txId = fakeTransmissionId();

  const safeMessage = message
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>WUPHF FAX TRANSMISSION</title>
<style>
  :root {
    --paper: #f2efe6;
    --ink: #1a1a1a;
    --stamp-red: #a8332b;
    --noise: #d8d4c8;
  }

  * { box-sizing: border-box; }

  body {
    margin: 0;
    background: #3a3835;
    display: flex;
    justify-content: center;
    padding: 48px 16px;
    font-family: 'Courier New', Courier, monospace;
  }

  .fax-page {
    position: relative;
    width: 100%;
    max-width: 620px;
    background: var(--paper);
    color: var(--ink);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    padding: 0 0 32px;
    overflow: hidden;
  }

  .fax-page::before {
    content: '';
    display: block;
    height: 14px;
    background-image: radial-gradient(circle at 50% 0, transparent 5px, var(--paper) 6px);
    background-size: 16px 14px;
    background-repeat: repeat-x;
    background-position: top;
    margin-top: -1px;
  }

  .fax-page::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      repeating-linear-gradient(
        0deg,
        rgba(0,0,0,0.02),
        rgba(0,0,0,0.02) 1px,
        transparent 1px,
        transparent 3px
      );
    pointer-events: none;
  }

  .fax-header {
    padding: 20px 28px 16px;
    border-bottom: 2px solid var(--ink);
  }

  .fax-header-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 12px;
  }

  .fax-logo {
    font-weight: bold;
    font-size: 22px;
    letter-spacing: 0.05em;
  }

  .fax-logo span {
    color: var(--stamp-red);
  }

  .fax-meta-line {
    font-size: 10px;
    letter-spacing: 0.05em;
    text-align: right;
    line-height: 1.5;
  }

  .fax-fields {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 12px;
    font-size: 12px;
    margin-top: 14px;
  }

  .fax-fields dt {
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .fax-fields dd {
    margin: 0;
  }

  .fax-body {
    padding: 28px;
    min-height: 140px;
  }

  .fax-body-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #6b6b6b;
    margin-bottom: 10px;
  }

  .fax-message {
    font-size: 17px;
    line-height: 1.6;
    white-space: pre-wrap;
  }

  .fax-character-tag {
    margin-top: 18px;
    font-size: 11px;
    color: #6b6b6b;
    font-style: italic;
  }

  .fax-footer {
    margin: 8px 28px 0;
    border-top: 1px dashed #999;
    padding-top: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .fax-stamp {
    border: 3px solid var(--stamp-red);
    color: var(--stamp-red);
    padding: 6px 14px;
    font-weight: bold;
    font-size: 13px;
    letter-spacing: 0.08em;
    transform: rotate(-4deg);
    border-radius: 3px;
    white-space: nowrap;
  }

  .fax-signal {
    display: flex;
    align-items: flex-end;
    gap: 3px;
    height: 18px;
  }

  .fax-signal div {
    width: 4px;
    background: var(--ink);
  }

  .fax-signal div:nth-child(1) { height: 30%; }
  .fax-signal div:nth-child(2) { height: 55%; }
  .fax-signal div:nth-child(3) { height: 75%; }
  .fax-signal div:nth-child(4) { height: 100%; }

  .fax-id-line {
    text-align: center;
    font-size: 9px;
    color: #999;
    letter-spacing: 0.1em;
    margin-top: 18px;
  }

  @media (max-width: 480px) {
    .fax-header-top { flex-direction: column; gap: 6px; }
    .fax-meta-line { text-align: left; }
  }
</style>
</head>
<body>
  <div class="fax-page">
    <div class="fax-header">
      <div class="fax-header-top">
        <div class="fax-logo">WUPHF<span>!</span> FAX</div>
        <div class="fax-meta-line">
          ${dateStr} &nbsp;${timeStr}<br>
          TX ID #${txId}
        </div>
      </div>
      <dl class="fax-fields">
        <dt>From</dt><dd>${fromName || 'WUPHF Industries'}</dd>
        <dt>To</dt><dd>${toName || 'Recipient'}</dd>
        <dt>Pages</dt><dd>1</dd>
        <dt>Status</dt><dd>TRANSMITTED</dd>
      </dl>
    </div>

    <div class="fax-body">
      <div class="fax-body-label">Message</div>
      <div class="fax-message">${safeMessage}</div>
      ${characterLabel ? `<div class="fax-character-tag">— as relayed in the voice of ${characterLabel}</div>` : ''}
    </div>

    <div class="fax-footer">
      <div class="fax-stamp">TRANSMISSION OK</div>
      <div class="fax-signal">
        <div></div><div></div><div></div><div></div>
      </div>
    </div>

    <div class="fax-id-line">THIS IS A SIMULATED FAX — NOTHING WAS ACTUALLY TRANSMITTED — WUPHF TAKES NO RESPONSIBILITY FOR YOUR CHOICES</div>
  </div>
</body>
</html>`;
}

module.exports = { buildFaxHTML };
