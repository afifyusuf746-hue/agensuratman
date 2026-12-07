'use client';

import { useMemo, useState } from "react";

const initialPosts = [
  { id: 1, title: "3 kebiasaan kecil yang mengubah produktivitas", pillar: "Edukasi", platform: ["TikTok", "Instagram", "YouTube"], status: "Siap tayang", date: "08 Des 2026", risk: "Normal", format: "Video pendek" },
  { id: 2, title: "Fakta menarik yang jarang diketahui", pillar: "Fakta unik", platform: ["Facebook", "Threads", "X"], status: "Dalam produksi", date: "08 Des 2026", risk: "Normal", format: "Carousel / teks" },
  { id: 3, title: "Cerita inspiratif: mulai dari langkah pertama", pillar: "Inspirasi", platform: ["TikTok", "Instagram", "Facebook"], status: "Perlu review", date: "09 Des 2026", risk: "Perlu pemeriksaan", format: "Video pendek" },
  { id: 4, title: "Tips mengelola waktu untuk kreator", pillar: "Edukasi", platform: ["YouTube", "Threads", "X"], status: "Ide", date: "10 Des 2026", risk: "Normal", format: "Video / thread" },
];

const platforms = [
  { name: "TikTok", mark: "♪", color: "#171717" },
  { name: "Instagram", mark: "◎", color: "#d9468f" },
  { name: "YouTube", mark: "▶", color: "#e53935" },
  { name: "Facebook", mark: "f", color: "#2875df" },
  { name: "Threads", mark: "@", color: "#303030" },
  { name: "X", mark: "𝕏", color: "#111111" },
];

const nav = ["Ringkasan", "Kalender konten", "Studio konten", "Agen AI", "Publikasi", "Analitik", "Pengaturan"];

function Icon({ children }) { return <span className="icon" aria-hidden="true">{children}</span>; }

export default function Home() {
  const [active, setActive] = useState("Ringkasan");
  const [filter, setFilter] = useState("Semua");
  const [posts, setPosts] = useState(initialPosts);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [pillar, setPillar] = useState("Edukasi");
  const [notice, setNotice] = useState("");

  const visiblePosts = useMemo(() => filter === "Semua" ? posts : posts.filter(p => p.status === filter), [filter, posts]);

  function addPost(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setPosts([{ id: Date.now(), title: title.trim(), pillar, platform: ["TikTok", "Instagram", "YouTube"], status: "Ide", date: "Belum dijadwalkan", risk: "Normal", format: "Belum ditentukan" }, ...posts]);
    setTitle("");
    setShowModal(false);
    setNotice("Ide konten berhasil ditambahkan ke Studio Konten.");
    setTimeout(() => setNotice(""), 3500);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">A<span>✦</span></div>
          <div><strong>AGEN<span>SURATMAN</span></strong><small>AI MEDIA HOUSE</small></div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace"><div className="workspace-avatar">A</div><div><b>Media House Utama</b><small>Free workspace</small></div><span className="chevron">⌄</span></div>
        <nav className="nav-list" aria-label="Navigasi utama">
          {nav.map((item, i) => <button key={item} className={`nav-item ${active === item ? "active" : ""}`} onClick={() => setActive(item)}><Icon>{["▦", "▤", "✎", "✧", "↗", "▥", "⚙"][i]}</Icon>{item}{item === "Agen AI" && <span className="soon">12</span>}</button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon">✦</div><b>Butuh bantuan?</b><p>Bangun sistem konten yang konsisten, satu langkah setiap hari.</p><button onClick={() => setNotice("Panduan penggunaan akan ditambahkan pada tahap berikutnya.")}>Lihat panduan <span>→</span></button></div>
          <div className="profile"><div className="profile-avatar">AS</div><div><b>Admin</b><small>Owner workspace</small></div><span className="chevron">•••</span></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div>
          <div className="top-actions"><span className="system-status"><i></i> Sistem aktif</span><button className="icon-button" aria-label="Notifikasi">♧</button><div className="top-avatar">AS</div></div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><div className="eyebrow">SENIN, 7 DESEMBER 2026</div><h1>{active === "Ringkasan" ? "Selamat datang di Media House." : active}</h1><p className="subtitle">{active === "Ringkasan" ? "Pusat kendali untuk merencanakan, memproduksi, dan mengembangkan konten Anda." : "Kelola aktivitas " + active.toLowerCase() + " dari satu tempat."}</p></div>
            <button className="primary-button" onClick={() => setShowModal(true)}><span>＋</span> Buat konten</button>
          </div>

          <div className="platform-strip">
            <div className="platform-heading"><b>Platform Anda</b><span>6 kanal distribusi</span></div>
            <div className="platforms">{platforms.map(p => <div className="platform" key={p.name}><div className="platform-mark" style={{background:p.color}}>{p.mark}</div><span>{p.name}</span><i className="platform-dot"></i></div>)}</div>
            <button className="manage-link" onClick={() => setActive("Pengaturan")}>Kelola akun <span>→</span></button>
          </div>

          <div className="section-heading"><div><h2>Performa workspace</h2><p>Pantau aktivitas produksi konten Anda.</p></div><button className="period-button">7 hari terakhir⌄</button></div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Total konten</span><span className="stat-icon lavender">▤</span></div><strong>{posts.length + 28}</strong><small><em>+12%</em> dari periode sebelumnya</small><div className="sparkline"><span style={{height:"35%"}}/><span style={{height:"48%"}}/><span style={{height:"42%"}}/><span style={{height:"65%"}}/><span style={{height:"52%"}}/><span style={{height:"78%"}}/><span style={{height:"92%"}}/></div></div>
            <div className="stat-card"><div className="stat-top"><span>Siap dipublikasikan</span><span className="stat-icon mint">↗</span></div><strong>{posts.filter(p => p.status === "Siap tayang").length + 6}</strong><small><em>+3 konten</em> minggu ini</small><div className="mini-progress"><i style={{width:"68%"}}/></div></div>
            <div className="stat-card"><div className="stat-top"><span>Menunggu review</span><span className="stat-icon peach">◷</span></div><strong>{posts.filter(p => p.status === "Perlu review").length + 2}</strong><small className="muted">Perlu pemeriksaan kualitas</small><div className="mini-progress orange"><i style={{width:"32%"}}/></div></div>
            <div className="stat-card"><div className="stat-top"><span>Platform aktif</span><span className="stat-icon blue">◎</span></div><strong>6<span className="out-of">/6</span></strong><small><em>Siap dikonfigurasi</em></small><div className="platform-mini">{platforms.map(p=><i key={p.name} style={{background:p.color}}>{p.mark}</i>)}</div></div>
          </div>

          <div className="lower-grid">
            <section className="panel content-panel">
              <div className="panel-heading"><div><h2>Konten terbaru</h2><p>Daftar pekerjaan di content pipeline Anda.</p></div><button className="text-button" onClick={() => setActive("Studio konten")}>Lihat semua <span>→</span></button></div>
              <div className="filters">{["Semua","Ide","Dalam produksi","Perlu review","Siap tayang"].map(f=><button key={f} onClick={()=>setFilter(f)} className={filter===f?"selected":""}>{f}</button>)}</div>
              <div className="table-wrap"><table><thead><tr><th>JUDUL KONTEN</th><th>PILAR</th><th>STATUS</th><th>JADWAL</th></tr></thead><tbody>
                {visiblePosts.map(p=><tr key={p.id}><td><div className="post-title"><div className="post-thumb">{p.pillar==="Edukasi"?"✦":p.pillar==="Inspirasi"?"◈":"✧"}</div><div><b>{p.title}</b><small>{p.format} · {p.platform.slice(0,2).join(", ")}</small></div></div></td><td><span className="pillar">{p.pillar}</span></td><td><span className={`status ${p.status==="Siap tayang"?"ready":p.status==="Perlu review"?"review":p.status==="Dalam produksi"?"production":"idea"}`}><i></i>{p.status}</span></td><td className="date-cell">{p.date}</td></tr>)}
              </tbody></table>{visiblePosts.length===0&&<div className="empty">Belum ada konten pada status ini.</div>}</div>
              <div className="panel-footer"><span>Menampilkan {visiblePosts.length} dari {posts.length} konten contoh</span><button onClick={()=>setFilter("Semua")}>Reset filter</button></div>
            </section>
            <section className="right-column">
              <div className="panel agent-panel"><div className="panel-heading"><div><h2>AI Content Team</h2><p>Tim agen virtual Anda.</p></div><span className="sparkle">✧</span></div>
                <div className="agent-list">{[["✧","Trend Researcher","Mencari tren & topik"],["✎","Scriptwriter","Menyusun naskah konten"],["◈","Quality Controller","Memeriksa kualitas konten"]].map(a=><div className="agent" key={a[1]}><div className="agent-icon">{a[0]}</div><div><b>{a[1]}</b><small>{a[2]}</small></div><span className="agent-state">Siap</span></div>)}</div>
                <button className="outline-button" onClick={()=>setActive("Agen AI")}>Lihat semua agen <span>→</span></button>
              </div>
              <div className="review-card"><div className="review-symbol">!</div><div><b>Human review tetap penting</b><p>Konten sensitif akan ditahan untuk persetujuan manual sebelum dipublikasikan.</p><button onClick={()=>setFilter("Perlu review")}>Periksa antrean <span>→</span></button></div></div>
            </section>
          </div>
          <footer className="footer"><span>© 2026 Agensuratman AI Media House</span><span>Versi awal · Dashboard prototype</span></footer>
        </div>
      </section>

      {notice && <div className="toast">✓ {notice}</div>}
      {showModal && <div className="modal-backdrop" onClick={()=>setShowModal(false)}><form className="modal" onSubmit={addPost} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="eyebrow">CONTENT STUDIO</span><h2>Buat ide konten baru</h2></div><button type="button" className="close" onClick={()=>setShowModal(false)}>×</button></div><label>Judul / topik konten<input autoFocus value={title} onChange={e=>setTitle(e.target.value)} placeholder="Contoh: 5 tips produktif di pagi hari" required /></label><label>Pilar konten<select value={pillar} onChange={e=>setPillar(e.target.value)}><option>Edukasi</option><option>Fakta unik</option><option>Inspirasi</option><option>Hiburan</option><option>Teknologi</option></select></label><div className="modal-note">Ide baru akan disimpan dengan status <b>Ide</b>. Integrasi AI dan database akan diaktifkan pada tahap berikutnya.</div><div className="modal-actions"><button type="button" className="cancel-button" onClick={()=>setShowModal(false)}>Batal</button><button className="primary-button" type="submit">Simpan ide <span>→</span></button></div></form></div>}
    </main>
  );
}
