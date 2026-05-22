import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TypeWriter } from "./TypeWriter";

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [line2, setLine2] = useState(false);

  const info = [
    { icon:"🎓", k:"INSTITUTION", v:"IIIT Raichur" },
    { icon:"📚", k:"DEGREE",      v:"B.Tech — AI & Data Science" },
    { icon:"📍", k:"LOCATION",    v:"Kerala, India" },
    { icon:"⚡", k:"AVAILABLE",   v:"May / June 2027" },
    { icon:"🔗", k:"GITHUB",      v:"Priyakrith-PS", href:"https://github.com/Priyakrith-PS" },
    { icon:"💼", k:"LINKEDIN",    v:"priyakrith-p-s", href:"https://linkedin.com/in/priyakrith-p-s-7ba881310" },
  ];

  return (
    <section id="about" style={{ padding:"120px 40px",maxWidth:1100,margin:"0 auto",position:"relative",zIndex:1 }}>
      <div className="divider" style={{ marginBottom:60 }} />
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:56,alignItems:"start" }}>

        <motion.div initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.6}}>
          <span className="nexus-label">◇ PILOT PROFILE</span>
          <h2 className="heading-lg" style={{ marginBottom:8 }}>Curious by default.</h2>
          <h2 className="heading-lg grad-cyan" style={{ marginBottom:28 }}>Thorough by habit.</h2>

          <div ref={ref} className="term" style={{ marginBottom:24 }}>
            <div className="term-bar">
              <div className="term-dot" style={{ background:"#ff2d55" }} />
              <div className="term-dot" style={{ background:"#ffd700" }} />
              <div className="term-dot" style={{ background:"#39ff14" }} />
              <span className="mono" style={{ marginLeft:10,fontSize:11,color:"var(--text-dim)" }}>profile.nexus</span>
            </div>
            <div className="term-body">
              <div><span className="term-p">$ </span><span className="term-c">cat bio.txt</span></div>
              <div className="term-o" style={{ marginTop:4 }}>
                {inView && <TypeWriter text="I don't just use models — I understand how they work internally, from writing backprop with NumPy to building multimodal RAG pipelines." speed={18} onDone={() => setLine2(true)} />}
              </div>
              {line2 && <div className="term-o" style={{ marginTop:6 }}>
                <TypeWriter text="Currently exploring LLM systems, agentic workflows, and applied medical AI." speed={18} />
              </div>}
              <div style={{ marginTop:6 }}><span className="term-p">$ </span><span className="term-cur" /></div>
            </div>
          </div>

          <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
            {["Curious","Self-driven","Deep learner","Builder"].map((t,i) => (
              <motion.span key={t} initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}
                className="display" style={{ fontSize:9,padding:"5px 14px",letterSpacing:2,background:"var(--cyan-glow)",border:"1px solid rgba(0,229,255,.15)",color:"var(--cyan)" }}>
                {t.toUpperCase()}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
          {info.map((item,i) => (
            <motion.div key={item.k} initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.4,delay:i*.06}}
              whileHover={{ x:4,borderColor:"var(--border-mid)" }}
              className="hud-card" style={{ display:"flex",alignItems:"center",gap:14,padding:"12px 16px" }}>
              <span style={{ fontSize:18 }}>{item.icon}</span>
              <div>
                <div className="display" style={{ fontSize:8,color:"var(--text-dim)",marginBottom:2,letterSpacing:2 }}>{item.k}</div>
                {item.href
                  ? <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ color:"var(--cyan)",fontSize:14,textDecoration:"none",fontWeight:500 }}>{item.v} ↗</a>
                  : <div style={{ color:"var(--text)",fontSize:14,fontWeight:500 }}>{item.v}</div>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
