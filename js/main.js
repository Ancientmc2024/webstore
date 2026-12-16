/* ==========================================================================
   CHAYA SMP — WEBSITE INTERACTIVITY
   ========================================================================== */
(function () {
  'use strict';

  const SERVER_IP = 'play.chayasmp.fun';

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

  // ── Live Leaderboard (Supabase leaderboard_sync) ──
  let lbEntries = [];
  let lbMeta = {};
  let lbActiveCat = 'score';

  function escHtml(s) {
    const d = document.createElement('div');
    d.textContent = s == null ? '' : String(s);
    return d.innerHTML;
  }

  function renderLeaderboard(cat) {
    lbActiveCat = cat || 'score';
    const listEl = document.getElementById('home-lb-list');
    const metaEl = document.getElementById('home-lb-meta');
    if (!listEl) return;

    if (!lbEntries.length) {
      listEl.innerHTML = '<div class="lb-empty">No live leaderboard data synced yet.</div>';
      if (metaEl && !metaEl.textContent.includes('Sync')) metaEl.textContent = 'Waiting for server sync';
      return;
    }

    const units = { score: 'pts', kills: 'kills', mined: 'blocks', placed: 'blocks', pvp: 'kills' };
    const unit = units[lbActiveCat] || 'pts';
    const sorted = [...lbEntries].sort((a, b) => (b[lbActiveCat] || 0) - (a[lbActiveCat] || 0)).slice(0, 10);

    listEl.innerHTML = sorted.map((p, i) => {
      const rankClass = i < 3 ? 'r' + (i + 1) : '';
      const val = (p[lbActiveCat] || 0).toLocaleString('en-US');
      const name = escHtml(p.name || 'Player');
      const avatar = 'https://mc-heads.net/avatar/' + encodeURIComponent(p.name || 'Steve') + '/26';
      const sub = 'Kills: ' + (p.kills || 0) + ' · Mined: ' + (p.mined || 0).toLocaleString('en-US') + ' · PvP: ' + (p.pvp || 0);
      return (
        '<div class="lb-row">' +
          '<div class="lb-row-left">' +
            '<span class="lb-rank ' + rankClass + '">' + (i + 1) + '</span>' +
            '<img class="lb-head" src="' + avatar + '" alt="' + name + '" loading="lazy">' +
            '<div>' +
              '<div class="lb-name">' + name + '</div>' +
              '<div class="lb-stats">' + sub + '</div>' +
            '</div>' +
          '</div>' +
          '<span class="lb-score">' + val + ' ' + unit + '</span>' +
        '</div>'
      );
    }).join('');

    if (metaEl && lbMeta.synced_at) {
      const mins = Math.round((Date.now() - new Date(lbMeta.synced_at).getTime()) / 60000);
      metaEl.textContent = 'Live sync: ' + (mins < 1 ? 'just now' : mins + 'm ago');
    }
  }

  async function fetchLeaderboard() {
    const listEl = document.getElementById('home-lb-list');
    const metaEl = document.getElementById('home-lb-meta');
    if (!listEl) return;

    if (!window.SB_URL || !window.SB_KEY) {
      listEl.innerHTML = '<div class="lb-empty">Leaderboard config unavailable.</div>';
      return;
    }

    try {
      const res = await fetch(window.SB_URL + '/rest/v1/leaderboard_sync?id=eq.current&select=*', {
        headers: { apikey: window.SB_KEY, Authorization: 'Bearer ' + window.SB_KEY }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const rows = await res.json();
      if (rows && rows[0]) {
        const row = rows[0];
        lbMeta = { synced_at: row.synced_at, time_left_ms: row.time_left_ms };
        lbEntries = typeof row.entries === 'string' ? JSON.parse(row.entries) : (row.entries || []);
      }
      renderLeaderboard(lbActiveCat);
    } catch (_) {
      if (metaEl) metaEl.textContent = 'Offline / unable to sync';
      if (!lbEntries.length) {
        listEl.innerHTML = '<div class="lb-empty">Unable to load live leaderboard right now.</div>';
      }
    }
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

    const lbTabs = document.getElementById('home-lb-tabs');
    if (lbTabs) {
      lbTabs.addEventListener('click', e => {
        const btn = e.target.closest('.lb-tab');
        if (!btn) return;
        lbTabs.querySelectorAll('.lb-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderLeaderboard(btn.dataset.cat);
      });
    }

    fetchServerStatus();
    fetchLeaderboard();
    setInterval(fetchServerStatus, 30000);
    setInterval(fetchLeaderboard, 60000);
  });
})();
