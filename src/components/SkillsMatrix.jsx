import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS } from "../data/data";

const CORE = [
  { name:"PyTorch",icon:"🔥",c:"#ff2d55" },{ name:"LangChain",icon:"⛓️",c:"#00e5ff" },
  { name:"Python",icon:"🐍",c:"#39ff14" },{ name:"RAG",icon:"🔍",c:"#a78bfa" },
  { name:"Transformers",icon:"🤖",c:"#60a5fa" },{ name:"ChromaDB",icon:"💎",c:"#ffd700" },
];
const GC = {"Deep Learning":"#a78bfa","LLM & RAG":"#ff2d55","ML Fundamentals":"#00e5ff","Languages & Tools":"#39ff14","Domains":"#ffd700"};

export function SkillsMatrix() {
  const [open, setOpen] = useState({});
  const toggle = (g) => setOpen(o => ({ ...o, [g]: !o[g] }));

  return (
    <section id="skills" style={{ padding:"100px 40px",maxWidth:1100,margin:"0 auto",position:"relative",zIndex:1 }}>
      <div className="divider" style={{ marginBottom:60 }} />
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} style={{ marginBottom:40 }}>
        <span className="nexus-label">◇ AUGMENTATIONS</span>
        <h2 className="heading-lg">Skills & <span className="grad-cyan">Modules</span></h2>
      </motion.div>

      <div className="display" style={{ fontSize:9,color:"var(--text-dim)",letterSpacing:3,marginBottom:14 }}>— CORE MODULES —</div>
      <div style={{ display:"flex",gap:10,flexWrap:"wrap",marginBottom:44 }}>
        {CORE.map((s,i) => (
          <motion.div key={s.name} initial={{opacity:0,scale:.85}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}
            transition={{duration:.35,delay:i*.06,type:"spring",stiffness:200}}
            whileHover={{ scale:1.07,y:-3,boxShadow:`0 0 20px ${s.c}25` }}
            style={{ display:"flex",alignItems:"center",gap:8,background:`${s.c}10`,border:`1px solid ${s.c}30`,borderRadius:2,padding:"10px 18px",cursor:"default" }}>
            <span style={{ fontSize:18 }}>{s.icon}</span>
            <span className="display" style={{ fontSize:11,color:s.c,letterSpacing:1 }}>{s.name.toUpperCase()}</span>
          </motion.div>
        ))}
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14 }}>
        {SKILLS.map((s,i) => {
          const c = GC[s.group]||"#00e5ff";
          const isOpen = open[s.group];
          return (
            <motion.div key={s.group} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4,delay:i*.07}}
              whileHover={{ borderColor:`${c}25` }}
              className="hud-card" style={{ cursor:"pointer",overflow:"hidden",borderTop:`2px solid ${c}35` }}
              onClick={() => toggle(s.group)}>
              <div style={{ padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                <div>
                  <div className="display" style={{ fontSize:10,color:c,letterSpacing:2,marginBottom:3 }}>{s.group.toUpperCase()}</div>
                  <div style={{ fontSize:12,color:"var(--text-dim)" }}>{s.items.length} modules</div>
                </div>
                <motion.div animate={{rotate:isOpen?180:0}} transition={{duration:.25}}
                  style={{ width:24,height:24,borderRadius:2,background:`${c}12`,border:`1px solid ${c}25`,display:"flex",alignItems:"center",justifyContent:"center",color:c,fontSize:12 }}>↓</motion.div>
              </div>
              {!isOpen && (
                <div style={{ padding:"0 20px 14px",display:"flex",gap:5,flexWrap:"wrap" }}>
                  {s.items.slice(0,3).map(x => <span key={x} className="spill" style={{ fontSize:11,padding:"3px 10px" }}>{x}</span>)}
                  {s.items.length>3 && <span className="display" style={{ fontSize:9,color:c,padding:"3px 8px",letterSpacing:1 }}>+{s.items.length-3}</span>}
                </div>
              )}
              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.3}}>
                    <div style={{ padding:"0 20px 16px",display:"flex",flexWrap:"wrap",gap:6 }}>
                      {s.items.map((x,j) => (
                        <motion.span key={x} initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} transition={{duration:.25,delay:j*.03}}
                          className="spill" whileHover={{ borderColor:c,color:c }}>{x}</motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
