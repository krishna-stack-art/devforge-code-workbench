// tools-extra.js — Purane code ko bina badle naye tools add karne ke liye
(function () {
  const app = document.querySelector('.app');
  const nav = document.querySelector('.nav-tabs');
  if (!app || !nav) return;

  const extraTab = document.createElement('button');
  extraTab.className = 'nav-btn';
  extraTab.id = 'tabCodec';
  extraTab.textContent = '🔐 Base64 / URL & HTTP';

  extraTab.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    extraTab.classList.add('active');

    document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
    document.getElementById('toolCodec').classList.remove('hidden');
  });

  // Baaki tabs click hone par yeh panel hide ho jaaye
  nav.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      extraTab.classList.remove('active');
      const panel = document.getElementById('toolCodec');
      if (panel) panel.classList.add('hidden');
    });
  });

  nav.appendChild(extraTab);

  const card = document.createElement('div');
  card.className = 'card hidden';
  card.id = 'toolCodec';
  card.innerHTML = `
    <div class="grid-2">
      <div>
        <label>Text / URL Input</label>
        <textarea id="codecIn" class="code-area" style="min-height:130px;" placeholder="Encode/decode karne ke liye text ya URL likhein..."></textarea>
        <div class="btn-row">
          <button class="btn-ghost" id="b64Enc">Base64 Encode</button>
          <button class="btn-ghost" id="b64Dec">Base64 Decode</button>
          <button class="btn-ghost" id="urlEnc">URL Encode</button>
          <button class="btn-ghost" id="urlDec">URL Decode</button>
        </div>
        <div class="out-box" id="codecOut" style="min-height:80px;">Result yahan aayega...</div>
      </div>

      <div>
        <label>HTTP Status Code Lookup (e.g. 200, 201, 400, 401, 403, 404, 500, 502, 503)</label>
        <input type="text" id="httpCodeIn" placeholder="Status code likhein (jaise 404)..." />
        <div class="out-box" id="httpOut" style="min-height:175px;">Status code daalein (200, 401, 403, 404, 500...)...</div>
      </div>
    </div>
  `;
  app.appendChild(card);

  const httpMap = {
    200: '200 OK — Request successful.',
    201: '201 Created — New resource successfully created.',
    204: '204 No Content — Request succeeded, no body returned.',
    400: '400 Bad Request — Invalid syntax or missing/bad parameter.',
    401: '401 Unauthorized — Authentication required or invalid token.',
    403: '403 Forbidden — Authenticated, but no permission for this resource.',
    404: '404 Not Found — Requested URL/resource does not exist.',
    409: '409 Conflict — Conflict with current state of resource.',
    429: '429 Too Many Requests — Rate limit exceeded.',
    500: '500 Internal Server Error — Unexpected server failure.',
    502: '502 Bad Gateway — Invalid response from upstream server.',
    503: '503 Service Unavailable — Server overloaded or under maintenance.'
  };

  const outEl = () => document.getElementById('codecOut');
  const inVal = () => document.getElementById('codecIn').value;

  document.getElementById('b64Enc').onclick = () => {
    try {
      outEl().textContent = btoa(unescape(encodeURIComponent(inVal())));
    } catch (e) {
      outEl().textContent = 'Error: ' + e.message;
    }
  };

  document.getElementById('b64Dec').onclick = () => {
    try {
      outEl().textContent = decodeURIComponent(escape(atob(inVal().trim())));
    } catch {
      outEl().textContent = 'Invalid Base64 string.';
    }
  };

  document.getElementById('urlEnc').onclick = () => {
    outEl().textContent = encodeURIComponent(inVal());
  };

  document.getElementById('urlDec').onclick = () => {
    try {
      outEl().textContent = decodeURIComponent(inVal());
    } catch {
      outEl().textContent = 'Invalid URL-encoded string.';
    }
  };

  document.getElementById('httpCodeIn').addEventListener('input', (e) => {
    const code = e.target.value.trim();
    const box = document.getElementById('httpOut');
    if (!code) {
      box.textContent = 'Status code daalein (200, 401, 403, 404, 500...)...';
      return;
    }
    box.textContent = httpMap[code] || `Code ${code} not in quick reference. Try 200, 201, 400, 401, 403, 404, 500, 502, 503.`;
  });
})();
