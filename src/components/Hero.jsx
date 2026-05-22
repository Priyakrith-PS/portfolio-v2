import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { TypeWriter } from "./TypeWriter";
import { REPOS } from "../data/data";

const ROLE_BRIEFS = {
  recruiter: "Viewing capability assessment. Available for internships May/June 2027.",
  developer: "Welcome, fellow builder. Explore 38+ repos spanning AI, ML, and deep learning.",
  student: "Fellow learner! See how I build AI systems from scratch to production.",
  explorer: "You've entered the Nexus. Discover what's been built here.",
};

export function Hero({ visitor }) {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const tags = [...new Set(REPOS.map(r => r.tag))];

  useEffect(() => {
    const h = (e) => setMouse({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  const item = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div className="grid-bg" />
      <div className="scan-line" />

      {/* Gradient orbs */}
      <motion.div animate={{ x: mouse.x * 40, y: mouse.y * 40 }} transition={{ type:"spring",damping:40,stiffness:100 }}
        style={{ position:"absolute",top:"15%",right:"5%",width:500,height:500,background:"radial-gradient(circle,rgba(0,229,255,.06) 0%,transparent 65%)",borderRadius:"50%",pointerEvents:"none" }} />
      <motion.div animate={{ x: -mouse.x * 25, y: -mouse.y * 25 }} transition={{ type:"spring",damping:50,stiffness:90 }}
        style={{ position:"absolute",bottom:"10%",left:"5%",width:400,height:400,background:"radial-gradient(circle,rgba(255,215,0,.04) 0%,transparent 65%)",borderRadius:"50%",pointerEvents:"none" }} />

      <motion.div variants={stagger} initial="hidden" animate="visible"
        style={{ position:"relative",zIndex:2,padding:"120px 40px 60px",maxWidth:900,width:"100%" }}>

        {/* Welcome line */}
        {visitor?.name && (
          <motion.div variants={item} transition={{ duration:.6 }} style={{ marginBottom:16 }}>
            <div className="display" style={{ fontSize:10,letterSpacing:3,color:"var(--text-dim)" }}>
              WELCOME, <span style={{ color:"var(--gold)" }}>{visitor.name.toUpperCase()}</span>
              <span style={{ marginLeft:10,color:"var(--text-dim)" }}>// {ROLE_BRIEFS[visitor.role] || ""}</span>
            </div>
          </motion.div>
        )}

        {/* Status */}
        <motion.div variants={item} transition={{ duration:.6 }} style={{ marginBottom:20 }}>
          <div className="status">
            <div className="status-dot" />
            OPEN FOR INTERNSHIPS — 2027
          </div>
        </motion.div>

        {/* Level badge */}
        <motion.div variants={item} transition={{ duration:.7 }} style={{ marginBottom:16 }}>
          <span className="display" style={{ fontSize:11,letterSpacing:3,color:"var(--gold)",background:"var(--gold-glow)",border:"1px solid rgba(255,215,0,.2)",padding:"4px 14px",borderRadius:2 }}>
            ◆ NEURAL ARCHITECT — LVL {REPOS.length}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1 variants={item} transition={{ duration:.8 }}
          className="heading-xl" style={{ fontFamily:"var(--font-display)",letterSpacing:".06em",marginBottom:4 }}>
          PRIYAKRITH
        </motion.h1>
        <motion.h1 variants={item} transition={{ duration:.8 }}
          className="heading-xl grad-cyan" style={{ fontFamily:"var(--font-display)",letterSpacing:".06em",marginBottom:28 }}>
          P S
        </motion.h1>

        {/* Typewriter */}
        <motion.div variants={item} transition={{ duration:.6 }}
          className="mono" style={{ fontSize:"clamp(13px,1.8vw,17px)",color:"var(--cyan)",marginBottom:24,minHeight:24 }}>
          <span style={{ color:"var(--text-dim)" }}>{">"} </span>
          <TypeWriter text="Building minds, not just models." speed={50} />
        </motion.div>

        {/* Desc */}
        <motion.p variants={item} transition={{ duration:.6 }}
          style={{ fontSize:16,color:"var(--text-sec)",lineHeight:1.8,maxWidth:600,marginBottom:32 }}>
          B.Tech AI & Data Science @ IIIT Raichur. From backprop on paper to RAG pipelines in production.{" "}
          <span style={{ color:"var(--cyan)",fontWeight:500 }}>{REPOS.length} missions completed</span> across{" "}
          <span style={{ color:"var(--gold)" }}>{tags.length} domains</span>.
        </motion.p>

        {/* CTA */}
        <motion.div variants={item} transition={{ duration:.6 }}
          style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:56 }}>
          <motion.button className="btn-cyan" onClick={() => go("featured")}
            whileHover={{ scale:1.04 }} whileTap={{ scale:.97 }}>
            VIEW MISSIONS ↓
          </motion.button>
          <a href="/portfolio-v2/Resume_ver_2.pdf" download="Priyakrith_PS_Resume.pdf" style={{ textDecoration:"none" }}>
            <motion.div className="btn-ghost" whileHover={{ scale:1.04 }} whileTap={{ scale:.97 }}>Resume ↓</motion.div>
          </a>
          <motion.button className="btn-ghost" onClick={() => go("contact")}
            whileHover={{ scale:1.04 }} whileTap={{ scale:.97 }}>
            OPEN COMMS →
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div variants={item} transition={{ duration:.6 }}
          style={{ display:"flex",gap:48,flexWrap:"wrap" }}>
          {[[REPOS.length+"+","Missions"],[tags.length+"+","Domains"],["2027","Grad Year"],["Open","for Intern"]].map(([v,l]) => (
            <motion.div key={l} whileHover={{ y:-4 }} style={{ cursor:"default" }}>
              <div className="display" style={{ fontSize:26,fontWeight:700,color:"var(--cyan)",lineHeight:1 }}>{v}</div>
              <div className="display" style={{ fontSize:8,color:"var(--text-dim)",marginTop:4,letterSpacing:2 }}>{l.toUpperCase()}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2,duration:1}}
        className="display" style={{ position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",cursor:"pointer",zIndex:10,textAlign:"center" }}
        onClick={() => go("about")}>
        <div style={{ fontSize:8,color:"var(--text-dim)",letterSpacing:3,marginBottom:8 }}>SCROLL</div>
        <motion.div animate={{y:[0,8,0]}} transition={{duration:1.8,repeat:Infinity,ease:"easeInOut"}}
          style={{ width:1,height:24,background:"linear-gradient(180deg,var(--cyan),transparent)",margin:"0 auto" }} />
      </motion.div>
    </section>
  );
}
