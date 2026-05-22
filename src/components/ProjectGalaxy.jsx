import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { REPOS, ALL_TAGS, TAG_COLORS } from "../data/data";

function Repo({ r }) {
  const c = TAG_COLORS[r.tag] || "#00e5ff";
  return (
    <motion.div layout initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.9}} transition={{duration:.25}}>
      <motion.a href={r.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none",display:"block" }}>
        <motion.div whileHover={{ y:-3,borderColor:`${c}35` }} className="hud-card"
          style={{ padding:"12px 14px",display:"flex",flexDirection:"column",gap:5,borderLeft:`2px solid ${c}30` }}>
          <div style={{ display:"flex",justifyContent:"space-between",gap:6 }}>
            <span className="mono" style={{ fontSize:10,color:"var(--text-dim)" }}>{r.lang}</span>
            <span className="tag" style={{ background:`${c}15`,color:c,border:`1px solid ${c}28` }}>{r.tag}</span>
          </div>
          <div className="mono" style={{ fontSize:12,color:"var(--text)",lineHeight:1.4,wordBreak:"break-word" }}>{r.name}</div>
        </motion.div>
      </motion.a>
    </motion.div>
  );
}

export function ProjectGalaxy() {
  const [tag, setTag] = useState("All");
  const [q, setQ] = useState("");
  const counts = ALL_TAGS.reduce((a,t) => { a[t]=t==="All"?REPOS.length:REPOS.filter(r=>r.tag===t).length; return a; },{});
  const filtered = REPOS.filter(r => (tag==="All"||r.tag===tag) && (r.name.toLowerCase().includes(q.toLowerCase())||r.tag.toLowerCase().includes(q.toLowerCase())));

  return (
    <section id="projects" style={{ padding:"100px 40px",maxWidth:1100,margin:"0 auto",position:"relative",zIndex:1 }}>
      <div className="divider" style={{ marginBottom:60 }} />
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} style={{ marginBottom:28 }}>
        <span className="nexus-label">◇ DATA ARCHIVE</span>
        <h2 className="heading-lg" style={{ marginBottom:6 }}>Mission <span className="grad-cyan">Archive</span></h2>
        <p style={{ color:"var(--text-dim)",fontSize:14 }}>All {REPOS.length} operations logged in the Nexus database</p>
      </motion.div>
      <div style={{ marginBottom:14 }}>
        <input type="text" placeholder="Search archive..." value={q} onChange={e=>setQ(e.target.value)}
          style={{ background:"var(--surface)",border:"1px solid var(--border-mid)",color:"var(--text)",borderRadius:2,padding:"8px 14px",fontSize:13,width:220,fontFamily:"var(--font-mono)" }} />
      </div>
      <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:18 }}>
        {ALL_TAGS.map(t => (
          <motion.button key={t} onClick={()=>setTag(t)} className={`fbtn ${tag===t?"on":""}`} whileHover={{scale:1.03}} whileTap={{scale:.97}}
            style={{ display:"flex",alignItems:"center",gap:4 }}>
            {t}
            <span className="mono" style={{ fontSize:9,padding:"1px 5px",borderRadius:2,background:tag===t?"var(--cyan-glow)":"rgba(255,255,255,.03)",color:tag===t?"var(--cyan)":"var(--text-dim)" }}>{counts[t]}</span>
          </motion.button>
        ))}
      </div>
      <div className="display" style={{ marginBottom:12,fontSize:9,letterSpacing:2,color:"var(--text-dim)" }}>
        {filtered.length===REPOS.length?`ALL ${REPOS.length} RECORDS`:`${filtered.length} OF ${REPOS.length} RECORDS`}
      </div>
      <motion.div layout style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(235px,1fr))",gap:10 }}>
        <AnimatePresence mode="popLayout">{filtered.map(r => <Repo key={r.name} r={r} />)}</AnimatePresence>
      </motion.div>
      {!filtered.length && <div className="display" style={{ textAlign:"center",padding:"50px 0",color:"var(--text-dim)",fontSize:11,letterSpacing:2 }}>NO RECORDS MATCH "{q.toUpperCase()}"</div>}
    </section>
  );
}
