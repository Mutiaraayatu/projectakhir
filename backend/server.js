const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'smartklinik_secret_2025';

app.use(cors());
app.use(express.json());

// DATABASE
const db = new sqlite3.Database(path.join(__dirname, 'smartklinik.db'), err => {
  if (err) console.error('DB Error:', err.message);
  else console.log('✅ Database SQLite siap!');
});

const run = (sql, params=[]) => new Promise((resolve,reject) => {
  db.run(sql, params, function(err){ if(err)reject(err); else resolve(this); });
});
const get = (sql, params=[]) => new Promise((resolve,reject) => {
  db.get(sql, params, (err,row) => { if(err)reject(err); else resolve(row); });
});
const all = (sql, params=[]) => new Promise((resolve,reject) => {
  db.all(sql, params, (err,rows) => { if(err)reject(err); else resolve(rows); });
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL, username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'admin',
    created_at TEXT DEFAULT (datetime('now','localtime'))
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS antrian (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nomor INTEGER NOT NULL, nama TEXT NOT NULL,
    keluhan TEXT DEFAULT '', status TEXT DEFAULT 'Menunggu',
    nik TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now','localtime'))
  )`);
  db.run(`ALTER TABLE antrian ADD COLUMN nik TEXT DEFAULT ''`, (err) => {
    // Abaikan jika kolom nik sudah ada
  });
  db.run(`CREATE TABLE IF NOT EXISTS pasien (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL, nik TEXT NOT NULL UNIQUE,
    tgl_lahir TEXT, jenis_kelamin TEXT DEFAULT 'Laki-laki',
    alamat TEXT, no_telp TEXT,
    created_at TEXT DEFAULT (datetime('now','localtime'))
  )`);
  db.get('SELECT COUNT(*) as total FROM users', [], (err, row) => {
    if (row && row.total === 0) {
      db.run('INSERT INTO users (nama,username,password,role) VALUES (?,?,?,?)',
        ['Administrator','admin',bcrypt.hashSync('123',10),'admin']);
      db.run('INSERT INTO users (nama,username,password,role) VALUES (?,?,?,?)',
        ['Dr. Satt Sett','dokter',bcrypt.hashSync('123',10),'dokter']);
      console.log('✅ User default: admin/123 dan dokter/123');
    }
  });
});

// AUTH MIDDLEWARE
const authMiddleware = (req,res,next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if(!token) return res.status(401).json({message:'Token tidak ditemukan!'});
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(401).json({message:'Token tidak valid!'}); }
};
const adminOnly = (req,res,next) => {
  if(req.user.role!=='admin') return res.status(403).json({message:'Akses ditolak!'});
  next();
};

// AUTH
app.post('/api/auth/register', async (req,res) => {
  try {
    const {nama,username,password,role,secretCode} = req.body;
    if(!nama||!username||!password||!role) return res.status(400).json({message:'Semua field wajib diisi!'});
    if((role === 'admin' || role === 'dokter') && secretCode !== 'klinik123') {
      return res.status(403).json({message:'Kode otorisasi tidak valid!'});
    }
    const existing = await get('SELECT id FROM users WHERE username=?',[username]);
    if(existing) return res.status(400).json({message:'Username sudah digunakan!'});
    await run('INSERT INTO users (nama,username,password,role) VALUES (?,?,?,?)',[nama,username,bcrypt.hashSync(password,10),role]);
    res.status(201).json({message:'Akun berhasil dibuat!'});
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.post('/api/auth/login', async (req,res) => {
  try {
    const {username,password} = req.body;
    const user = await get('SELECT * FROM users WHERE username=?',[username]);
    if(!user||!bcrypt.compareSync(password,user.password))
      return res.status(401).json({message:'Username atau password salah!'});
    const token = jwt.sign({id:user.id,nama:user.nama,username:user.username,role:user.role}, JWT_SECRET, {expiresIn:'24h'});
    res.json({token, user:{id:user.id,nama:user.nama,username:user.username,role:user.role}});
  } catch(err){ res.status(500).json({message:err.message}); }
});

// ANTRIAN
app.get('/api/antrian', async (req,res) => {
  try { res.json(await all('SELECT * FROM antrian ORDER BY nomor ASC')); }
  catch(err){ res.status(500).json({message:err.message}); }
});

app.post('/api/antrian', async (req,res) => {
  try {
    let {nama,keluhan,nik} = req.body;
    if(!nama) return res.status(400).json({message:'Nama wajib diisi!'});
    if(!nik) return res.status(400).json({message:'NIK wajib diisi!'});

    // Cek jika pasien sudah terdaftar, atau buat data baru
    const patient = await get('SELECT * FROM pasien WHERE nik=?',[nik]);
    if(patient) {
      nama = patient.nama; // Gunakan nama terdaftar agar konsisten
    } else {
      await run('INSERT INTO pasien (nama,nik) VALUES (?,?)',[nama,nik]);
    }

    const today = new Date().toISOString().split('T')[0];
    const maxNomor = await get("SELECT MAX(nomor) as maxVal FROM antrian WHERE date(created_at)=?",[today]);
    const nomor = (maxNomor.maxVal || 0) + 1;

    const result = await run('INSERT INTO antrian (nomor,nama,keluhan,status,nik) VALUES (?,?,?,?,?)',[nomor,nama,keluhan||'','Menunggu',nik]);
    res.status(201).json(await get('SELECT * FROM antrian WHERE id=?',[result.lastID]));
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.put('/api/antrian/:id', authMiddleware, async (req,res) => {
  try {
    const {nama,keluhan,status,nik} = req.body;
    await run('UPDATE antrian SET nama=?,keluhan=?,status=?,nik=? WHERE id=?',[nama,keluhan,status,nik||'',req.params.id]);
    res.json(await get('SELECT * FROM antrian WHERE id=?',[req.params.id]));
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.delete('/api/antrian/:id', authMiddleware, adminOnly, async (req,res) => {
  try { await run('DELETE FROM antrian WHERE id=?',[req.params.id]); res.json({message:'Antrian dihapus!'}); }
  catch(err){ res.status(500).json({message:err.message}); }
});

app.post('/api/antrian/panggil', authMiddleware, adminOnly, async (req,res) => {
  try {
    await run("UPDATE antrian SET status='Selesai' WHERE status='Dipanggil'");
    const next = await get("SELECT * FROM antrian WHERE status='Menunggu' ORDER BY nomor ASC LIMIT 1");
    if(!next) return res.status(400).json({message:'Tidak ada antrian menunggu!'});
    await run("UPDATE antrian SET status='Dipanggil' WHERE id=?",[next.id]);
    res.json(await get('SELECT * FROM antrian WHERE id=?',[next.id]));
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.post('/api/antrian/reset', authMiddleware, adminOnly, async (req,res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    await run("DELETE FROM antrian WHERE date(created_at)=?",[today]);
    res.json({message:'Antrian direset!'});
  } catch(err){ res.status(500).json({message:err.message}); }
});

// PASIEN
app.get('/api/pasien', authMiddleware, async (req,res) => {
  try {
    const s = req.query.search||'';
    res.json(await all('SELECT * FROM pasien WHERE nama LIKE ? OR nik LIKE ? ORDER BY created_at DESC',[`%${s}%`,`%${s}%`]));
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.get('/api/pasien/:id', authMiddleware, async (req,res) => {
  try {
    const row = await get('SELECT * FROM pasien WHERE id=?',[req.params.id]);
    if(!row) return res.status(404).json({message:'Pasien tidak ditemukan!'});
    res.json(row);
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.post('/api/pasien', authMiddleware, adminOnly, async (req,res) => {
  try {
    const {nama,nik,tglLahir,jenisKelamin,alamat,noTelp} = req.body;
    if(!nama||!nik) return res.status(400).json({message:'Nama dan NIK wajib diisi!'});
    if(await get('SELECT id FROM pasien WHERE nik=?',[nik])) return res.status(400).json({message:'NIK sudah terdaftar!'});
    const result = await run('INSERT INTO pasien (nama,nik,tgl_lahir,jenis_kelamin,alamat,no_telp) VALUES (?,?,?,?,?,?)',[nama,nik,tglLahir,jenisKelamin,alamat,noTelp]);
    res.status(201).json(await get('SELECT * FROM pasien WHERE id=?',[result.lastID]));
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.put('/api/pasien/:id', authMiddleware, adminOnly, async (req,res) => {
  try {
    const {nama,nik,tglLahir,jenisKelamin,alamat,noTelp} = req.body;
    await run('UPDATE pasien SET nama=?,nik=?,tgl_lahir=?,jenis_kelamin=?,alamat=?,no_telp=? WHERE id=?',[nama,nik,tglLahir,jenisKelamin,alamat,noTelp,req.params.id]);
    res.json(await get('SELECT * FROM pasien WHERE id=?',[req.params.id]));
  } catch(err){ res.status(500).json({message:err.message}); }
});

app.delete('/api/pasien/:id', authMiddleware, adminOnly, async (req,res) => {
  try { await run('DELETE FROM pasien WHERE id=?',[req.params.id]); res.json({message:'Pasien dihapus!'}); }
  catch(err){ res.status(500).json({message:err.message}); }
});

// Serve frontend build (React)
app.use(express.static(path.join(__dirname, '../frontend/dist')));

app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

app.listen(PORT, () => console.log(`🚀 Server berjalan di port ${PORT}`));