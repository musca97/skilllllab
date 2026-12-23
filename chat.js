/* Chat del sito SkillllLab. Si accende da config.js con: chatBot: "https://…/webhook/skilllllab-chat-sito" */
(() => {
  const C = window.SKILLLLLAB || {}, url = C.chatBot;
  if (!url) return;
  const css = `.sk-c{position:fixed;padding:0;margin:0;right:18px;bottom:18px;z-index:2147483647;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 36px));display:none;flex-direction:column;background:#101b20;color:#f2f4f4;border:1px solid rgba(255,255,255,.14);border-radius:22px;overflow:hidden;font:500 16px/1.45 "Jakarta",sans-serif;box-shadow:0 18px 60px rgba(0,0,0,.6)}
.sk-c.on{display:flex}.sk-c header{position:static;background:none;display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.1)}.sk-c header b{font-weight:800;display:block}.sk-c small{color:#9aa7ad;font-size:13px}
.sk-c header button{background:none;border:0;color:#f2f4f4;font-size:26px;width:44px;height:44px;cursor:pointer}
.sk-m{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px}.sk-m p{margin:0;padding:10px 14px;border-radius:16px;max-width:85%;white-space:pre-wrap;overflow-wrap:anywhere;background:#1d2b32;align-self:flex-start}.sk-m p.io{background:#c5f46b;color:#0d1519;align-self:flex-end}
.sk-c form{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(255,255,255,.1)}.sk-c input{flex:1;min-width:0;background:#0d1519;color:#f2f4f4;border:1px solid #4a5a62;border-radius:12px;padding:12px;font:inherit}.sk-c form button{border:0;border-radius:12px;background:#c5f46b;color:#0d1519;font:800 15px "Jakarta",sans-serif;padding:0 16px;cursor:pointer}.sk-c form button:disabled{opacity:.5}
.sk-c .sk-n{padding:0 14px 12px;font-size:12px}
.sk-r{display:flex;flex-wrap:wrap;gap:8px}.sk-c .sk-r button{border:2px solid #c5f46b;border-radius:12px;background:none;color:#c5f46b;font:700 15px "Jakarta",sans-serif;padding:10px 14px;cursor:pointer}.sk-m a{color:#c5f46b;font-weight:700;text-decoration:underline}
.sk-c :focus-visible{outline:3px solid #22e4f0;outline-offset:2px}`;
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  const box = document.createElement('div');
  box.innerHTML = `<section class="sk-c" role="dialog" aria-label="Chat con SkillllLab"><header><span><b>SkillllLab</b><small>Assistente automatico</small></span><button type="button" aria-label="Chiudi la chat">×</button></header><div class="sk-m" aria-live="polite"></div><form><input maxlength="600" autocomplete="off" aria-label="Il tuo messaggio" placeholder="Scrivi un messaggio"><button>Invia</button></form><small class="sk-n">Se lasci un recapito, lo usiamo solo per ricontattarti.</small></section>`;
  document.body.append(box);
  const q = s => box.querySelector(s), chat = q('.sk-c'), msg = q('.sk-m'), inp = q('input'), inv = q('form button');
  const sessione = crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
  const scrivi = (t, io) => { const p = document.createElement('p'); p.textContent = t; if (io) p.className = 'io'; msg.append(p); msg.scrollTop = msg.scrollHeight; return p; };
  let da;
  const rapide = ['Ho un salone', 'Ho uno studio', 'Ho un locale', 'Altro'];
  const apri = (chi, testo) => {
    da = chi; chat.classList.add('on');
    if (!msg.children.length) {
      scrivi('Ciao! Che attività hai? Dimmi cosa ti serve: un sito, un’app, un assistente WhatsApp o dei video.');
      const r = document.createElement('div'); r.className = 'sk-r';
      rapide.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => { if (t === 'Altro') { r.remove(); inp.focus(); } else manda(t); }; r.append(b); });
      msg.append(r);
    }
    if (testo && !inp.value) inp.value = testo;
    inp.focus();
  };
  document.querySelectorAll('[data-chat-apri]').forEach(b => b.addEventListener('click', () => apri(b, b.dataset.testo)));
  const chiudi = () => { chat.classList.remove('on'); if (da) da.focus(); };
  q('header button').onclick = chiudi;
  chat.onkeydown = e => { if (e.key === 'Escape') chiudi(); };
  q('form').onsubmit = e => { e.preventDefault(); manda(inp.value.trim()); };
  const manda = async t => {
    if (!t || inv.disabled) return;
    q('.sk-r')?.remove();
    scrivi(t, true); inp.value = ''; inv.disabled = true;
    const p = scrivi('Sta scrivendo…');
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 60000);
    try {
      const r = await fetch(url, { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': '1' }, body: JSON.stringify({ message: t, session: sessione }) });
      const d = await r.json(); if (!r.ok || !d.reply) throw 0;
      p.textContent = d.reply;
    } catch { const a = document.createElement('a'); a.href = 'https://ig.me/m/' + (C.instagram || 'skilllllab'); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Scrivici in DM'; p.replaceChildren('Adesso non riesco a rispondere. ', a, ' e ti rispondiamo noi.'); }
    clearTimeout(timer); inv.disabled = false; msg.scrollTop = msg.scrollHeight; inp.focus();
  };
})();
