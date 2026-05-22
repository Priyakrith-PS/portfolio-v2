import { useState, useEffect } from "react";
import { AiTwinChat } from "./AiTwinChat";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState(true);
  useEffect(() => { const t = setTimeout(() => setTip(false), 6000); return () => clearTimeout(t); }, []);

  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 1000 }}>
      {open && (
        <div style={{ position: "absolute", bottom: 70, right: 0, width: 370, height: 530, background: "rgba(5,5,8,.97)", border: "1px solid var(--border-mid)", borderRadius: 4, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 0 50px rgba(0,229,255,.08), 0 20px 60px rgba(0,0,0,.7)", animation: "slideUp .22s ease" }}>
          {/* HUD corners */}
          <div style={{ position:"absolute",top:-1,left:-1,width:14,height:14,borderTop:"2px solid var(--cyan)",borderLeft:"2px solid var(--cyan)",pointerEvents:"none",zIndex:2 }} />
          <div style={{ position:"absolute",top:-1,right:-1,width:14,height:14,borderTop:"2px solid var(--cyan)",borderRight:"2px solid var(--cyan)",pointerEvents:"none",zIndex:2 }} />
          <div style={{ position:"absolute",bottom:-1,left:-1,width:14,height:14,borderBottom:"2px solid var(--cyan)",borderLeft:"2px solid var(--cyan)",pointerEvents:"none",zIndex:2 }} />
          <div style={{ position:"absolute",bottom:-1,right:-1,width:14,height:14,borderBottom:"2px solid var(--cyan)",borderRight:"2px solid var(--cyan)",pointerEvents:"none",zIndex:2 }} />

          <div style={{ padding:"12px 16px",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between",background:"var(--surface)",flexShrink:0 }}>
            <div style={{ display:"flex",alignItems:"center",gap:10 }}>
              <div style={{ position:"relative" }}>
                <div style={{ width:32,height:32,borderRadius:2,background:"linear-gradient(135deg,rgba(0,229,255,.2),rgba(0,229,255,.05))",border:"1px solid rgba(0,229,255,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14 }}>🤖</div>
                <div style={{ position:"absolute",bottom:-1,right:-1,width:8,height:8,borderRadius:"50%",background:"var(--neon)",border:"2px solid var(--surface)" }} />
              </div>
              <div>
                <div className="display" style={{ fontSize:11,letterSpacing:2,color:"var(--text)" }}>NEXUS AI</div>
                <div className="mono" style={{ fontSize:10,color:"var(--cyan)" }}>Neural Interface</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background:"transparent",border:"none",color:"var(--text-dim)",cursor:"pointer",fontSize:18,lineHeight:1 }}>×</button>
          </div>
          <AiTwinChat />
        </div>
      )}

      <div style={{ position:"relative" }}>
        {!open && (
          <>
            <div style={{ position:"absolute",inset:-5,borderRadius:4,border:"1.5px solid rgba(0,229,255,.3)",animation:"pulse-ring 2.2s ease-out infinite",pointerEvents:"none" }} />
            <div style={{ position:"absolute",inset:-10,borderRadius:4,border:"1px solid rgba(0,229,255,.12)",animation:"pulse-ring 2.2s ease-out .4s infinite",pointerEvents:"none" }} />
          </>
        )}
        {tip && !open && (
          <div className="display" style={{ position:"absolute",bottom:"calc(100% + 12px)",right:0,background:"rgba(12,10,20,.96)",border:"1px solid rgba(0,229,255,.2)",borderRadius:2,padding:"6px 12px",fontSize:9,color:"var(--cyan)",whiteSpace:"nowrap",animation:"fadeUp .4s ease 1.2s both",letterSpacing:2 }}>
            QUERY THE NEXUS ✦
          </div>
        )}
        <button onClick={() => setOpen(o => !o)}
          style={{ width:52,height:52,borderRadius:4,background:open?"var(--surface)":"linear-gradient(135deg,rgba(0,229,255,.15),rgba(0,229,255,.05))",border:`1px solid ${open?"var(--border-mid)":"rgba(0,229,255,.3)"}`,color:"var(--cyan)",cursor:"pointer",fontSize:open?22:20,boxShadow:"0 0 20px rgba(0,229,255,.2)",transition:"all .25s",display:"flex",alignItems:"center",justifyContent:"center" }}
          onMouseEnter={e => e.currentTarget.style.transform="scale(1.08)"}
          onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}>
          {open ? "×" : "🤖"}
        </button>
      </div>
    </div>
  );
}
