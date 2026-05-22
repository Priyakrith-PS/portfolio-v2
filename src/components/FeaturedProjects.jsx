import { motion } from "framer-motion";
import { FEATURED, TAG_COLORS } from "../data/data";

const C_MAP = {"NLP":"#34d399","RAG":"#a78bfa","LLM Apps":"#ff2d55","Agentic AI":"#818cf8","Generative AI":"#f472b6","Medical AI":"#39ff14","Transformers":"#60a5fa","CNN":"#a3e635","AI":"#00e5ff","Support":"#ffd700","TTS":"#fb923c"};

function HeroCard({ p }) {
  const c = C_MAP[p.tags[0]] || "#00e5ff";
  return (
    <motion.a href={p.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none",display:"block" }}
      initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}}>
      <motion.div whileHover={{ y:-6,boxShadow:`0 0 50px ${c}15,0 20px 60px rgba(0,0,0,.5)` }}
        className="hud-card" style={{ padding:"32px 36px",overflow:"hidden",borderTop:`2px solid ${c}` }}>
        <div style={{ position:"absolute",top:-50,right:-50,width:200,height:200,background:`radial-gradient(circle,${c}10,transparent 70%)`,pointerEvents:"none" }} />
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:14 }}>
          <span className="display" style={{ fontSize:9,padding:"3px 12px",background:`${c}18`,color:c,border:`1px solid ${c}35`,letterSpacing:2 }}>★ PRIMARY MISSION</span>
          <span className="mono" style={{ fontSize:10,color:"var(--text-dim)" }}>{p.lang}</span>
        </div>
        <h3 className="display" style={{ fontSize:"clamp(18px,3vw,26px)",color:"var(--text)",letterSpacing:2,marginBottom:12 }}>{p.name.toUpperCase()}</h3>
        <p style={{ color:"var(--text-sec)",fontSize:14,lineHeight:1.75,marginBottom:16,maxWidth:700 }}>{p.desc}</p>
        <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
          {p.tags.map(t => {
            const tc = C_MAP[t] || "#00e5ff";
            return <span key={t} className="tag" style={{ background:`${tc}15`,color:tc,border:`1px solid ${tc}30` }}>{t}</span>;
          })}
        </div>
      </motion.div>
    </motion.a>
  );
}

function MissionCard({ p, i }) {
  const c = C_MAP[p.tags[0]] || "#00e5ff";
  return (
    <motion.a href={p.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none",display:"block",height:"100%" }}
      initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45,delay:i*.07}}>
      <motion.div whileHover={{ y:-4,borderColor:`${c}35` }} className="hud-card"
        style={{ padding:"20px",height:"100%",display:"flex",flexDirection:"column",borderLeft:`2px solid ${c}40` }}>
        <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
          <span className="display" style={{ fontSize:8,letterSpacing:2,color:c }}>MISSION #{String(i+2).padStart(2,"0")}</span>
          <span className="mono" style={{ fontSize:10,color:"var(--text-dim)" }}>{p.lang}</span>
        </div>
        <h3 className="mono" style={{ fontSize:13,color:"var(--text)",fontWeight:600,marginBottom:8,lineHeight:1.3 }}>{p.name}</h3>
        <p style={{ fontSize:12,color:"var(--text-sec)",lineHeight:1.6,flexGrow:1,marginBottom:12 }}>{p.desc}</p>
        <div style={{ display:"flex",flexWrap:"wrap",gap:5 }}>
          {p.tags.map(t => { const tc = C_MAP[t]||"#00e5ff"; return <span key={t} className="tag" style={{ background:`${tc}12`,color:tc,border:`1px solid ${tc}25` }}>{t}</span>; })}
        </div>
      </motion.div>
    </motion.a>
  );
}

export function FeaturedProjects() {
  return (
    <section id="featured" style={{ padding:"100px 40px",maxWidth:1100,margin:"0 auto",position:"relative",zIndex:1 }}>
      <div className="divider" style={{ marginBottom:60 }} />
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} style={{ marginBottom:40 }}>
        <span className="nexus-label">◇ MISSION LOG</span>
        <h2 className="heading-lg">Featured <span className="grad-cyan">Missions</span></h2>
        <p style={{ color:"var(--text-dim)",fontSize:14,marginTop:8 }}>Handpicked operations demonstrating depth across domains</p>
      </motion.div>
      <div style={{ marginBottom:20 }}><HeroCard p={FEATURED[0]} /></div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:14 }}>
        {FEATURED.slice(1).map((p,i) => <MissionCard key={p.name} p={p} i={i} />)}
      </div>
    </section>
  );
}
