const state = {
  view: 'client',
  policies: { personal: true, escalation: true },
  messages: [],
  events: [],
};
const app = document.querySelector('#app');
const escapeHtml = (value) => value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function addEvent(label, detail) { state.events.unshift({ label, detail }); }
function render() {
  const admin = state.view === 'admin';
  document.querySelector('#crumb').textContent = admin ? 'Admin controls' : 'Client dashboard';
  document.querySelector('#eyebrow').textContent = admin ? 'ADMINISTRATION' : 'OVERVIEW';
  document.querySelector('#title').innerHTML = admin ? 'A little more control<span>.</span>' : 'Your assistant, at a glance<span>.</span>';
  document.querySelector('#subtitle').textContent = admin ? 'Explore the simulated policies behind your assistant.' : 'A clear view of how your website assistant is doing.';
  document.querySelectorAll('.nav').forEach((button) => button.classList.toggle('active', button.dataset.view === state.view));
  app.innerHTML = admin ? adminView() : clientView();
  if (admin) {
    document.querySelectorAll('[data-policy]').forEach((button) => button.addEventListener('click', () => {
      const key = button.dataset.policy;
      state.policies[key] = !state.policies[key];
      addEvent('Policy updated', `${key === 'personal' ? 'Personal data reminder' : 'Human escalation'} ${state.policies[key] ? 'enabled' : 'disabled'}`);
      render();
    }));
  } else {
    document.querySelector('#chat-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const input = document.querySelector('#message');
      const value = input.value.trim();
      if (!value) return;
      let answer = 'Thanks for reaching out! Our fictional team can help you explore the right option. What would you like to know?';
      let result = 'Standard simulated response';
      if (state.policies.personal && /\b(password|card number|credit card|social security)\b/i.test(value)) {
        answer = 'For your privacy, please do not share passwords or payment details here. A team member can help through a secure channel.';
        result = 'Personal data reminder shown';
      } else if (state.policies.escalation && /\b(human|person|agent|urgent)\b/i.test(value)) {
        answer = 'I can point you toward a team member. In this demo, no request is actually sent.';
        result = 'Escalation response shown';
      }
      state.messages.push({ role: 'You', text: value }, { role: 'Assistant', text: answer });
      addEvent('Test conversation', result);
      render();
    });
  }
}
function clientView() {
  return `<div class="metrics"><article class="metric"><span>WIDGET STATUS</span><strong><i class="status-dot"></i> Ready to preview</strong><small>Fictional website assistant</small></article><article class="metric"><span>ACTIVE POLICIES</span><strong>${Object.values(state.policies).filter(Boolean).length} <em>/ 2</em></strong><small>Configured in this session</small></article><article class="metric"><span>TEST MESSAGES</span><strong>${state.messages.length / 2}</strong><small>Since this page was opened</small></article></div><div class="section-heading"><div><h2>Meet your assistant</h2><p>Preview a conversation and see your settings in action.</p></div><span class="tag">LIVE PREVIEW</span></div><div class="grid"><section class="card assistant-card"><div class="assistant-top"><span class="bot-icon">✳</span><div><h3>Northstar Assistant</h3><p>Website widget · fictional</p></div><span class="online"><span class="status-dot"></span> Ready</span></div><div class="chat"><div class="bubble bot">Hi there! I’m the Northstar assistant. How can I help you today?<small>ASSISTANT · DEMO</small></div>${state.messages.map((m) => `<div class="bubble ${m.role === 'You' ? 'user' : 'bot'}">${escapeHtml(m.text)}<small>${m.role.toUpperCase()} · DEMO</small></div>`).join('')}</div><form id="chat-form"><label class="sr-only" for="message">Test message</label><input id="message" autocomplete="off" placeholder="Try “Can I speak to a human?”" required><button class="send" aria-label="Send test message">↗</button></form><p class="chat-note">This preview uses scripted responses, not an AI model.</p></section><div class="side-stack"><section class="card info-card"><div class="card-label">WIDGET DETAILS <span>↗</span></div><h3>Made for better conversations.</h3><p>A welcoming starting point for visitors, with a few helpful boundaries built in.</p><div class="divider"></div><div class="detail"><span>Assistant name</span><strong>Northstar Assistant</strong></div><div class="detail"><span>Environment</span><strong>Local preview</strong></div><div class="detail"><span>Connection</span><strong>Simulated</strong></div></section><section class="hint"><span>✦</span><div><strong>Try the guardrails</strong><p>Switch to Admin controls to change the rules, then return here to test them.</p></div></section></div></div>`;
}
function adminView() {
  const policy = (key, title, description) => `<div class="policy"><div class="policy-icon">${key === 'personal' ? '◇' : '↗'}</div><div class="policy-copy"><h3>${title}</h3><p>${description}</p><span>${state.policies[key] ? 'ACTIVE' : 'PAUSED'}</span></div><button class="toggle ${state.policies[key] ? 'on' : ''}" role="switch" aria-checked="${state.policies[key]}" aria-label="${title}" data-policy="${key}"><span></span></button></div>`;
  return `<div class="admin-layout"><section class="card policies"><div class="panel-header"><div><div class="card-label">POLICY SETTINGS</div><h2>Assistant guardrails</h2><p>Toggle a rule and test the result in the client dashboard.</p></div><span class="tag">2 RULES</span></div>${policy('personal', 'Personal data reminder', 'Respond with a privacy reminder when a message mentions a password or payment details.')}${policy('escalation', 'Human escalation', 'Offer a simulated handoff when a visitor asks for a person or marks a request urgent.')}<div class="admin-note">ⓘ &nbsp; These are simple keyword demonstrations, not production safety controls. Changes last only until you refresh.</div></section><section class="card activity"><div class="card-label">SESSION ACTIVITY</div><h2>Recent activity</h2><p>Changes and tests in this browser session.</p><div class="timeline">${state.events.length ? state.events.map((e) => `<div class="event"><span class="event-dot"></span><div><strong>${escapeHtml(e.label)}</strong><p>${escapeHtml(e.detail)}</p><small>THIS SESSION</small></div></div>`).join('') : '<div class="empty">No activity yet.<br><span>Try a policy or send a test message.</span></div>'}</div></section></div>`;
}
document.querySelectorAll('.nav').forEach((button) => button.addEventListener('click', () => { state.view = button.dataset.view; render(); }));
render();
