import { useState, useEffect } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');
:root {
  --teal:#2a7a7a; --teal-dark:#1a4f4f; --teal-deep:#0f3333;
  --teal-light:#e0f2f2; --teal-mid:#a8d5d5;
  --carbon:#0a0a0a; --carbon-2:#141414;
  --off-white:#f2f5f5; --gray-100:#e8eded; --gray-200:#d0dada;
  --gray-400:#7a9898; --gray-600:#3d5a5a; --white:#ffffff; --red:#c0392b;
  --radius:16px; --radius-sm:10px; --radius-xs:6px;
  --shadow-sm:0 1px 4px rgba(42,122,122,.08);
  --shadow-md:0 6px 24px rgba(42,122,122,.12);
}
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'DM Sans',sans-serif;background:var(--off-white);color:var(--carbon);min-height:100vh;}
.navbar{background:var(--carbon);border-bottom:1px solid #1a2828;padding:0 48px;height:68px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100;}
.navbar-brand{display:flex;align-items:center;gap:12px;cursor:pointer;}
.navbar-logo{width:38px;height:38px;background:var(--teal);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;}
.navbar-title{font-size:16px;font-weight:700;color:#fff;}
.navbar-title span{color:var(--teal-mid);}
.navbar-sub{font-size:11px;color:#3d5a5a;}
.navbar-nav{display:flex;gap:10px;align-items:center;}
.nav-btn{padding:9px 20px;border-radius:var(--radius-xs);border:none;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:all .18s;}
.nav-btn.outline{background:transparent;border:1px solid #2a4040;color:#7a9898;}
.nav-btn.outline:hover{border-color:var(--teal);color:var(--teal-mid);}
.nav-btn.solid{background:var(--teal);color:#fff;}
.nav-btn.solid:hover{background:var(--teal-dark);}
.nav-user{font-size:13px;color:var(--teal-mid);font-weight:600;}
.hero{background:var(--carbon);min-height:90vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px 32px 60px;position:relative;overflow:hidden;}
.hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(42,122,122,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(42,122,122,.06) 1px,transparent 1px);background-size:48px 48px;}
.hero-glow{position:absolute;width:600px;height:600px;background:radial-gradient(circle,rgba(42,122,122,.18) 0%,transparent 70%);top:50%;left:50%;transform:translate(-50%,-60%);pointer-events:none;}
.hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(42,122,122,.12);border:1px solid rgba(42,122,122,.3);border-radius:999px;padding:6px 18px;font-size:12px;font-weight:600;color:var(--teal-mid);letter-spacing:.06em;text-transform:uppercase;margin-bottom:32px;position:relative;}
.hero-badge::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--teal);animation:pulse 2s ease-in-out infinite;}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}
.hero h1{font-family:'DM Serif Display',serif;font-size:clamp(40px,6vw,72px);color:#fff;line-height:1.08;letter-spacing:-.02em;margin-bottom:24px;position:relative;max-width:760px;}
.hero h1 em{font-style:italic;color:transparent;-webkit-text-stroke:1.5px var(--teal-mid);}
.hero-sub{font-size:17px;font-weight:300;color:#4a6868;max-width:460px;line-height:1.75;margin-bottom:44px;position:relative;}
.hero-actions{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;position:relative;}
.hero-cta{padding:15px 34px;border-radius:var(--radius-sm);border:none;font-family:inherit;font-size:15px;font-weight:600;cursor:pointer;transition:all .22s;}
.hero-cta.primary{background:var(--teal);color:#fff;}
.hero-cta.primary:hover{background:var(--teal-dark);transform:translateY(-2px);box-shadow:0 8px 28px rgba(42,122,122,.35);}
.hero-cta.ghost{background:transparent;border:1px solid #2a4040;color:#7a9898;}
.hero-cta.ghost:hover{border-color:var(--teal);color:var(--teal-mid);}
.stats-strip{background:#111;border-top:1px solid #1e2e2e;border-bottom:1px solid #1e2e2e;display:flex;justify-content:center;}
.stats-inner{display:flex;max-width:860px;width:100%;}
.stat-item{flex:1;padding:28px 32px;border-right:1px solid #1e2e2e;text-align:center;}
.stat-item:last-child{border-right:none;}
.stat-val{font-size:32px;font-weight:700;letter-spacing:-.02em;line-height:1;}
.stat-val.t{color:var(--teal);} .stat-val.g{color:var(--teal-mid);} .stat-val.w{color:#3d5a5a;}
.stat-lbl{font-size:11px;color:#3d5a5a;text-transform:uppercase;letter-spacing:.06em;margin-top:6px;font-weight:500;}
.features-section{background:var(--carbon-2);padding:80px 48px;}
.sec-header{text-align:center;margin-bottom:56px;}
.sec-label{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--teal);margin-bottom:14px;}
.sec-title{font-family:'DM Serif Display',serif;font-size:clamp(28px,3.5vw,40px);color:#fff;letter-spacing:-.02em;margin-bottom:10px;}
.sec-desc{font-size:15px;color:#3d5a5a;font-weight:300;}
.feat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1px;max-width:900px;margin:0 auto;background:#1e2e2e;border-radius:var(--radius);overflow:hidden;border:1px solid #1e2e2e;}
.feat-item{background:var(--carbon-2);padding:32px 28px;transition:background .2s;}
.feat-item:hover{background:#1a2828;}
.feat-num{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--teal);margin-bottom:16px;}
.feat-icon{font-size:26px;margin-bottom:12px;}
.feat-title{font-size:15px;font-weight:600;color:#e0f2f2;margin-bottom:6px;}
.feat-desc{font-size:13px;color:#3d5a5a;line-height:1.7;font-weight:300;}
.role-section{background:var(--off-white);padding:80px 48px;}
.role-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;max-width:900px;margin:0 auto;}
.role-card{background:var(--white);border:1px solid var(--gray-100);border-radius:var(--radius);padding:32px 24px;cursor:pointer;transition:all .22s;position:relative;overflow:hidden;}
.role-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--teal);transform:scaleX(0);transition:transform .22s;transform-origin:left;}
.role-card:hover::before{transform:scaleX(1);}
.role-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-md);border-color:var(--teal-light);}
.role-icon{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;margin-bottom:18px;}
.role-card h3{font-size:18px;font-weight:700;margin-bottom:8px;letter-spacing:-.02em;}
.role-card p{font-size:13px;color:#7a9898;line-height:1.7;font-weight:300;margin-bottom:20px;}
.role-link{font-size:13px;font-weight:600;color:var(--teal);background:none;border:none;cursor:pointer;font-family:inherit;padding:0;}
.home-footer{background:var(--carbon);border-top:1px solid #1a2828;padding:28px 48px;display:flex;align-items:center;justify-content:space-between;}
.footer-brand{font-size:14px;font-weight:600;color:#3d5a5a;}
.footer-brand span{color:var(--teal-mid);}
.footer-copy{font-size:12px;color:#2a4040;}
.inner-page{max-width:760px;margin:48px auto;padding:0 24px 72px;}
.page-header{display:flex;align-items:center;gap:16px;margin-bottom:32px;}
.page-header-icon{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;}
.page-header h2{font-size:22px;font-weight:700;letter-spacing:-.02em;}
.page-header p{font-size:13px;color:var(--gray-400);margin-top:2px;}
.card{background:var(--white);border:1px solid var(--gray-100);border-radius:var(--radius);padding:28px;margin-bottom:16px;box-shadow:var(--shadow-sm);}
.card-title{font-size:12px;font-weight:700;color:var(--carbon);margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--gray-100);text-transform:uppercase;letter-spacing:.05em;}
.form-group{margin-bottom:16px;}
.form-group label{display:block;font-size:12px;font-weight:600;color:var(--gray-600);margin-bottom:7px;text-transform:uppercase;letter-spacing:.04em;}
.form-group input,.form-group select{width:100%;padding:12px 14px;border:1.5px solid var(--gray-100);border-radius:var(--radius-xs);font-family:inherit;font-size:15px;color:var(--carbon);background:var(--off-white);transition:border-color .15s;outline:none;}
.form-group input:focus,.form-group select:focus{border-color:var(--teal);background:var(--white);}
.form-row{display:flex;gap:12px;}
.form-row .form-group{flex:1;}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border-radius:var(--radius-xs);border:none;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;transition:all .18s;}
.btn-primary{background:var(--teal);color:white;}
.btn-primary:hover{background:var(--teal-dark);}
.btn-success{background:var(--teal-dark);color:white;}
.btn-success:hover{background:var(--teal-deep);}
.btn-danger{background:var(--red);color:white;}
.btn-danger:hover{background:#992d22;}
.btn-ghost{background:var(--gray-100);color:var(--gray-600);}
.btn-ghost:hover{background:var(--gray-200);}
.btn-warn{background:#d97706;color:white;}
.btn-warn:hover{background:#b45309;}
.btn-row{display:flex;gap:10px;flex-wrap:wrap;}
.btn-sm{padding:7px 14px;font-size:12px;}
.summary-row{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;}
.summary-box{flex:1;min-width:100px;background:var(--white);border:1px solid var(--gray-100);border-radius:var(--radius-sm);padding:16px;text-align:center;}
.summary-box .num{font-size:26px;font-weight:700;letter-spacing:-.02em;}
.summary-box .lbl{font-size:10px;color:var(--gray-400);font-weight:600;text-transform:uppercase;letter-spacing:.06em;margin-top:3px;}
.num-teal{color:var(--teal);} .num-mid{color:var(--teal-mid);} .num-gray{color:var(--gray-400);}
.ticket-box{background:var(--carbon);border:1px solid #1e2e2e;border-radius:var(--radius);padding:36px;text-align:center;color:white;margin-bottom:16px;}
.ticket-label{font-size:11px;font-weight:600;color:var(--teal);text-transform:uppercase;letter-spacing:.1em;}
.ticket-num{font-size:72px;font-weight:700;line-height:1;margin:10px 0;letter-spacing:-.03em;color:var(--teal-mid);}
.ticket-name{font-size:15px;color:#3d5a5a;font-weight:300;}
.antrian-item{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:var(--radius-xs);background:var(--off-white);border:1px solid var(--gray-100);margin-bottom:8px;transition:all .15s;}
.antrian-item:hover{border-color:var(--teal-mid);}
.antrian-item.dipanggil{border-color:var(--teal);background:var(--teal-light);}
.antrian-item.selesai{opacity:.5;}
.antrian-num-box{width:42px;height:42px;border-radius:10px;background:var(--teal);color:white;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.antrian-item.dipanggil .antrian-num-box{background:var(--teal-dark);}
.antrian-item.selesai .antrian-num-box{background:var(--gray-400);}
.antrian-info{flex:1;}
.antrian-name{font-size:14px;font-weight:600;}
.antrian-est{font-size:12px;color:var(--gray-400);margin-top:2px;}
.antrian-actions{display:flex;gap:6px;}
.badge{padding:4px 12px;border-radius:999px;font-size:11px;font-weight:700;}
.badge-wait{background:rgba(42,122,122,.1);color:var(--teal);}
.badge-call{background:var(--teal);color:white;}
.badge-done{background:var(--gray-100);color:var(--gray-400);}
.info-box{border-radius:var(--radius-xs);padding:14px 16px;display:flex;align-items:flex-start;gap:10px;margin-bottom:14px;font-size:13px;}
.info-box.blue{background:var(--teal-light);color:var(--teal-dark);border:1px solid var(--teal-mid);}
.info-box.amber{background:#fef3c7;color:#92400e;border:1px solid #fde68a;}
.info-box.green{background:rgba(42,122,122,.08);color:var(--teal-dark);border:1px solid rgba(42,122,122,.2);}
.table-wrap{overflow-x:auto;}
table{width:100%;border-collapse:collapse;font-size:14px;}
thead th{background:var(--off-white);padding:12px 16px;text-align:left;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--gray-600);border-bottom:2px solid var(--gray-100);}
tbody td{padding:14px 16px;border-bottom:1px solid var(--gray-100);color:var(--carbon);vertical-align:middle;}
tbody tr:hover{background:var(--off-white);}
tbody tr:last-child td{border-bottom:none;}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:999;padding:20px;}
.modal{background:var(--white);border-radius:var(--radius);padding:32px;width:100%;max-width:480px;box-shadow:0 24px 60px rgba(0,0,0,.2);}
.modal-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;}
.modal-title{font-size:18px;font-weight:700;letter-spacing:-.02em;}
.modal-close{background:none;border:none;font-size:20px;cursor:pointer;color:var(--gray-400);}
.modal-close:hover{color:var(--carbon);}
.empty-state{text-align:center;padding:48px 24px;color:var(--gray-400);}
.empty-state .icon{font-size:44px;margin-bottom:12px;}
.empty-state p{font-size:14px;}
.auth-page{min-height:calc(100vh - 68px);display:flex;align-items:center;justify-content:center;padding:40px 20px;}
.auth-card{background:var(--white);border:1px solid var(--gray-100);border-radius:var(--radius);padding:40px;width:100%;max-width:420px;box-shadow:var(--shadow-md);}
.auth-logo{text-align:center;margin-bottom:28px;}
.auth-logo-icon{width:56px;height:56px;background:var(--teal);border-radius:14px;display:inline-flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:12px;}
.auth-logo h2{font-size:20px;font-weight:700;letter-spacing:-.02em;}
.auth-logo p{font-size:13px;color:var(--gray-400);margin-top:4px;}
.tabs{display:flex;gap:2px;background:var(--gray-100);border-radius:var(--radius-xs);padding:3px;margin-bottom:20px;}
.tab{flex:1;padding:8px;border:none;border-radius:calc(var(--radius-xs) - 2px);background:none;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;color:var(--gray-400);transition:all .15s;}
.tab.active{background:var(--white);color:var(--teal);box-shadow:var(--shadow-sm);}
.alert{padding:12px 16px;border-radius:var(--radius-xs);margin-bottom:16px;font-size:13px;font-weight:500;}
.alert-error{background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;}
.alert-success{background:var(--teal-light);color:var(--teal-dark);border:1px solid var(--teal-mid);}
.loading{text-align:center;padding:32px;color:var(--gray-400);font-size:14px;}
@media(max-width:768px){
  .navbar{padding:0 20px;}
  .role-grid{grid-template-columns:1fr;}
  .features-section,.role-section{padding:60px 20px;}
  .inner-page{padding:0 16px 48px;}
  .home-footer{flex-direction:column;gap:8px;padding:20px;}
  .form-row{flex-direction:column;}
}
`;

const BASE_URL = '/api';

const api = async (endpoint, method = 'GET', body = null) => {
  const token = localStorage.getItem('klinik_token');
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Terjadi kesalahan!');
  return data;
};

const StyleTag = () => <style>{css}</style>;

function Navbar({ user, setPage, setUser }) {
  const logout = () => {
    localStorage.removeItem('klinik_token');
    localStorage.removeItem('klinik_user');
    setUser(null);
    setPage('home');
  };
  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => setPage('home')}>
        <div className="navbar-logo">🏥</div>
        <div>
          <div className="navbar-title">Klinik <span>Satt Sett</span> Sehat</div>
          <div className="navbar-sub">Smart Queue System</div>
        </div>
      </div>
      <div className="navbar-nav">
        {user ? (
          <>
            <span className="nav-user">👋 {user.nama}</span>
            {user.role === 'admin' && <>
              <button className="nav-btn outline" onClick={() => setPage('antrian')}>Antrian</button>
              <button className="nav-btn outline" onClick={() => setPage('pasien')}>Data Pasien</button>
            </>}
            {user.role === 'dokter' && <button className="nav-btn outline" onClick={() => setPage('dokter')}>Dashboard</button>}
            <button className="nav-btn solid" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button className="nav-btn outline" onClick={() => setPage('login')}>Login</button>
            <button className="nav-btn solid" onClick={() => setPage('register')}>Register</button>
          </>
        )}
      </div>
    </nav>
  );
}

function AuthPage({ setUser, setPage, mode }) {
  const [tab, setTab] = useState(mode || 'login');
  const [form, setForm] = useState({ username: '', password: '', nama: '', role: 'admin', secretCode: '' });
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true); setAlert(null);
      const data = await api('/auth/login', 'POST', { username: form.username, password: form.password });
      localStorage.setItem('klinik_token', data.token);
      localStorage.setItem('klinik_user', JSON.stringify(data.user));
      setUser(data.user);
      setPage(data.user.role === 'admin' ? 'antrian' : 'dokter');
    } catch (err) {
      setAlert({ type: 'error', msg: err.message });
    } finally { setLoading(false); }
  };

  const handleRegister = async () => {
    if (!form.username || !form.password || !form.nama)
      return setAlert({ type: 'error', msg: 'Semua field wajib diisi!' });
    try {
      setLoading(true); setAlert(null);
      await api('/auth/register', 'POST', form);
      setAlert({ type: 'success', msg: 'Akun berhasil dibuat! Silakan login.' });
      setTab('login');
    } catch (err) {
      setAlert({ type: 'error', msg: err.message });
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">🏥</div>
          <h2>Klinik Satt Sett Sehat</h2>
          <p>Smart Queue System</p>
        </div>
        <div className="tabs">
          <button className={`tab ${tab==='login'?'active':''}`} onClick={() => setTab('login')}>Login</button>
          <button className={`tab ${tab==='register'?'active':''}`} onClick={() => setTab('register')}>Register</button>
        </div>
        {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}
        {tab === 'login' ? (
          <>
            <div className="form-group"><label>Username</label><input placeholder="Masukkan username" value={form.username} onChange={e => setForm({...form, username: e.target.value})} /></div>
            <div className="form-group"><label>Password</label><input type="password" placeholder="Masukkan password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} /></div>
            <button className="btn btn-primary" style={{width:'100%'}} onClick={handleLogin} disabled={loading}>{loading ? 'Loading...' : 'Masuk'}</button>
            <div className="info-box amber" style={{marginTop:16,marginBottom:0}}>
              <span>🔑</span><div>Demo: <strong>admin/123</strong> atau <strong>dokter/123</strong></div>
            </div>
          </>
        ) : (
          <>
            <div className="form-group"><label>Nama Lengkap</label><input placeholder="Nama lengkap" value={form.nama} onChange={e => setForm({...form, nama: e.target.value})} /></div>
            <div className="form-group"><label>Username</label><input placeholder="Buat username" value={form.username} onChange={e => setForm({...form, username: e.target.value})} /></div>
            <div className="form-group"><label>Password</label><input type="password" placeholder="Buat password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} /></div>
            <div className="form-group"><label>Role</label>
              <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
                <option value="admin">Admin</option>
                <option value="dokter">Dokter</option>
              </select>
            </div>
            {(form.role === 'admin' || form.role === 'dokter') && (
              <div className="form-group">
                <label>Kode Otorisasi (Demo: klinik123)</label>
                <input type="password" placeholder="Masukkan kode otorisasi" value={form.secretCode} onChange={e => setForm({...form, secretCode: e.target.value})} />
              </div>
            )}
            <button className="btn btn-primary" style={{width:'100%'}} onClick={handleRegister} disabled={loading}>{loading ? 'Loading...' : 'Buat Akun'}</button>
          </>
        )}
        <div style={{textAlign:'center',marginTop:16}}>
          <button className="nav-btn outline" onClick={() => setPage('home')} style={{fontSize:13}}>← Kembali</button>
        </div>
      </div>
    </div>
  );
}

function HomePage({ setPage, user }) {
  const [stats, setStats] = useState({ total: 0, dipanggil: 0, selesai: 0 });
  useEffect(() => {
    api('/antrian').then(data => {
      setStats({ total: data.length, dipanggil: data.filter(a=>a.status==='Dipanggil').length, selesai: data.filter(a=>a.status==='Selesai').length });
    }).catch(() => {});
  }, []);
  return (
    <div>
      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="hero-badge">Sistem Antrian Digital</div>
        <h1>Kesehatan yang<br />lebih <em>efisien</em> & nyaman</h1>
        <p className="hero-sub">Ambil antrian digital, pantau status real-time, dan dapatkan pelayanan lebih teratur.</p>
        <div className="hero-actions">
          <button className="hero-cta primary" onClick={() => setPage(user?(user.role==='admin'?'antrian':'dokter'):'login')}>{user?'Buka Dashboard →':'Mulai Sekarang →'}</button>
          <button className="hero-cta ghost" onClick={() => setPage('ambil')}>Ambil Antrian</button>
        </div>
      </section>
      <div className="stats-strip">
        <div className="stats-inner">
          <div className="stat-item"><div className="stat-val t">{stats.total}</div><div className="stat-lbl">Total Antrian</div></div>
          <div className="stat-item"><div className="stat-val g">{stats.dipanggil}</div><div className="stat-lbl">Sedang Dilayani</div></div>
          <div className="stat-item"><div className="stat-val w">{stats.selesai}</div><div className="stat-lbl">Selesai Hari Ini</div></div>
        </div>
      </div>
      <section className="features-section">
        <div className="sec-header">
          <div className="sec-label">Fitur Utama</div>
          <div className="sec-title">Semua yang dibutuhkan klinik modern</div>
          <div className="sec-desc">Sederhana, cepat, mudah digunakan</div>
        </div>
        <div className="feat-grid">
          {[{n:'01',icon:'🎫',t:'Antrian Digital',d:'Ambil nomor tanpa antre fisik.'},{n:'02',icon:'📡',t:'Status Real-Time',d:'Pantau antrian secara langsung.'},{n:'03',icon:'🖥️',t:'Dashboard Admin',d:'Kontrol penuh antrian klinik.'},{n:'04',icon:'🩺',t:'Portal Dokter',d:'Pantau daftar pasien hari ini.'}].map(f=>(
            <div className="feat-item" key={f.n}><div className="feat-num">{f.n}</div><div className="feat-icon">{f.icon}</div><div className="feat-title">{f.t}</div><div className="feat-desc">{f.d}</div></div>
          ))}
        </div>
      </section>
      <section className="role-section">
        <div className="sec-header">
          <div className="sec-label">Masuk sebagai</div>
          <div className="sec-title" style={{color:'var(--carbon)'}}>Pilih peran Anda</div>
        </div>
        <div className="role-grid">
          {[{icon:'🙋',bg:'var(--teal-light)',title:'Pasien',desc:'Ambil nomor antrian secara digital.',link:'Ambil antrian →',pg:'ambil'},{icon:'🖥️',bg:'#f0f7f7',title:'Admin',desc:'Kelola antrian dan data pasien.',link:'Login admin →',pg:'login'},{icon:'👨‍⚕️',bg:'var(--teal-light)',title:'Dokter',desc:'Lihat daftar pasien hari ini.',link:'Login dokter →',pg:'login'}].map(r=>(
            <div className="role-card" key={r.title} onClick={()=>setPage(r.pg)}>
              <div className="role-icon" style={{background:r.bg}}>{r.icon}</div>
              <h3>{r.title}</h3><p>{r.desc}</p>
              <button className="role-link">{r.link}</button>
            </div>
          ))}
        </div>
      </section>
      <div className="home-footer">
        <div className="footer-brand">Klinik <span>Satt Sett</span> Sehat</div>
        <div className="footer-copy">© 2025 Smart Queue System</div>
      </div>
    </div>
  );
}

function AmbilPage({ setPage }) {
  const [form, setForm] = useState({ nama: '', keluhan: '', nik: '' });
  const [ticket, setTicket] = useState(null);
  const [stats, setStats] = useState({ dipanggil: null, menunggu: 0, total: 0 });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    api('/antrian').then(data => {
      setStats({ dipanggil: data.find(a=>a.status==='Dipanggil'), menunggu: data.filter(a=>a.status==='Menunggu').length, total: data.length });
    }).catch(() => {});
  }, [ticket]);

  const handleAmbil = async () => {
    if (!form.nama) return setAlert({ type: 'error', msg: 'Nama wajib diisi!' });
    if (!form.nik) return setAlert({ type: 'error', msg: 'NIK wajib diisi!' });
    if (!/^\d{16}$/.test(form.nik)) return setAlert({ type: 'error', msg: 'NIK harus berupa 16 digit angka!' });
    try {
      setLoading(true); setAlert(null);
      const data = await api('/antrian', 'POST', form);
      setTicket(data); setForm({ nama: '', keluhan: '', nik: '' });
    } catch (err) { setAlert({ type: 'error', msg: err.message }); }
    finally { setLoading(false); }
  };

  return (
    <div className="inner-page">
      <div className="page-header">
        <div className="page-header-icon" style={{background:'var(--teal-light)'}}>🙋</div>
        <div><h2>Ambil Antrian</h2><p>Daftarkan nama dan dapatkan nomor antrian</p></div>
      </div>
      <div className="summary-row">
        <div className="summary-box"><div className="num num-teal">{stats.dipanggil?'A'+stats.dipanggil.nomor:'—'}</div><div className="lbl">Dipanggil</div></div>
        <div className="summary-box"><div className="num num-mid">{stats.menunggu*5}</div><div className="lbl">Est. Tunggu (mnt)</div></div>
        <div className="summary-box"><div className="num num-gray">{stats.total}</div><div className="lbl">Total Antrian</div></div>
      </div>
      {ticket && (
        <div className="ticket-box">
          <div className="ticket-label">Nomor Antrian Anda</div>
          <div className="ticket-num">A{ticket.nomor}</div>
          <div className="ticket-name">{ticket.nama}</div>
          <div style={{fontSize:12,color:'var(--teal-mid)',marginTop:8}}>NIK: {ticket.nik}</div>
        </div>
      )}
      {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}
      <div className="card">
        <div className="card-title">📝 Form Pendaftaran</div>
        <div className="form-group">
          <label>NIK (16 Digit)</label>
          <input placeholder="Masukkan 16 digit NIK" value={form.nik} onChange={e=>setForm({...form,nik:e.target.value})} />
        </div>
        <div className="form-group"><label>Nama Lengkap</label><input placeholder="Masukkan nama lengkap" value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})} /></div>
        <div className="form-group"><label>Keluhan</label><input placeholder="Keluhan utama (opsional)" value={form.keluhan} onChange={e=>setForm({...form,keluhan:e.target.value})} /></div>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={handleAmbil} disabled={loading}>{loading?'Loading...':'🎫 Ambil Nomor Antrian'}</button>
          <button className="btn btn-ghost" onClick={()=>setPage('home')}>← Beranda</button>
        </div>
      </div>
      <div className="info-box blue"><span>ℹ️</span><div>Harap tetap berada di area klinik. Estimasi <strong>5 menit</strong> per pasien.</div></div>
    </div>
  );
}

function AntrianPage({ setPage }) {
  const [antrian, setAntrian] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [alert, setAlert] = useState(null);

  const load = async () => {
    try { const data = await api('/antrian'); setAntrian(data); }
    catch (err) { setAlert({ type: 'error', msg: err.message }); }
    finally { setLoading(false); }
  };
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  const panggil = async () => { try { await api('/antrian/panggil','POST'); load(); } catch(err){alert(err.message);} };
  const reset = async () => { if(!confirm('Reset semua antrian?'))return; try{await api('/antrian/reset','POST');load();}catch(err){alert(err.message);} };
  const hapus = async (id) => { if(!confirm('Hapus antrian ini?'))return; try{await api(`/antrian/${id}`,'DELETE');load();}catch(err){alert(err.message);} };
  const openEdit = (item) => { setModal({type:'edit',item}); setEditForm({nama:item.nama,keluhan:item.keluhan||'',status:item.status,nik:item.nik||''}); };
  const saveEdit = async () => { try{await api(`/antrian/${modal.item.id}`,'PUT',editForm);setModal(null);load();}catch(err){alert(err.message);} };

  const total=antrian.length, dipanggil=antrian.filter(a=>a.status==='Dipanggil').length, selesai=antrian.filter(a=>a.status==='Selesai').length;

  return (
    <div className="inner-page" style={{maxWidth:900}}>
      <div className="page-header">
        <div className="page-header-icon" style={{background:'#f0f7f7'}}>🖥️</div>
        <div><h2>Kelola Antrian</h2><p>Dashboard Admin</p></div>
      </div>
      <div className="summary-row">
        <div className="summary-box"><div className="num num-teal">{total}</div><div className="lbl">Total</div></div>
        <div className="summary-box"><div className="num num-mid">{dipanggil}</div><div className="lbl">Dipanggil</div></div>
        <div className="summary-box"><div className="num num-gray">{selesai}</div><div className="lbl">Selesai</div></div>
        <div className="summary-box"><div className="num num-teal">{total-selesai-dipanggil}</div><div className="lbl">Menunggu</div></div>
      </div>
      {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}
      <div className="card">
        <div className="card-title">⚙️ Kontrol</div>
        <div className="btn-row">
          <button className="btn btn-success" onClick={panggil}>📢 Panggil Berikutnya</button>
          <button className="btn btn-danger" onClick={reset}>🔄 Reset</button>
          <button className="btn btn-ghost" onClick={load}>🔃 Refresh</button>
          <button className="btn btn-ghost" onClick={()=>setPage('home')}>🏠 Beranda</button>
        </div>
      </div>
      <div className="card">
        <div className="card-title">📋 Daftar Antrian</div>
        {loading?<div className="loading">Memuat...</div>:antrian.length===0?<div className="empty-state"><div className="icon">🗒️</div><p>Belum ada antrian</p></div>:antrian.map(a=>(
          <div key={a.id} className={`antrian-item ${a.status==='Dipanggil'?'dipanggil':a.status==='Selesai'?'selesai':''}`}>
            <div className="antrian-num-box">A{a.nomor}</div>
            <div className="antrian-info">
              <div className="antrian-name">{a.nama} <span style={{fontSize:12,fontWeight:300,color:'var(--gray-400)'}}>(NIK: {a.nik || '-'})</span></div>
              <div className="antrian-est">{a.keluhan&&`Keluhan: ${a.keluhan}`}</div>
            </div>
            <span className={`badge badge-${a.status==='Dipanggil'?'call':a.status==='Selesai'?'done':'wait'}`}>{a.status}</span>
            <div className="antrian-actions">
              <button className="btn btn-warn btn-sm" onClick={()=>openEdit(a)}>✏️</button>
              <button className="btn btn-danger btn-sm" onClick={()=>hapus(a.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
      {modal?.type==='edit'&&(
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">Edit Antrian A{modal.item.nomor}</div><button className="modal-close" onClick={()=>setModal(null)}>✕</button></div>
            <div className="form-group"><label>NIK</label><input value={editForm.nik} onChange={e=>setEditForm({...editForm,nik:e.target.value})} /></div>
            <div className="form-group"><label>Nama</label><input value={editForm.nama} onChange={e=>setEditForm({...editForm,nama:e.target.value})} /></div>
            <div className="form-group"><label>Keluhan</label><input value={editForm.keluhan} onChange={e=>setEditForm({...editForm,keluhan:e.target.value})} /></div>
            <div className="form-group"><label>Status</label>
              <select value={editForm.status} onChange={e=>setEditForm({...editForm,status:e.target.value})}>
                <option>Menunggu</option><option>Dipanggil</option><option>Selesai</option>
              </select>
            </div>
            <div className="btn-row"><button className="btn btn-primary" onClick={saveEdit}>Simpan</button><button className="btn btn-ghost" onClick={()=>setModal(null)}>Batal</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

function PasienPage({ setPage }) {
  const [pasien, setPasien] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({nama:'',nik:'',tglLahir:'',jenisKelamin:'Laki-laki',alamat:'',noTelp:''});
  const [search, setSearch] = useState('');
  const [alert, setAlert] = useState(null);

  const load = async (s='') => {
    try { const data = await api(`/pasien?search=${s}`); setPasien(data); }
    catch (err) { setAlert({type:'error',msg:err.message}); }
    finally { setLoading(false); }
  };
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(()=>{load();},[]);

  const openAdd = () => { setForm({nama:'',nik:'',tglLahir:'',jenisKelamin:'Laki-laki',alamat:'',noTelp:''}); setModal({type:'add'}); };
  const openEdit = (item) => { setForm({nama:item.nama,nik:item.nik,tglLahir:item.tgl_lahir||'',jenisKelamin:item.jenis_kelamin,alamat:item.alamat||'',noTelp:item.no_telp||''}); setModal({type:'edit',item}); };
  const save = async () => {
    if(!form.nama||!form.nik) return setAlert({type:'error',msg:'Nama dan NIK wajib diisi!'});
    try {
      if(modal.type==='add') await api('/pasien','POST',form);
      else await api(`/pasien/${modal.item.id}`,'PUT',form);
      setModal(null); setAlert(null); load(search);
    } catch(err){ setAlert({type:'error',msg:err.message}); }
  };
  const hapus = async (id) => { if(!confirm('Hapus pasien?'))return; try{await api(`/pasien/${id}`,'DELETE');load(search);}catch(err){alert(err.message);} };

  return (
    <div className="inner-page" style={{maxWidth:960}}>
      <div className="page-header">
        <div className="page-header-icon" style={{background:'var(--teal-light)'}}>👥</div>
        <div><h2>Data Pasien</h2><p>Manajemen data pasien klinik — CRUD lengkap</p></div>
      </div>
      {alert&&<div className={`alert alert-${alert.type}`}>{alert.msg}</div>}
      <div className="card">
        <div className="btn-row" style={{marginBottom:16}}>
          <button className="btn btn-primary" onClick={openAdd}>➕ Tambah Pasien</button>
          <button className="btn btn-ghost" onClick={()=>setPage('home')}>🏠 Beranda</button>
          <input placeholder="🔍 Cari nama / NIK..." value={search} onChange={e=>{setSearch(e.target.value);load(e.target.value);}}
            style={{marginLeft:'auto',padding:'10px 14px',border:'1.5px solid var(--gray-100)',borderRadius:'var(--radius-xs)',fontFamily:'inherit',fontSize:14,outline:'none',background:'var(--off-white)',width:220}} />
        </div>
        <div className="card-title">📋 Daftar Pasien ({pasien.length})</div>
        {loading?<div className="loading">Memuat...</div>:pasien.length===0?<div className="empty-state"><div className="icon">👥</div><p>Belum ada data pasien</p></div>:(
          <div className="table-wrap">
            <table>
              <thead><tr><th>No</th><th>Nama</th><th>NIK</th><th>Tgl Lahir</th><th>J.K</th><th>No. Telp</th><th>Aksi</th></tr></thead>
              <tbody>
                {pasien.map((p,i)=>(
                  <tr key={p.id}>
                    <td>{i+1}</td><td><strong>{p.nama}</strong></td>
                    <td style={{fontFamily:'monospace',fontSize:13}}>{p.nik}</td>
                    <td>{p.tgl_lahir||'-'}</td><td>{p.jenis_kelamin}</td><td>{p.no_telp||'-'}</td>
                    <td><div className="btn-row"><button className="btn btn-warn btn-sm" onClick={()=>openEdit(p)}>✏️</button><button className="btn btn-danger btn-sm" onClick={()=>hapus(p.id)}>🗑️</button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {modal&&(
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">{modal.type==='add'?'Tambah Pasien':'Edit Pasien'}</div><button className="modal-close" onClick={()=>setModal(null)}>✕</button></div>
            {alert&&<div className={`alert alert-${alert.type}`}>{alert.msg}</div>}
            <div className="form-row">
              <div className="form-group"><label>Nama</label><input value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})} placeholder="Nama lengkap" /></div>
              <div className="form-group"><label>NIK</label><input value={form.nik} onChange={e=>setForm({...form,nik:e.target.value})} placeholder="16 digit NIK" /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Tgl Lahir</label><input type="date" value={form.tglLahir} onChange={e=>setForm({...form,tglLahir:e.target.value})} /></div>
              <div className="form-group"><label>Jenis Kelamin</label>
                <select value={form.jenisKelamin} onChange={e=>setForm({...form,jenisKelamin:e.target.value})}>
                  <option>Laki-laki</option><option>Perempuan</option>
                </select>
              </div>
            </div>
            <div className="form-group"><label>No. Telepon</label><input value={form.noTelp} onChange={e=>setForm({...form,noTelp:e.target.value})} placeholder="08xx-xxxx" /></div>
            <div className="form-group"><label>Alamat</label><input value={form.alamat} onChange={e=>setForm({...form,alamat:e.target.value})} placeholder="Alamat lengkap" /></div>
            <div className="btn-row"><button className="btn btn-primary" onClick={save}>💾 Simpan</button><button className="btn btn-ghost" onClick={()=>setModal(null)}>Batal</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

function DokterPage({ setPage, user }) {
  const [antrian, setAntrian] = useState([]);
  const [loading, setLoading] = useState(true);
  const load = async () => { try{const data=await api('/antrian');setAntrian(data);}finally{setLoading(false);} };
  useEffect(()=>{load();},[]);
  const total=antrian.length, dipanggil=antrian.filter(a=>a.status==='Dipanggil').length, selesai=antrian.filter(a=>a.status==='Selesai').length;
  return (
    <div className="inner-page" style={{maxWidth:900}}>
      <div className="page-header">
        <div className="page-header-icon" style={{background:'var(--teal-light)'}}>👨‍⚕️</div>
        <div><h2>Dashboard Dokter</h2><p>Selamat datang, {user?.nama}</p></div>
      </div>
      <div className="summary-row">
        <div className="summary-box"><div className="num num-teal">{total}</div><div className="lbl">Total Pasien</div></div>
        <div className="summary-box"><div className="num num-mid">{dipanggil}</div><div className="lbl">Diperiksa</div></div>
        <div className="summary-box"><div className="num num-gray">{selesai}</div><div className="lbl">Selesai</div></div>
      </div>
      <div className="card" style={{marginBottom:16}}>
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={load}>🔃 Refresh</button>
          <button className="btn btn-ghost" onClick={()=>setPage('home')}>🏠 Beranda</button>
        </div>
      </div>
      <div className="card">
        <div className="card-title">🩺 Daftar Pasien Hari Ini</div>
        {loading?<div className="loading">Memuat...</div>:antrian.length===0?<div className="empty-state"><div className="icon">🩺</div><p>Belum ada pasien</p></div>:antrian.map(a=>(
          <div key={a.id} className={`antrian-item ${a.status==='Dipanggil'?'dipanggil':a.status==='Selesai'?'selesai':''}`}>
            <div className="antrian-num-box">A{a.nomor}</div>
            <div className="antrian-info">
              <div className="antrian-name">{a.nama} <span style={{fontSize:12,fontWeight:300,color:'var(--gray-400)'}}>(NIK: {a.nik || '-'})</span></div>
              <div className="antrian-est">{a.keluhan&&`Keluhan: ${a.keluhan}`}</div>
            </div>
            <span className={`badge badge-${a.status==='Dipanggil'?'call':a.status==='Selesai'?'done':'wait'}`}>{a.status==='Dipanggil'?'Sedang Diperiksa':a.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('klinik_user');
    return saved ? JSON.parse(saved) : null;
  });
  const renderPage = () => {
    if(page==='home') return <HomePage setPage={setPage} user={user} />;
    if(page==='login'||page==='register') return <AuthPage setUser={setUser} setPage={setPage} mode={page} />;
    if(page==='ambil') return <AmbilPage setPage={setPage} />;
    if(page==='antrian') return user?.role==='admin'?<AntrianPage setPage={setPage} />:<AuthPage setUser={setUser} setPage={setPage} />;
    if(page==='pasien') return user?.role==='admin'?<PasienPage setPage={setPage} />:<AuthPage setUser={setUser} setPage={setPage} />;
    if(page==='dokter') return user?.role==='dokter'?<DokterPage setPage={setPage} user={user} />:<AuthPage setUser={setUser} setPage={setPage} />;
    return <HomePage setPage={setPage} user={user} />;
  };
  return (
    <>
      <StyleTag />
      <Navbar user={user} setPage={setPage} setUser={setUser} />
      {renderPage()}
    </>
  );
}