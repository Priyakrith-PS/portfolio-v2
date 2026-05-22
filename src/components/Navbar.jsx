import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobOpen, setMobOpen] = useState(false);
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobOpen(false); };

  useEffect(() => {
    const ids = ["hero","about","featured","projects","skills","contact"];
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 100) { setActive(ids[i]); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { l: "PROFILE", id: "about" }, { l: "MISSIONS", id: "featured" },
    { l: "ARCHIVE", id: "projects" }, { l: "AUGMENTS", id: "skills" }, { l: "COMMS", id: "contact" },
  ];

  return (
    <>
      <div style={{ position:"fixed",top:0,left:0,zIndex:200,height:2,width:`${progress}%`,
        background:"linear-gradient(90deg,var(--cyan),var(--gold))",
        boxShadow:"0 0 10px rgba(0,229,255,.5)",transition:"width .1s linear" }} />

      <motion.nav initial={{y:-60,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.6,delay:.3}}
        style={{
          position:"fixed",top:0,left:0,right:0,zIndex:100,
          background:scrolled?"rgba(5,5,8,.94)":"transparent",
          backdropFilter:scrolled?"blur(16px)":"none",
          borderBottom:scrolled?"1px solid var(--border)":"1px solid transparent",
          display:"flex",alignItems:"center",justifyContent:"space-between",
          padding:"12px 36px",transition:"all .35s",
        }}>
        <div className="display" style={{ fontSize:13,color:"var(--cyan)",cursor:"pointer",letterSpacing:3 }}
          onClick={() => go("hero")}>
          <span style={{ color:"var(--gold)" }}>◆</span> NEXUS
        </div>

        <div className="desk-nav" style={{ display:"flex",gap:2 }}>
          {links.map(n => (
            <motion.span key={n.id} onClick={() => go(n.id)} whileHover={{y:-1}}
              className="display"
              style={{
                fontSize:10,padding:"6px 14px",borderRadius:2,cursor:"pointer",letterSpacing:2,
                color:active===n.id?"var(--cyan)":"var(--text-dim)",
                background:active===n.id?"var(--cyan-glow)":"transparent",
                border:active===n.id?`1px solid ${active===n.id?"var(--border-mid)":"transparent"}`:"1px solid transparent",
                transition:"all .2s",
              }}>{n.l}</motion.span>
          ))}
        </div>

        <div style={{ display:"flex",gap:8,alignItems:"center" }}>
          <a href="https://linkedin.com/in/priyakrith-p-s-7ba881310" target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
            <div className="display" style={{ border:"1px solid rgba(59,130,246,.25)",borderRadius:2,padding:"5px 10px",color:"#60a5fa",fontSize:9,letterSpacing:2 }}>IN</div>
          </a>
          <a href="https://github.com/Priyakrith-PS" target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
            <div className="display" style={{ border:"1px solid var(--border)",borderRadius:2,padding:"5px 10px",color:"var(--text-dim)",fontSize:9,letterSpacing:2 }}>GITHUB</div>
          </a>
          <button className="mob-btn" onClick={() => setMobOpen(o=>!o)}
            style={{ background:"transparent",border:"1px solid var(--border)",borderRadius:2,padding:"4px 8px",cursor:"pointer",color:"var(--cyan)",fontSize:16 }}>
            {mobOpen?"×":"☰"}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobOpen && (
          <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
            style={{ position:"fixed",top:52,left:0,right:0,zIndex:99,background:"rgba(5,5,8,.98)",borderBottom:"1px solid var(--border)",padding:"20px 36px",display:"flex",flexDirection:"column",gap:14 }}>
            {links.map(n => (
              <span key={n.id} onClick={() => go(n.id)} className="display"
                style={{ color:"var(--text-sec)",fontSize:12,letterSpacing:2,cursor:"pointer" }}>{n.l}</span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
