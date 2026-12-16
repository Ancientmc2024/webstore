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

  // ── Live Server Status + Real Online Players (mcstatus.io primary, mcsrvstat.us fallback) ──
  function escHtml(s) {
    const d = document.createElement('div');
    d.textContent = s == null ? '' : String(s);
    return d.innerHTML;
  }

  function renderOnlinePlayers(list, onlineCount) {
    const listEl = document.getElementById('home-lb-list');
    const metaEl = document.getElementById('home-lb-meta');
    if (!listEl) return;

    const players = Array.isArray(list) ? list : [];
    const namedPlayers = players.filter(p => {
      const name = typeof p === 'string' ? p : (p.name_clean || p.name_raw || p.name || '');
      return name && name !== 'Anonymous Player';
    });

    if (metaEl) {
      metaEl.textContent = onlineCount + ' online · Updated ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    if (!namedPlayers.length) {
      listEl.innerHTML = onlineCount > 0
        ? '<div class="lb-empty">' + onlineCount + ' players currently online on ' + SERVER_IP + '.</div>'
        : '<div class="lb-empty">No players currently online on ' + SERVER_IP + '.</div>';
      return;
    }

    listEl.innerHTML = namedPlayers.map((p, i) => {
      const rawName = typeof p === 'string' ? p : (p.name_clean || p.name_raw || p.name || 'Player');
      const name = escHtml(rawName);
      const isBedrock = rawName.startsWith('.');
      const uuid = (typeof p === 'object' && p.uuid && p.uuid !== '00000000-0000-0000-0000-000000000000') ? p.uuid : rawName;
      const avatar = 'https://mc-heads.net/avatar/' + encodeURIComponent(isBedrock ? 'Steve' : uuid) + '/26';
      const edition = isBedrock ? 'Bedrock (Geyser)' : 'Java Edition';
      return (
        '<div class="lb-row">' +
          '<div class="lb-row-left">' +
            '<span class="lb-rank ' + (i < 3 ? 'r' + (i + 1) : '') + '">' + (i + 1) + '</span>' +
            '<img class="lb-head" src="' + avatar + '" alt="' + name + '" loading="lazy">' +
            '<div>' +
              '<div class="lb-name">' + name + '</div>' +
              '<div class="lb-stats">' + edition + '</div>' +
            '</div>' +
          '</div>' +
          '<span class="lb-score" style="color:var(--cardamom)">ONLINE</span>' +
        '</div>'
      );
    }).join('');
  }

  async function fetchServerStatus() {
    const onlineEl = document.getElementById('players-online');
    const maxEl = document.getElementById('players-max');
    const badgeEl = document.getElementById('status-badge');
    const pingEl = document.getElementById('server-ping');
    const dotEl = document.getElementById('status-dot');
    const verEl = document.getElementById('server-version');
    if (!onlineEl) return;

    const t0 = performance.now();

    // 1. Primary: mcstatus.io (real-time Java status + full player list)
    try {
      const res = await fetch('https://api.mcstatus.io/v2/status/java/' + encodeURIComponent(SERVER_IP));
      if (res.ok) {
        const data = await res.json();
        const ms = Math.round(performance.now() - t0);
        if (data && data.online) {
          const count = data.players?.online ?? 0;
          onlineEl.textContent = count;
          if (maxEl) maxEl.textContent = data.players?.max ?? 69;
          if (badgeEl) {
            badgeEl.textContent = 'ONLINE';
            badgeEl.style.color = '';
            badgeEl.style.borderColor = '';
            badgeEl.style.background = '';
          }
          if (dotEl) dotEl.style.background = 'var(--cardamom)';
          if (pingEl) pingEl.textContent = ms + 'ms';
          if (verEl && data.version?.name_clean) verEl.textContent = data.version.name_clean;
          renderOnlinePlayers(data.players?.list || [], count);
          return;
        }
      }
    } catch (_) {
      // Fall through to secondary endpoint
    }

    // 2. Fallback: mcsrvstat.us
    try {
      const res = await fetch('https://api.mcsrvstat.us/3/' + encodeURIComponent(SERVER_IP));
      if (res.ok) {
        const data = await res.json();
        const ms = Math.round(performance.now() - t0);
        if (data && data.online) {
          const count = data.players?.online ?? 0;
          onlineEl.textContent = count;
          if (maxEl) maxEl.textContent = data.players?.max ?? 69;
          if (badgeEl) {
            badgeEl.textContent = 'ONLINE';
            badgeEl.style.color = '';
            badgeEl.style.borderColor = '';
            badgeEl.style.background = '';
          }
          if (dotEl) dotEl.style.background = 'var(--cardamom)';
          if (pingEl) pingEl.textContent = ms + 'ms';
          if (verEl && data.version) verEl.textContent = data.version;
          renderOnlinePlayers(data.players?.list || [], count);
          return;
        }
      }
    } catch (_) {
      // Offline
    }

    onlineEl.textContent = '0';
    if (maxEl) maxEl.textContent = '69';
    if (badgeEl) {
      badgeEl.textContent = 'OFFLINE';
      badgeEl.style.color = '#f87171';
      badgeEl.style.borderColor = 'rgba(248, 113, 113, 0.35)';
      badgeEl.style.background = 'rgba(248, 113, 113, 0.12)';
    }
    if (dotEl) dotEl.style.background = '#f87171';
    if (pingEl) pingEl.textContent = '--';
    renderOnlinePlayers([], 0);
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
