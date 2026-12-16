/* ==========================================================================
   CHAYA SMP — WEBSITE INTERACTIVITY
   ========================================================================== */
(function () {
  'use strict';

  const SERVER_IP = 'play.chayasmp.com';

  // ── Toast ──
  window.showToast = function (msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
  };

  // ── Copy IP ──
  window.copyIP = function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SERVER_IP)
        .then(() => showToast('✓ Copied: ' + SERVER_IP))
        .catch(() => fallbackCopy(SERVER_IP));
    } else {
      fallbackCopy(SERVER_IP);
    }
  };

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('✓ Copied: ' + text);
  }

  // ── Modals ──
  window.openModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  };

  window.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  window.openPlayModal = function () {
    openModal('play-modal');
  };

  window.handleLogin = function () {
    const input = document.getElementById('login-username');
    const name = (input?.value || '').trim();
    if (!name) {
      showToast('Please enter your Minecraft username.');
      return;
    }
    localStorage.setItem('chaya_player', name);
    closeModal('login-modal');
    const loginBtn = document.getElementById('open-login-btn');
    if (loginBtn) loginBtn.textContent = '👤 ' + name;
    showToast('Signed in as ' + name);
  };

  // ── Live Server Status (Java + Bedrock mcsrvstat.us with auto-refresh) ──
  async function fetchServerStatus() {
    const onlineEl = document.getElementById('players-online');
    const maxEl = document.getElementById('players-max');
    const badgeEl = document.getElementById('status-badge');
    const pingEl = document.getElementById('server-ping');
    const dotEl = document.getElementById('status-dot');
    const verEl = document.getElementById('server-version');
    if (!onlineEl) return;

    const endpoints = [
      'https://api.mcsrvstat.us/3/' + encodeURIComponent(SERVER_IP),
      'https://api.mcsrvstat.us/bedrock/3/' + encodeURIComponent(SERVER_IP)
    ];

    const t0 = performance.now();
    for (const url of endpoints) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const data = await res.json();
        const ms = Math.round(performance.now() - t0);
        if (data && data.online) {
          onlineEl.textContent = data.players?.online ?? 0;
          if (maxEl) maxEl.textContent = data.players?.max ?? 100;
          if (badgeEl) {
            badgeEl.textContent = 'ONLINE';
            badgeEl.style.color = '';
            badgeEl.style.borderColor = '';
            badgeEl.style.background = '';
          }
          if (dotEl) dotEl.style.background = 'var(--cardamom)';
          if (pingEl) pingEl.textContent = ms + 'ms';
          if (verEl && data.version) verEl.textContent = data.version;
          return;
        }
      } catch (_) {
        // Try next endpoint
      }
    }

    onlineEl.textContent = '0';
    if (maxEl) maxEl.textContent = '100';
    if (badgeEl) {
      badgeEl.textContent = 'OFFLINE';
      badgeEl.style.color = '#f87171';
      badgeEl.style.borderColor = 'rgba(248, 113, 113, 0.35)';
      badgeEl.style.background = 'rgba(248, 113, 113, 0.12)';
    }
    if (dotEl) dotEl.style.background = '#f87171';
    if (pingEl) pingEl.textContent = '--';
  }

  // ── Bind Events ──
  document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-ip-btn');
    if (copyBtn) copyBtn.addEventListener('click', window.copyIP);

    const startBtn = document.getElementById('start-playing-btn');
    if (startBtn) startBtn.addEventListener('click', () => openModal('play-modal'));

    const loginBtn = document.getElementById('open-login-btn');
    if (loginBtn) loginBtn.addEventListener('click', () => openModal('login-modal'));

    const supportPill = document.getElementById('support-pill');
    if (supportPill) supportPill.addEventListener('click', () => openModal('login-modal'));

    // Restore saved username
    const saved = localStorage.getItem('chaya_player');
    if (saved && loginBtn) loginBtn.textContent = '👤 ' + saved;

    // Close modals on backdrop click or Escape
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
        document.getElementById('mobile-drawer')?.classList.remove('open');
      }
    });

    // Mobile drawer
    const hamburger = document.getElementById('hamburger-btn');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    if (hamburger && drawer) {
      hamburger.addEventListener('click', () => drawer.classList.add('open'));
    }
    if (drawerClose && drawer) {
      drawerClose.addEventListener('click', () => drawer.classList.remove('open'));
    }
    if (drawer) {
      drawer.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => drawer.classList.remove('open'));
      });
    }

    // Active nav highlight on click
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });

    fetchServerStatus();
    setInterval(fetchServerStatus, 30000);
  });
})();
