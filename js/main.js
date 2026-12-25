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

  const RANK_KITS = [
    { rank: 'ROOKIE', price: '₹10', color: '#D1D5DB', items: ['Stone Sword (Unbreaking I)', 'Stone Pickaxe (Efficiency I)', 'Stone Axe', 'Leather Helmet & Chestplate', '16x Bread'] },
    { rank: 'KNIGHT', price: '₹30', color: '#7DD3FC', items: ['Iron Sword (Sharpness I)', 'Iron Pickaxe (Efficiency I)', 'Iron Helmet & Chestplate', 'Shield', '16x Cooked Beef'] },
    { rank: 'WARRIOR', price: '₹50', color: '#4ADE80', items: ['Iron Sword (Sharpness II, Unbreaking I)', 'Iron Pickaxe (Efficiency II, Unbreaking I)', 'Full Iron Armor (Protection I)', '24x Cooked Beef'] },
    { rank: 'ELITE', price: '₹80', color: '#3B82F6', items: ['Diamond Sword (Sharpness II)', 'Diamond Pickaxe (Efficiency II)', 'Full Iron Armor (Protection II)', '2x Golden Apples', '32x Cooked Beef'] },
    { rank: 'MASTER', price: '₹100', color: '#C084FC', items: ['Diamond Sword (Sharpness III, Unbreaking II)', 'Diamond Pickaxe (Efficiency III, Unbreaking II)', 'Full Diamond Armor (Protection I)', '4x Golden Apples', '32x Cooked Beef'] },
    { rank: 'LEGEND', price: '₹150', color: '#FACC15', items: ['Diamond Sword (Sharpness III, Unbreaking II, Looting I)', 'Diamond Pickaxe (Efficiency III, Unbreaking II, Fortune I)', 'Full Diamond Armor (Protection II, Unbreaking II)', '6x Golden Apples', '8x Ender Pearls'] },
    { rank: 'CHAMPION', price: '₹200', color: '#EF4444', items: ['Diamond Sword (Sharpness IV, Unbreaking III, Fire Aspect I)', 'Diamond Pickaxe (Efficiency IV, Unbreaking III, Fortune II)', 'Full Diamond Armor (Protection III, Unbreaking II)', '8x Golden Apples', '16x Ender Pearls'] },
    { rank: 'EMPEROR', price: '₹250', color: '#E879F9', items: ['Diamond Sword (Sharpness IV, Unbreaking III, Looting II, Fire Aspect II)', 'Diamond Pickaxe (Efficiency IV, Unbreaking III, Fortune II)', 'Full Diamond Armor (Protection IV, Unbreaking III)', '12x Golden Apples', '16x Ender Pearls'] },
    { rank: 'TITAN', price: '₹300', color: '#38BDF8', items: ['Netherite Sword (Sharpness IV, Unbreaking III, Looting II)', 'Diamond Pickaxe (Efficiency V, Unbreaking III, Fortune III)', 'Full Diamond Armor (Protection IV, Unbreaking III, Mending)', '16x Golden Apples', '1x Totem of Undying'] },
    { rank: 'OVERLORD', price: '₹350', color: '#DC2626', items: ['Netherite Sword (Sharpness V, Unbreaking III, Fire Aspect II, Looting II)', 'Netherite Pickaxe (Efficiency V, Unbreaking III, Fortune III)', 'Netherite Helmet & Chestplate (Prot III, Unb III, Mending)', 'Diamond Leggings & Boots (Prot IV, Unb III, Mending)', '16x Golden Apples', '1x Totem of Undying'] },
    { rank: 'ASCENDANT', price: '₹400', color: '#FDE047', items: ['Netherite Sword (Sharpness V, Unbreaking III, Fire Aspect II, Looting III, Mending)', 'Netherite Pickaxe (Efficiency V, Unbreaking III, Fortune III, Mending)', 'Full Netherite Armor (Protection IV, Unbreaking III, Mending)', '24x Golden Apples', '2x Totems of Undying'] },
    { rank: 'IMMORTAL', price: '₹450', color: '#22D3EE', items: ['Netherite Sword (Sharp V, Unb III, Fire II, Looting III, Sweeping III, Mending)', 'Netherite Pickaxe (Eff V, Unb III, Fortune III, Mending)', 'Netherite Axe (Sharp V, Eff V, Unb III, Mending)', 'Full Maxed Netherite Armor (Prot IV, Unb III, Mending)', '32x Golden Apples', '1x Enchanted Golden Apple', '2x Totems of Undying'] },
    { rank: 'GOD', price: '₹500', color: '#E53E3E', items: [
      'Netherite Sword (Sharpness V / Smite V / Bane V, Sweeping Edge III, Looting III, Fire Aspect, Unbreaking III, Mending)',
      'Netherite Pickaxe (Efficiency V, Fortune III / Silk Touch, Unbreaking III, Mending)',
      'Netherite Axe (Efficiency V, Sharpness V / Smite V, Silk Touch / Fortune III, Unbreaking III, Mending)',
      'Netherite Shovel (Efficiency V, Silk Touch / Fortune III, Unbreaking III, Mending)',
      'Netherite Hoe (Efficiency, Silk Touch / Fortune III, Unbreaking III, Mending)',
      'Mace (Density V / Breach IV, Wind Burst III, Fire Aspect II, Unbreaking III, Mending)',
      'Trident (Impaling V, Loyalty III + Channeling / Riptide III, Unbreaking III, Mending)',
      'Shield (Unbreaking III, Mending)',
      'Netherite Helmet (Protection IV, Respiration III, Aqua Affinity, Thorns III, Unbreaking III, Mending)',
      'Netherite Chestplate (Protection IV, Thorns III, Unbreaking III, Mending)',
      'Netherite Leggings (Protection IV, Swift Sneak III, Thorns III, Unbreaking III, Mending)',
      'Netherite Boots (Protection IV, Feather Falling IV, Depth Strider III, Soul Speed III, Thorns III, Unbreaking III, Mending)'
    ] }
  ];

  window.openKitModal = function (rankName) {
    const kit = RANK_KITS.find(k => k.rank === rankName);
    if (!kit) return;
    const badge = document.getElementById('kit-modal-badge');
    const title = document.getElementById('kit-modal-title');
    const sub = document.getElementById('kit-modal-sub');
    const list = document.getElementById('kit-modal-items');
    if (badge) {
      badge.textContent = kit.rank + ' · ' + kit.price;
      badge.style.color = kit.color;
      badge.style.borderColor = kit.color;
    }
    if (title) title.textContent = '/kit ' + kit.rank.toLowerCase();
    if (sub) sub.textContent = 'Items included in the ' + kit.rank + ' (' + kit.price + ') kit:';
    if (list) {
      list.innerHTML = kit.items.map(item => '<li>' + escHtml(item) + '</li>').join('');
    }
    openModal('kit-modal');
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
