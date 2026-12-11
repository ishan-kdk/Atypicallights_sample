import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Image as ImageIcon, Menu, UploadCloud, X } from "lucide-react";
import { api } from "./api";

type Photo = {
  id: string; title: string; slug: string; description?: string; altText?: string;
  location?: string; camera?: string; lens?: string; captureDate?: string;
  status: "DRAFT" | "PUBLISHED" | "TRASHED"; featured: boolean;
  displayUrl: string; thumbnailUrl: string; width?: number; height?: number;
};

function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="site">
      <header className="nav">
        <Link className="wordmark" to="/">ATYPICAL <span>LIGHTS</span></Link>
        <button className="menu-button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
          <Link to="/collections" onClick={() => setOpen(false)}>Collections</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer><span>ATYPICAL LIGHTS</span><span>Nature, observed.</span></footer>
    </div>
  );
}

function Home() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  useEffect(() => { api<{items: Photo[]}>("/api/photos?pageSize=12").then(d => setPhotos(d.items)).catch(() => setPhotos([])); }, []);
  return (
    <Shell>
      <section className="hero">
        <div className="hero-mark"><span>01</span><span>Nature photography</span></div>
        {photos[0] ? <img src={photos[0].displayUrl} alt={photos[0].altText || photos[0].title} /> : <div className="hero-placeholder"><ImageIcon size={42} /><span>No photographs published yet</span></div>}
        <div className="hero-copy">
          <p>Field notes and quiet encounters</p>
          <h1>Finding wonder<br />in the overlooked.</h1>
        </div>
      </section>
      <section className="intro">
        <p className="eyebrow">The portfolio</p>
        <h2>Nature photography shaped by patience, place, and light.</h2>
        <Link className="text-link" to="/gallery">Explore the gallery <ArrowRight size={16} /></Link>
      </section>
      {photos.length > 0 && <section className="photo-section">
        <div className="section-heading"><p className="eyebrow">Selected work</p><h2>Recent observations</h2></div>
        <div className="masonry">{photos.map(photo => <Link className="photo-card" key={photo.id} to={`/photo/${photo.slug}`}><img loading="lazy" src={photo.thumbnailUrl} alt={photo.altText || photo.title} /><div><h3>{photo.title}</h3><span>View photograph</span></div></Link>)}</div>
      </section>}
      <section className="cta"><p className="eyebrow">Commissions & enquiries</p><h2>Let’s create something<br />connected to the wild.</h2><Link className="button" to="/contact">Get in touch</Link></section>
    </Shell>
  );
}

function Gallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  useEffect(() => {
    api<{items: Photo[]}>(`/api/photos?pageSize=100&search=${encodeURIComponent(search)}&sort=${sort}`).then(d => setPhotos(d.items)).catch(() => setPhotos([]));
  }, [search, sort]);
  return <Shell><section className="page-head"><p className="eyebrow">Archive</p><h1>Gallery</h1></section><div className="gallery-tools"><input aria-label="Search photographs" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search photographs" /><select value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="featured">Featured</option></select></div>{photos.length ? <div className="masonry gallery-grid">{photos.map(photo => <Link className="photo-card" key={photo.id} to={`/photo/${photo.slug}`}><img loading="lazy" src={photo.thumbnailUrl} alt={photo.altText || photo.title} /><div><h3>{photo.title}</h3></div></Link>)}</div> : <div className="empty-state"><ImageIcon /><h2>No photographs found</h2><p>Published photographs will appear here.</p></div>}</Shell>;
}

function PhotoDetail() {
  const { id } = useParams();
  const [photo, setPhoto] = useState<Photo | null>(null);
  useEffect(() => { if (id) api<{item: Photo}>(`/api/photos/${id}`).then(d => setPhoto(d.item)).catch(() => setPhoto(null)); }, [id]);
  if (!photo) return <Shell><div className="empty-state"><h1>Photograph not found</h1></div></Shell>;
  return <Shell><article className="detail"><Link className="back-link" to="/gallery"><ArrowLeft size={16} /> Gallery</Link><div className="detail-image"><img src={photo.displayUrl} alt={photo.altText || photo.title} /></div><div className="detail-copy"><p className="eyebrow">Field record</p><h1>{photo.title}</h1>{photo.description && <p className="description">{photo.description}</p>}<dl>{photo.location && <><dt>Location</dt><dd>{photo.location}</dd></>}{photo.camera && <><dt>Camera</dt><dd>{photo.camera}</dd></>}{photo.lens && <><dt>Lens</dt><dd>{photo.lens}</dd></>}{photo.captureDate && <><dt>Captured</dt><dd>{new Date(photo.captureDate).toLocaleDateString()}</dd></>}</dl></div></article></Shell>;
}

function Collections() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { api<{items:any[]}>("/api/collections").then(d => setItems(d.items)).catch(() => setItems([])); }, []);
  return <Shell><section className="page-head"><p className="eyebrow">Stories by place</p><h1>Collections</h1></section>{items.length ? <div className="collection-grid">{items.map((item) => <article key={item.id} className="collection-card">{item.coverUrl ? <img src={item.coverUrl} alt="" /> : <div className="hero-placeholder" />}<p>{item.description}</p><h2>{item.name}</h2></article>)}</div> : <div className="empty-state"><h2>No collections yet</h2><p>Collections will appear once published.</p></div>}</Shell>;
}

function About() {
  return <Shell><section className="editorial"><p className="eyebrow">About</p><h1>Attentive to the<br />quiet details.</h1><div className="editorial-body"><p>ATYPICAL LIGHTS is an independent nature photography practice focused on the patterns, scale, and fleeting light found in the natural world.</p><p>Each photograph begins with observation: time spent in a place, learning its rhythms, and waiting for a scene to reveal itself.</p></div></section></Shell>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try { await api("/api/contact", { method: "POST", body: JSON.stringify(data) }); setSent(true); } catch (err) { setError((err as Error).message); }
  }
  return <Shell><section className="contact-page"><div><p className="eyebrow">Enquiries</p><h1>Start a conversation.</h1><p>For print requests, commissions, licensing, or field collaborations, send a note.</p></div>{sent ? <div className="success"><h2>Message received.</h2><p>Thank you for reaching out.</p></div> : <form className="contact-form" onSubmit={submit}><label>Name<input name="name" required minLength={2} /></label><label>Email<input name="email" type="email" required /></label><label>Subject<input name="subject" /></label><label>Message<textarea name="message" required minLength={10} /></label>{error && <p className="form-error">{error}</p>}<button className="button" type="submit">Send message</button></form>}</section></Shell>;
}

function AdminLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try { await api("/api/auth/login", { method: "POST", body: JSON.stringify(data) }); navigate("/admin"); } catch (err) { setError((err as Error).message); }
  }
  return <main className="login-page"><form className="login-card" onSubmit={submit}><Link className="wordmark" to="/">ATYPICAL <span>LIGHTS</span></Link><p className="eyebrow">Private administration</p><h1>Welcome back.</h1><label>Email<input name="email" type="email" required /></label><label>Password<input name="password" type="password" required /></label>{error && <p className="form-error">{error}</p>}<button className="button" type="submit">Sign in</button></form></main>;
}

function Admin() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<any>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [uploading, setUploading] = useState(false);
  useEffect(() => {
    api<{user:any}>("/api/auth/me").then(d => { setUser(d.user); return api<any>("/api/admin/dashboard"); }).then(setDashboard).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);
  async function loadPhotos() { try { const d = await api<{items:Photo[]}>("/api/photos?pageSize=100"); setPhotos(d.items); } catch {} }
  useEffect(() => { if (user) loadPhotos(); }, [user]);
  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    const form = new FormData();
    Array.from(files).forEach(file => form.append("images", file));
    try {
      await fetch("/api/photos", { method: "POST", body: form, credentials: "include" });
      await loadPhotos();
    } finally { setUploading(false); }
  }
  async function publish(photo: Photo) { await api(`/api/photos/${photo.id}/publish`, { method: "PATCH", body: JSON.stringify({ published: photo.status !== "PUBLISHED" }) }); await loadPhotos(); }
  async function logout() { await api("/api/auth/logout", { method: "POST", body: "{}" }); window.location.href = "/admin/login"; }
  if (loading) return <main className="login-page"><p>Loading workspace…</p></main>;
  if (!user) return <Navigate to="/admin/login" replace />;
  const metrics = dashboard?.metrics;
  return <div className="admin-shell"><aside><Link className="wordmark" to="/">ATYPICAL <span>LIGHTS</span></Link><nav><span className="active">Overview</span><span>Photographs</span><span>Upload Photos</span><span>Categories</span><span>Collections</span><span>Media Library</span><span>Messages</span><span>Website Content</span><span>SEO Settings</span><span>Site Settings</span></nav><button onClick={logout}>Sign out</button></aside><main className="admin-main"><header><div><p className="eyebrow">Workspace</p><h1>Overview</h1></div><p>{user.name}</p></header>{metrics && <div className="metric-grid"><article><span>Photographs</span><strong>{metrics.photographs}</strong></article><article><span>Published</span><strong>{metrics.published}</strong></article><article><span>Drafts</span><strong>{metrics.drafts}</strong></article><article><span>Collections</span><strong>{metrics.collections}</strong></article></div>}<section className="upload-panel"><div><UploadCloud /><h2>Upload photographs</h2><p>JPEG, PNG, WebP, or AVIF · Up to 25 MB each</p></div><label className="button">Choose files<input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" onChange={e => upload(e.target.files)} /></label></section>{uploading && <p>Processing uploads…</p>}<section className="admin-table"><div className="table-heading"><h2>Photographs</h2></div>{photos.length ? <table><thead><tr><th>Image</th><th>Title</th><th>Status</th><th>Featured</th><th></th></tr></thead><tbody>{photos.map(photo => <tr key={photo.id}><td><img src={photo.thumbnailUrl} alt="" /></td><td>{photo.title}</td><td><span className={`status ${photo.status.toLowerCase()}`}>{photo.status}</span></td><td>{photo.featured ? "Yes" : "No"}</td><td><button className="table-action" onClick={() => publish(photo)}>{photo.status === "PUBLISHED" ? "Unpublish" : "Publish"}</button></td></tr>)}</tbody></table> : <div className="empty-state"><ImageIcon /><h2>No photographs yet</h2><p>Upload your first image above.</p></div>}</section></main></div>;
}

export default function App() {
  return <BrowserRouter><Routes><Route path="/" element={<Home />} /><Route path="/gallery" element={<Gallery />} /><Route path="/photo/:id" element={<PhotoDetail />} /><Route path="/collections" element={<Collections />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="/admin/login" element={<AdminLogin />} /><Route path="/admin" element={<Admin />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></BrowserRouter>;
}
