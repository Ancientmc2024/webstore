/* ══════════════════════════════════════════════════════════════
   auth.js — Login + Register (Admin Panel)
   ══════════════════════════════════════════════════════════════ */

const SUPABASE_URL = window.SB_URL;
const SUPABASE_KEY = window.SB_KEY;

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ── Intercept password recovery redirect ────────────────────
// Supabase always redirects to Site URL. If this is a recovery,
// forward to admin panel with the hash tokens intact.
(function() {
  const hash = window.location.hash || '';
  if (hash.includes('type=recovery')) {
    // Redirect to admin page, preserving the recovery hash
    window.location.href = './admin/index.html' + hash;
    return;
  }
})();

// ── Redirect jika sudah login ───────────────────────────────
sb.auth.getSession().then(({ data }) => {
  if (data.session) window.location.href = './';
});

// ── Handle Login ────────────────────────────────────────────
async function handleLogin(e) {
  e.preventDefault();
  if (typeof hideAlert === 'function') hideAlert();

  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  setLoading('btn-login', true);

  const { error } = await sb.auth.signInWithPassword({ email, password });

  if (error) {
    const msg = error.message.includes('Invalid login')
      ? 'Incorrect email or password.'
      : 'An error occurred, please try again.';
    if (typeof showAlert === 'function') showAlert(msg, 'error');
    setLoading('btn-login', false);
  } else {
    if (typeof showAlert === 'function') showAlert('Login successful! Redirecting…', 'success');
    setTimeout(() => { window.location.href = './'; }, 1000);
  }
}

// ── Handle Register ─────────────────────────────────────────
async function handleRegister(e) {
  e.preventDefault();
  if (typeof hideAlert === 'function') hideAlert();

  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirm  = document.getElementById('reg-confirm').value;

  if (password !== confirm) {
    if (typeof showAlert === 'function') showAlert('Passwords do not match!', 'error');
    return;
  }
  if (password.length < 8) {
    if (typeof showAlert === 'function') showAlert('Password must be at least 8 characters.', 'error');
    return;
  }

  setLoading('btn-register', true);

  const { error } = await sb.auth.signUp({ email, password });

  if (error) {
    let msg = 'Registration failed, please try again.';
    if (error.message.includes('already registered')) msg = 'Email is already registered.';
    if (error.message.includes('weak password'))      msg = 'Password is too weak.';
    if (typeof showAlert === 'function') showAlert(msg, 'error');
    setLoading('btn-register', false);
  } else {
    if (typeof showAlert === 'function') showAlert('Account created! Check your email to confirm, then log in.', 'success');
    setLoading('btn-register', false);
    document.getElementById('form-register').reset();
    // Kembali ke tab login setelah 2 detik
    setTimeout(() => {
      if (typeof switchTab === 'function') switchTab('login');
      if (typeof hideAlert === 'function') hideAlert();
    }, 2500);
  }
}
