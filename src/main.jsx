import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, firebaseConfigured } from "./firebase";
import { Captions, Search, AudioLines, Image, Youtube, Sparkles, LogOut, LockKeyhole, Menu, X, Copy, WandSparkles } from "lucide-react";
import "./style.css";

const tools = [
  {id:"seo", name:"SEO Generator", desc:"Create titles, descriptions, keywords and hashtags.", icon:Search, tag:"Ready to try"},
  {id:"captions", name:"Auto Captions", desc:"Turn speech in videos into subtitle files.", icon:Captions, tag:"API needed"},
  {id:"voice", name:"Text to Voice", desc:"Convert written scripts into natural speech.", icon:AudioLines, tag:"API needed"},
  {id:"prompts", name:"Image Prompt Studio", desc:"Turn an idea into a detailed image-generation prompt.", icon:Image, tag:"Ready to try"},
  {id:"youtube", name:"YouTube Creator", desc:"Build upload packs for your next video.", icon:Youtube, tag:"Ready to try"}
];

function makeSEO(topic, platform) {
  const clean = topic.trim();
  if (!clean) return "";
  const tags = clean.toLowerCase().split(/[^a-z0-9अ-ह]+/i).filter(Boolean).slice(0,5);
  return `TITLE IDEAS\\n1. ${clean} | Best ${platform} Content 2026\\n2. ${clean} ❤️ | New Trending Video\\n3. ${clean} | Must Watch!\\n\\nDESCRIPTION\\nWelcome! Enjoy this video about ${clean}. If you like it, please Like, Comment, Share and Subscribe for more.\\n\\nKEYWORDS\\n${[clean, `${clean} video`, `${clean} 2026`, `best ${clean}`, `${platform} ${clean}`].join(", ")}\\n\\nHASHTAGS\\n${tags.map(t=>"#"+t).join(" ")} #trending #shorts`;
}
function makePrompt(idea, style) {
  if (!idea.trim()) return "";
  return `Create a high-quality ${style} image based on this concept: ${idea.trim()}. Use a clear main subject, thoughtful composition, beautiful lighting, rich but balanced colors, realistic details, professional visual quality, clean background, and a polished finish. Avoid distorted objects, extra fingers, unwanted text, watermarks, and visual clutter.`;
}

function AuthScreen() {
  const [mode,setMode]=useState("login"), [email,setEmail]=useState(""), [password,setPassword]=useState(""), [error,setError]=useState("");
  async function submit(e) {
    e.preventDefault(); setError("");
    if (!firebaseConfigured) { setError("Connect Firebase first. Follow SETUP.md in the project folder."); return; }
    try {
      if(mode==="signup") await createUserWithEmailAndPassword(auth,email,password);
      else await signInWithEmailAndPassword(auth,email,password);
    } catch(err) { setError(err.message); }
  }
  return <main className="auth-wrap"><div className="auth-card"><div className="brand-mark"><Sparkles/></div><p className="eyebrow">YOUR CREATIVE WORKSPACE</p><h1>{mode==="login"?"Welcome back":"Create your account"}</h1><p className="muted">Sign in to access your AI creator tools.</p>
    <form onSubmit={submit}><label>Email address</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><label>Password</label><input type="password" required minLength="6" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters"/>{error&&<p className="error">{error}</p>}<button className="primary full">{mode==="login"?"Log in":"Create account"} <span>→</span></button></form>
    <p className="switch">{mode==="login"?"New here?":"Already have an account?"} <button onClick={()=>setMode(mode==="login"?"signup":"login")}>{mode==="login"?"Create an account":"Log in"}</button></p>
    {!firebaseConfigured&&<div className="notice"><LockKeyhole size={16}/> Setup required: add Firebase keys to your .env file before authentication can work.</div>}
  </div></main>;
}

function App() {
  const [user,setUser]=useState(undefined), [active,setActive]=useState("home"), [mobile,setMobile]=useState(false);
  useEffect(()=>{ if(!auth){setUser(null);return;} return onAuthStateChanged(auth,u=>setUser(u)); },[]);
  if(user===undefined) return <div className="loading">Loading your studio…</div>;
  if(!user) return <AuthScreen/>;
  const selected=tools.find(t=>t.id===active);
  return <div className="app-shell">
    <aside className={mobile?"sidebar show":"sidebar"}><div className="brand"><div className="brand-mark small"><Sparkles/></div><span>AI Creator <b>Studio</b></span><button className="mobile-close" onClick={()=>setMobile(false)}><X/></button></div>
      <p className="nav-label">WORKSPACE</p><button className={active==="home"?"nav-item active":"nav-item"} onClick={()=>{setActive("home");setMobile(false)}}><WandSparkles/> Overview</button>
      <p className="nav-label">AI TOOLS</p>{tools.map(t=><button key={t.id} className={active===t.id?"nav-item active":"nav-item"} onClick={()=>{setActive(t.id);setMobile(false)}}><t.icon/> {t.name}</button>)}
      <div className="side-bottom"><div className="user-chip"><div className="avatar">{user.email?.[0]?.toUpperCase()}</div><div className="user-text"><b>{user.email}</b><small>Free workspace</small></div></div><button className="nav-item" onClick={()=>signOut(auth)}><LogOut/> Log out</button></div>
    </aside>
    <main className="main"><header className="topbar"><button className="menu-btn" onClick={()=>setMobile(true)}><Menu/></button><span>Creator workspace</span><div className="top-user">{user.email}</div></header>
      {active==="home"?<section className="content"><div className="hero"><div><p className="eyebrow">CREATE SOMETHING AMAZING</p><h1>Your ideas, powered by AI.</h1><p>One simple workspace for your content creation workflow.</p></div><div className="hero-art"><Sparkles size={72}/></div></div><div className="section-head"><div><h2>Your AI toolkit</h2><p className="muted">Choose a tool to get started.</p></div><span className="count">05 TOOLS</span></div><div className="tool-grid">{tools.map(t=><ToolCard key={t.id} tool={t} onClick={()=>setActive(t.id)}/>)}</div><div className="bottom-note"><LockKeyhole size={17}/><span>Your workspace is private to your signed-in account.</span></div></section>:<section className="content"><button className="back" onClick={()=>setActive("home")}>← All tools</button><div className="tool-heading"><div className="tool-icon"><selected.icon/></div><div><p className="eyebrow">AI CREATOR TOOL</p><h1>{selected.name}</h1><p className="muted">{selected.desc}</p></div></div><ToolPanel id={active}/></section>}
    </main>
  </div>;
}
function ToolCard({tool,onClick}) { return <button className="tool-card" onClick={onClick}><div className="tool-card-top"><div className="tool-icon"><tool.icon/></div><span className={tool.tag==="API needed"?"tag muted-tag":"tag"}>{tool.tag}</span></div><h3>{tool.name}</h3><p>{tool.desc}</p><span className="open-tool">Open tool <span>↗</span></span></button>; }

function ToolPanel({id}) {
  const [topic,setTopic]=useState(""),[platform,setPlatform]=useState("YouTube"),[style,setStyle]=useState("cinematic realistic"),[result,setResult]=useState(""),[copied,setCopied]=useState(false);
  const generate=()=>{setCopied(false);setResult(id==="seo"||id==="youtube"?makeSEO(topic,platform):id==="prompts"?makePrompt(topic,style):"");};
  if(id==="captions"||id==="voice") return <div className="panel"><div className="notice"><LockKeyhole size={18}/><div><b>Integration required</b><p>This feature needs a speech-to-text or text-to-speech provider and a secure backend. The interface is ready; connect an API before enabling real processing.</p></div></div>{id==="captions"?<><h3>Auto Captions workflow</h3><p className="muted">Upload video → extract audio → transcribe speech → export SRT/VTT subtitles.</p></>:<><h3>Text to Voice workflow</h3><p className="muted">Enter script → choose voice and language → generate audio → download MP3.</p></>}</div>;
  return <div className="panel"><label>{id==="prompts"?"Describe your image idea":"What is your video or song about?"}</label><textarea rows="5" value={topic} onChange={e=>setTopic(e.target.value)} placeholder={id==="prompts"?"e.g. A dreamy romantic music cover at sunset…":"e.g. Radha Krishna morning bhajan"} />
    {id!=="prompts"&&<><label>Platform</label><select value={platform} onChange={e=>setPlatform(e.target.value)}><option>YouTube</option><option>Facebook</option><option>Instagram</option></select></>}
    {id==="prompts"&&<><label>Visual style</label><select value={style} onChange={e=>setStyle(e.target.value)}><option>cinematic realistic</option><option>3D animated</option><option>minimal aesthetic</option><option>devotional art</option><option>professional product photography</option></select></>}
    <button className="primary generate" onClick={generate}> <Sparkles size={17}/> Generate</button>
    {result&&<div className="result"><div className="result-head"><b>Your result</b><button className="copy" onClick={()=>{navigator.clipboard.writeText(result);setCopied(true)}}><Copy size={15}/>{copied?"Copied":"Copy"}</button></div><pre>{result}</pre></div>}
    <p className="hint">Starter version: SEO and prompt tools use built-in templates. Connect an AI API for advanced generated results.</p>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
