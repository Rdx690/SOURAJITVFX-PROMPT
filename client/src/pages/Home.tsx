import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { photographyPrompts } from "@/data/photography-prompts";
import {
  ArrowDown, ArrowRight, Bookmark, Check, ChevronDown, Clapperboard, Copy,
  ExternalLink, Film, Image as ImageIcon, Layers3, Plus, Search, Sparkles,
  Upload, WandSparkles, X,
} from "lucide-react";

type PromptKind = "Image" | "Video";
type PromptItem = {
  id: string;
  title: string;
  prompt: string;
  kind: PromptKind;
  category: string;
  image: string;
  model: string;
  featured?: boolean;
};

const demoPrompts: PromptItem[] = [
  {
    id: "temple", title: "Beyond the clouds", kind: "Image", category: "Fantasy", model: "Midjourney",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85", featured: true,
    prompt: "An ancient monumental stone temple floating above an endless sea of clouds at sunrise, a tiny lone explorer on the weathered steps for scale, warm amber sunlight piercing through dense morning mist, drifting petals, epic atmospheric depth, cinematic wide composition, detailed stone carvings, volumetric light, fantasy matte painting, rich natural colors, subtle film grain, masterpiece, 8k.",
  },
  {
    id: "neon", title: "After the rain", kind: "Image", category: "Cinematic", model: "Flux",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    prompt: "A lone woman seen from behind with a clear umbrella, crossing a rain-soaked neon Tokyo alley at night, magenta and cyan light reflecting across the wet pavement, layered signs fading into soft atmospheric haze, intimate cinematic framing, natural film grain, deep shadows, analog color grade, editorial street photography, high detail.",
  },
  {
    id: "portrait", title: "Golden hour muse", kind: "Image", category: "Portrait", model: "Midjourney",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
    prompt: "Editorial close-up portrait of a confident young South Asian woman with deep brown skin and short sculptural curls, warm golden-hour key light and soft cool blue edge light, charcoal seamless studio backdrop, direct gaze, real skin texture, luxury fashion campaign, sculptural light and shadow, portrait lens, intentional composition, refined retouching, analog editorial grade.",
  },
  {
    id: "red-scarf", title: "The shape of wind", kind: "Video", category: "Motion", model: "Kling",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85", featured: true,
    prompt: "A solitary figure in a flowing scarlet coat stands on a black volcanic shoreline as a powerful wind catches a long red silk scarf. The fabric sweeps upward in a graceful spiral, ember flecks trace its path, storm clouds roll over the ocean and distant lightning illuminates the horizon. Slow cinematic push-in, natural cloth motion, atmospheric particles, dramatic blue and crimson contrast, 6 seconds, seamless ending.",
  },
  {
    id: "forest", title: "A garden in orbit", kind: "Image", category: "Surreal", model: "Flux",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
    prompt: "A lush secret garden suspended inside a glass sphere above a quiet ocean, miniature willow trees and moss-covered stone arch, drifting fireflies, distant blue planets, dawn fog and tiny droplets on the glass, serene surrealism, elegant editorial fantasy illustration, soft atmospheric light, fine organic detail, muted jade and warm ivory palette.",
  },
  {
    id: "motion", title: "Light on the move", kind: "Video", category: "Motion", model: "Runway",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    prompt: "A quiet empty city street at blue hour. A single glowing ribbon of warm golden light begins to flow along the wet pavement, weaving around street corners and rising briefly like a ribbon in the breeze. Camera follows with a smooth low tracking shot, reflections ripple naturally, gentle rain, restrained cinematic atmosphere, 7 seconds, smooth motion, no cuts.",
  },
  ...photographyPrompts,
];

const STORAGE_KEY = "sourajitvfx-prompts-v1";
const FILTERS = ["All prompts", "Image", "Video"] as const;
type Filter = (typeof FILTERS)[number];

function loadPrompts(): PromptItem[] {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value) {
      const saved = JSON.parse(value) as PromptItem[];
      if (Array.isArray(saved)) return [...saved, ...demoPrompts];
    }
  } catch { /* use examples when local browser storage is unavailable */ }
  return demoPrompts;
}

export default function Home() {
  const [prompts, setPrompts] = useState<PromptItem[]>(demoPrompts);
  const [filter, setFilter] = useState<Filter>("All prompts");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<PromptItem | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [view, setView] = useState<"Discover" | "Saved">("Discover");
  const [showOpening, setShowOpening] = useState(true);

  useEffect(() => {
    setPrompts(loadPrompts());
    try { setSavedIds(JSON.parse(localStorage.getItem("sourajitvfx-saved-v1") || "[]")); } catch { /* ignore */ }
    const timer = window.setTimeout(() => setShowOpening(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  const visible = useMemo(() => prompts.filter((item) => {
    const typeMatch = filter === "All prompts" || item.kind === filter;
    const viewMatch = view === "Discover" || savedIds.includes(item.id);
    const q = search.trim().toLowerCase();
    const searchMatch = !q || `${item.title} ${item.prompt} ${item.category} ${item.model}`.toLowerCase().includes(q);
    return typeMatch && searchMatch && viewMatch;
  }), [prompts, filter, search, view, savedIds]);

  function announce(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }
  async function copyPrompt(item: PromptItem) {
    try {
      await navigator.clipboard.writeText(item.prompt);
      announce("Prompt copied to clipboard");
    } catch {
      const box = document.createElement("textarea");
      box.value = item.prompt;
      document.body.appendChild(box); box.select(); document.execCommand("copy"); box.remove();
      announce("Prompt copied to clipboard");
    }
  }
  function toggleSaved(item: PromptItem) {
    const next = savedIds.includes(item.id) ? savedIds.filter((id) => id !== item.id) : [...savedIds, item.id];
    setSavedIds(next);
    localStorage.setItem("sourajitvfx-saved-v1", JSON.stringify(next));
    announce(next.includes(item.id) ? "Saved to your collection" : "Removed from saved");
  }
  function addPrompt(item: PromptItem) {
    const next = [item, ...prompts.filter((p) => p.id !== item.id || demoPrompts.some((d) => d.id === p.id))];
    setPrompts(next);
    const custom = next.filter((p) => !demoPrompts.some((d) => d.id === p.id));
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(custom)); }
    catch { announce("Could not save. Try a smaller image file."); }
    setFilter("All prompts"); setView("Discover"); setAdminOpen(false);
    announce("Your prompt was added");
  }

  return (
    <div className="site-shell">
      {showOpening && <div className="opening-screen" aria-hidden="true"><img className="opening-mark" src="/user-images/kommodo-5TML5863.png" alt="" /><span className="opening-wordmark">SOURAJIT<span>VFX</span></span><span className="opening-line"><i /></span><span className="opening-caption">A PROMPT LIBRARY FOR IMAGE MAKERS</span></div>}
      <header className="topbar">
        <a href="#top" className="brand" aria-label="SourajitVFX Prompt home">
          <img className="brand-user-logo" src="/user-images/kommodo-5TML5863.png" alt="" />
          <span className="brand-name">sourajit<span>vfx</span><i>.</i></span>
        </a>
        <nav className="topnav" aria-label="Main navigation">
          <button className={`nav-link ${view === "Discover" ? "nav-active" : ""}`} onClick={() => setView("Discover")}>Discover</button>
          <button className={`nav-link ${view === "Saved" ? "nav-active" : ""}`} onClick={() => setView("Saved")}><Bookmark size={14} /> Saved <span className="saved-count">{savedIds.length}</span></button>
        </nav>
        <button className="admin-button" onClick={() => setAdminOpen(true)}><Plus size={16} /> <span>Add prompt</span></button>
      </header>

      <main id="top">
        <section className="hero-wrap">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR CREATIVE PROMPT LIBRARY <span className="eyebrow-line" /></div>
            <h1>Make something<br /><span>unforgettable.</span></h1>
            <p className="hero-sub">A little inspiration goes a long way. Find a prompt, make it yours, and bring your next idea to life.</p>
            <div className="search-box">
              <Search size={19} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search prompts, styles, ideas..." aria-label="Search prompts" />
              <span className="search-shortcut">⌘ K</span>
            </div>
            <div className="hero-stats"><span><b>{prompts.length.toString().padStart(2, "0")}</b> PROMPTS</span><span className="stats-separator" /><span><span className="stat-spark"><Sparkles size={13} /></span> MADE FOR CREATORS</span></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-ring art-ring-1" /><div className="art-ring art-ring-2" />
            <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
            <div className="art-core"><WandSparkles size={38} strokeWidth={1.2} /></div>
            <span className="art-spark s1">✳</span><span className="art-spark s2">✦</span><span className="art-spark s3">✧</span>
          </div>
          <a href="#library" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={14} /></span> SCROLL TO EXPLORE</a>
          <span className="hero-index">01 / 04</span>
        </section>

        <section className="library-section" id="library">
          <div className="section-heading">
            <div><div className="section-kicker">CHATGPT IMAGE PROMPTS <span className="kicker-dash" /></div><h2>{view === "Saved" ? "Your saved prompts" : "Find your next idea."}</h2><p className="section-caption">ChatGPT-ready photo directions. Copy one, then add your image idea.</p></div>
            <button className="text-action" onClick={() => { setFilter("All prompts"); setView("Discover"); setSearch(""); }}>Explore all <ArrowRight size={15} /></button>
          </div>
          <div className="toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Filter by prompt type">
              {FILTERS.map((item) => <button key={item} role="tab" aria-selected={filter === item} className={`filter-tab ${filter === item ? "selected" : ""}`} onClick={() => setFilter(item)}>{item === "Image" ? <ImageIcon size={15} /> : item === "Video" ? <Clapperboard size={15} /> : <Sparkles size={14} />}{item}<span>{item === "All prompts" ? prompts.length : prompts.filter((p) => p.kind === item).length}</span></button>)}
            </div>
            <button className="sort-button" onClick={() => setSearch("")}>Latest <ChevronDown size={14} /></button>
          </div>
          {visible.length ? <div className="prompt-grid">{visible.map((item, index) => <PromptCard key={item.id} item={item} index={index} saved={savedIds.includes(item.id)} onSelect={() => setSelected(item)} onCopy={() => copyPrompt(item)} onSave={() => toggleSaved(item)} />)}</div> : <div className="empty-state"><div className="empty-icon"><Search size={21} /></div><h3>No prompts found</h3><p>Try a different search, or add your first prompt to the collection.</p><button className="outline-button" onClick={() => setAdminOpen(true)}><Plus size={15} /> Add a prompt</button></div>}
          <div className="collection-footer"><span><span className="footer-dot" /> A GROWING COLLECTION</span><span>Showing {visible.length} of {prompts.length} prompts</span></div>
        </section>
        <section className="creator-strip"><div className="strip-icon"><WandSparkles size={19} /></div><div><div className="strip-eyebrow">YOUR TURN TO CREATE</div><h3>Have a prompt worth sharing?</h3><p>Add it to the library. Keep the inspiration moving.</p></div><button className="strip-button" onClick={() => setAdminOpen(true)}>Add a prompt <ArrowRight size={15} /></button></section>
      </main>

      <footer className="footer"><a href="#top" className="footer-brand">SOURAJIT<span>VFX</span> PROMPT</a><span>Made for the imagination.</span><span>© {new Date().getFullYear()} SourajitVFX</span></footer>

      {selected && <PromptModal item={selected} saved={savedIds.includes(selected.id)} onClose={() => setSelected(null)} onCopy={() => copyPrompt(selected)} onSave={() => toggleSaved(selected)} />}
      {adminOpen && <AddPromptModal onClose={() => setAdminOpen(false)} onSubmit={addPrompt} />}
      {toast && <div className="toast"><span><Check size={14} /></span>{toast}</div>}
    </div>
  );
}

function PromptCard({ item, index, saved, onSelect, onCopy, onSave }: { item: PromptItem; index: number; saved: boolean; onSelect: () => void; onCopy: () => void; onSave: () => void }) {
  return <article className="prompt-card" style={{ animationDelay: `${index * 65}ms` }}>
    <button className="card-image" onClick={onSelect} aria-label={`View ${item.title}`} style={{ backgroundImage: item.image ? `url("${item.image}")` : undefined }}>
      {!item.image && <div className={`image-fallback fallback-${index % 4}`}><Sparkles size={35} /></div>}
      <span className="image-shade" />
      <span className={`type-badge ${item.kind === "Video" ? "video-badge" : "image-badge"}`}>{item.kind === "Video" ? <Film size={12} /> : <ImageIcon size={12} />}{item.kind} prompt</span>
      <span className="card-category">{item.category}</span>
      <span className="image-open"><ExternalLink size={15} /></span>
    </button>
    <div className="card-body">
      <div className="card-meta"><span className="model-label"><span className="model-dot" />{item.model}</span><button className={`save-button ${saved ? "is-saved" : ""}`} onClick={onSave} aria-label={saved ? "Remove saved prompt" : "Save prompt"}><Bookmark size={15} fill={saved ? "currentColor" : "none"} /></button></div>
      <button className="card-title" onClick={onSelect}>{item.title}<ArrowRight size={16} /></button>
      <p className="card-excerpt">{item.prompt}</p>
      <div className="card-bottom"><button className="view-prompt" onClick={onSelect}>View prompt <ArrowRight size={14} /></button><button className="copy-button" onClick={onCopy}><Copy size={13} /> Copy</button></div>
    </div>
  </article>;
}

function PromptModal({ item, saved, onClose, onCopy, onSave }: { item: PromptItem; saved: boolean; onClose: () => void; onCopy: () => void; onSave: () => void }) {
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><section className="prompt-modal modal-panel">
    <button className="modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
    <div className="detail-image" style={{ backgroundImage: item.image ? `url("${item.image}")` : undefined }}><div className="detail-image-overlay" /><span className={`type-badge ${item.kind === "Video" ? "video-badge" : "image-badge"}`}>{item.kind === "Video" ? <Film size={12} /> : <ImageIcon size={12} />}{item.kind} prompt</span></div>
    <div className="detail-content"><div className="detail-tags"><span className="model-label"><span className="model-dot" />{item.model}</span><span className="tag-divider">/</span>{item.category}</div><h2>{item.title}</h2><p className="detail-label">THE PROMPT</p><div className="prompt-text">{item.prompt}</div><div className="detail-actions"><button className="primary-action" onClick={onCopy}><Copy size={15} /> Copy prompt</button><button className={`outline-button ${saved ? "saved-outline" : ""}`} onClick={onSave}><Bookmark size={15} fill={saved ? "currentColor" : "none"} />{saved ? "Saved" : "Save prompt"}</button></div></div>
  </section></div>;
}

function AddPromptModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (item: PromptItem) => void }) {
  const [title, setTitle] = useState("");
  const [prompt, setPrompt] = useState("");
  const [kind, setKind] = useState<PromptKind>("Image");
  const [category, setCategory] = useState("Creative");
  const [model, setModel] = useState("Any model");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadPreview, setUploadPreview] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [error, setError] = useState("");

  function handleUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError("Choose an image file (JPG, PNG, or WebP)."); return; }
    if (file.size > 2_000_000) { setError("For local browser storage, choose an image under 2 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => { setUploadPreview(String(reader.result || "")); setUploadName(file.name); setError(""); };
    reader.readAsDataURL(file);
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !prompt.trim()) { setError("Add a prompt name and prompt text first."); return; }
    const item: PromptItem = {
      id: `custom-${Date.now()}`, title: title.trim(), prompt: prompt.trim(), kind, category: category.trim() || "Creative", model: model.trim() || "Any model", image: uploadPreview || imageUrl.trim(),
    };
    onSubmit(item);
  }
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><section className="add-modal modal-panel">
    <div className="add-modal-head"><span className="add-mark"><Plus size={19} /></span><div><div className="section-kicker">CONTRIBUTE TO THE COLLECTION</div><h2>Add a prompt</h2></div><button className="modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
    <p className="add-intro">Add an idea you love. Your prompt stays saved in this browser.</p>
    <form onSubmit={submit}>
      <label className="form-label">PROMPT NAME <span>Required</span><input className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Golden hour portrait" maxLength={100} /></label>
      <label className="form-label">PROMPT TEXT <span>Required</span><textarea className="form-input form-textarea" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Write or paste your full image or video prompt..." rows={5} maxLength={5000} /></label>
      <div className="form-row"><label className="form-label">PROMPT TYPE<select className="form-input form-select" value={kind} onChange={(e) => setKind(e.target.value as PromptKind)}><option>Image</option><option>Video</option></select></label><label className="form-label">CATEGORY<input className="form-input" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Fantasy" maxLength={40} /></label></div>
      <label className="form-label">AI TOOL <span>Optional</span><input className="form-input" value={model} onChange={(e) => setModel(e.target.value)} placeholder="e.g. Midjourney, Runway, Kling" maxLength={50} /></label>
      <div className="form-label image-label">PREVIEW IMAGE <span>Optional</span></div>
      <label className="upload-zone">{uploadPreview ? <><img className="upload-preview" src={uploadPreview} alt="Selected preview" /><span className="upload-copy"><b>{uploadName}</b><small>Tap to change image</small></span></> : <><span className="upload-icon"><Upload size={18} /></span><span className="upload-copy"><b>Upload an image</b><small>PNG, JPG or WebP · under 2 MB</small></span><span className="upload-browse">Browse</span></>}<input type="file" accept="image/*" onChange={handleUpload} /></label>
      <div className="url-divider"><span>OR USE AN IMAGE URL</span></div>
      <input className="form-input" type="url" value={imageUrl} onChange={(e) => { setImageUrl(e.target.value); if (e.target.value) { setUploadPreview(""); setUploadName(""); } }} placeholder="https://example.com/your-image.jpg" />
      <div className="storage-note"><span className="note-dot" />Saved in this browser only. Shared admin and cloud uploads can be added later.</div>
      {error && <div className="form-error">{error}</div>}
      <div className="form-actions"><button type="button" className="outline-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-action"><Plus size={16} /> Add to library</button></div>
    </form>
  </section></div>;
}
