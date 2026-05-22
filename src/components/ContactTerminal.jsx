import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TypeWriter } from "./TypeWriter";

const LINES = [
  {t:"cmd",v:"whoami"},{t:"out",v:"Priyakrith P S — Neural Architect"},
  {t:"cmd",v:"cat status.json"},{t:"ok",v:'{ "available": true, "from": "May / June 2027" }'},
  {t:"cmd",v:"scan --interests"},{t:"out",v:"RAG systems, agentic AI, medical imaging, transformers"},
  {t:"cmd",v:"open --channel comms"},{t:"out",v:"Channel open. Use the links below ↓"},
];

function TermSeq({ inView }) {
  const [vis,setVis] = useState(0);
  const next = () => setVis(v => Math.min(v+1,LINES.length-1));
  if (!inView) return null;
  return (
    <div className="term-body" style={{ minHeight:200 }}>
      {LINES.map((l,i) => {
        if (i>vis) return null;
        return (
          <div key={i} style={{ marginBottom:l.t==="cmd"?0:6 }}>
            {l.t==="cmd"
              ? <div><span className="term-p">$ </span><span className="term-c">{i===vis?<TypeWriter text={l.v} speed={55} onDone={next} />:l.v}</span></div>
              : <div className={l.t==="ok"?"term-ok":"term-o"}>{i===vis?<TypeWriter text={l.v} speed={22} onDone={i<LINES.length-1?next:undefined} />:l.v}</div>}
          </div>
        );
      })}
      {vis>=LINES.length-1 && <div style={{ marginTop:4 }}><span className="term-p">$ </span><span className="term-cur" /></div>}
    </div>
  );
}

export function ContactTerminal() {
  const ref = useRef(null);
  const inView = useInView(ref,{once:true,margin:"-60px"});
  const [copied,setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText("priyakrithps@gmail.com"); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  return (
    <section id="contact" style={{ padding:"100px 40px 120px",maxWidth:760,margin:"0 auto",position:"relative",zIndex:1 }}>
      <div className="divider" style={{ marginBottom:60 }} />
      <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6}}>
        <span className="nexus-label" style={{ textAlign:"center" }}>◇ COMMS CHANNEL</span>
        <h2 className="heading-lg grad-cyan" style={{ textAlign:"center",marginBottom:10 }}>Open to Internships</h2>
        <p style={{ color:"var(--text-sec)",fontSize:15,lineHeight:1.8,marginBottom:36,textAlign:"center" }}>
          Available from <span style={{ color:"var(--cyan)",fontWeight:600 }}>May / June 2027</span>.
          Looking for AI/ML roles with real-world impact.
        </p>
        <div ref={ref} className="term" style={{ marginBottom:36 }}>
          <div className="term-bar">
            <div className="term-dot" style={{ background:"#ff2d55" }} />
            <div className="term-dot" style={{ background:"#ffd700" }} />
            <div className="term-dot" style={{ background:"#39ff14" }} />
            <span className="mono" style={{ marginLeft:10,fontSize:11,color:"var(--text-dim)" }}>comms.nexus</span>
            <div style={{ marginLeft:"auto" }}><div className="status" style={{ fontSize:8,padding:"2px 8px" }}><div className="status-dot" style={{ width:5,height:5 }} />LIVE</div></div>
          </div>
          <TermSeq inView={inView} />
        </div>
        <div style={{ display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap",marginBottom:24 }}>
          <a href="mailto:priyakrithps@gmail.com" style={{ textDecoration:"none" }}>
            <motion.div className="btn-cyan" whileHover={{scale:1.04}} whileTap={{scale:.97}}>SEND EMAIL ↗</motion.div>
          </a>
          <motion.button className="btn-ghost" onClick={copy} whileHover={{scale:1.04}} whileTap={{scale:.97}}>
            {copied?"✓ COPIED!":"COPY EMAIL"}
          </motion.button>
          <a href="https://linkedin.com/in/priyakrith-p-s-7ba881310" target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
            <motion.div className="btn-ghost" whileHover={{scale:1.04}} whileTap={{scale:.97}} style={{ borderColor:"rgba(59,130,246,.25)",color:"#60a5fa" }}>LINKEDIN ↗</motion.div>
          </a>
          <a href="https://github.com/Priyakrith-PS" target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
            <motion.div className="btn-ghost" whileHover={{scale:1.04}} whileTap={{scale:.97}}>GITHUB ↗</motion.div>
          </a>
        </div>
        <div style={{ textAlign:"center",marginBottom:36 }}>
          <a href="/portfolio-v2/Resume_ver_2.pdf" download="Priyakrith_PS_Resume.pdf" style={{ textDecoration:"none" }}>
            <motion.div whileHover={{scale:1.03}} className="display"
              style={{ display:"inline-flex",alignItems:"center",gap:8,background:"var(--cyan-glow)",border:"1px dashed rgba(0,229,255,.25)",padding:"10px 24px",color:"var(--cyan)",fontSize:11,letterSpacing:2,cursor:"pointer" }}>
              ↓ DOWNLOAD RESUME
            </motion.div>
          </a>
        </div>
        <div className="display" style={{ borderTop:"1px solid var(--border)",paddingTop:24,fontSize:9,color:"var(--text-dim)",textAlign:"center",letterSpacing:2 }}>
          <span style={{ color:"var(--cyan-dim)" }}>// </span>NEURAL NEXUS · PRIYAKRITH P S · 2027
        </div>
      </motion.div>
    </section>
  );
}
