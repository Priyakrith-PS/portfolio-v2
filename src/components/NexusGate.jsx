import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  { text: "NEURAL NEXUS v2.89", delay: 200, style: "title" },
  { text: "> Initializing quantum core...............[OK]", delay: 600, style: "ok" },
  { text: "> Loading neural matrices.................[OK]", delay: 500, style: "ok" },
  { text: "> Scanning knowledge base (38 repos)......[OK]", delay: 500, style: "ok" },
  { text: "> Calibrating inference engine............[OK]", delay: 400, style: "ok" },
  { text: "> Deploying security protocols............[OK]", delay: 400, style: "ok" },
  { text: "", delay: 300, style: "blank" },
  { text: "> ALL SYSTEMS OPERATIONAL", delay: 200, style: "success" },
  { text: "> AWAITING VISITOR IDENTIFICATION", delay: 200, style: "prompt" },
];

const ROLES = [
  { id: "recruiter", label: "RECRUITER", icon: "🎯", desc: "Evaluating talent" },
  { id: "developer", label: "DEVELOPER", icon: "⚡", desc: "Fellow builder" },
  { id: "student",   label: "STUDENT",   icon: "📚", desc: "Learning & exploring" },
  { id: "explorer",  label: "EXPLORER",  icon: "🌌", desc: "Just curious" },
];

const SCAN_LINES = [
  "Analyzing neural signature...",
  "Cross-referencing identity matrix...",
  "Access level: VERIFIED",
];

export function NexusGate({ onComplete }) {
  const [phase, setPhase] = useState("boot"); // boot → identify → scan → done
  const [bootLines, setBootLines] = useState([]);
  const [bootDone, setBootDone] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [scanLine, setScanLine] = useState(0);
  const [scanDone, setScanDone] = useState(false);
  const inputRef = useRef(null);

  // Boot sequence
  useEffect(() => {
    if (phase !== "boot") return;
    let idx = 0;
    let totalDelay = 0;
    const timers = BOOT_LINES.map((line) => {
      totalDelay += line.delay;
      return setTimeout(() => {
        setBootLines(p => [...p, line]);
        idx++;
        if (idx >= BOOT_LINES.length) {
          setTimeout(() => setBootDone(true), 400);
        }
      }, totalDelay);
    });
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  // Scan sequence
  useEffect(() => {
    if (phase !== "scan") return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setScanLine(i);
      if (i >= SCAN_LINES.length) {
        clearInterval(iv);
        setTimeout(() => setScanDone(true), 800);
        setTimeout(() => onComplete(name, role), 2400);
      }
    }, 700);
    return () => clearInterval(iv);
  }, [phase]);

  // Auto-focus name input
  useEffect(() => {
    if (phase === "identify") setTimeout(() => inputRef.current?.focus(), 300);
  }, [phase]);

  const proceed = () => setPhase("identify");
  const initScan = () => { if (name.trim() && role) setPhase("scan"); };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {/* Subtle grid */}
      <div className="grid-bg" />
      <div className="scan-line" />

      {/* Corner decorations */}
      {["top:20px;left:20px;border-top:2px solid var(--cyan);border-left:2px solid var(--cyan)",
        "top:20px;right:20px;border-top:2px solid var(--cyan);border-right:2px solid var(--cyan)",
        "bottom:20px;left:20px;border-bottom:2px solid var(--cyan);border-left:2px solid var(--cyan)",
        "bottom:20px;right:20px;border-bottom:2px solid var(--cyan);border-right:2px solid var(--cyan)",
      ].map((s, i) => <div key={i} style={{ position: "absolute", width: 30, height: 30, ...Object.fromEntries(s.split(";").map(p => { const [k, v] = p.split(":"); return [k.trim().replace(/-([a-z])/g, (_, l) => l.toUpperCase()), v.trim()]; })) }} />)}

      {/* STATUS in top-right */}
      <div className="display" style={{ position: "absolute", top: 30, right: 60, fontSize: 9, letterSpacing: 3, color: "var(--text-dim)" }}>
        SYS.STATUS: <span style={{ color: "var(--neon)" }}>ONLINE</span>
      </div>

      <div style={{ maxWidth: 620, width: "100%", padding: "0 30px", position: "relative", zIndex: 2 }}>
        <AnimatePresence mode="wait">

          {/* ═══ BOOT PHASE ═══ */}
          {phase === "boot" && (
            <motion.div key="boot" exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              <div className="mono" style={{ fontSize: 13, lineHeight: 2.2 }}>
                {bootLines.map((line, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.15 }}>
                    {line.style === "title" && (
                      <span className="display" style={{ fontSize: 16, color: "var(--gold)", letterSpacing: 4 }}>{line.text}</span>
                    )}
                    {line.style === "ok" && (
                      <span>
                        <span style={{ color: "var(--text-sec)" }}>{line.text.replace("[OK]", "")}</span>
                        <span style={{ color: "var(--neon)", fontWeight: 600 }}>[OK]</span>
                      </span>
                    )}
                    {line.style === "success" && (
                      <span style={{ color: "var(--neon)", fontWeight: 600 }}>{line.text}</span>
                    )}
                    {line.style === "prompt" && (
                      <span style={{ color: "var(--cyan)" }}>{line.text}</span>
                    )}
                    {line.style === "blank" && <br />}
                  </motion.div>
                ))}
                {bootDone && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                    <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 14 }}>
                      <motion.button className="btn-cyan" onClick={proceed}
                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                        INITIALIZE
                      </motion.button>
                      <span className="term-cur" />
                    </div>
                  </motion.div>
                )}
              </div>
              {/* Skip */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }}
                style={{ position: "absolute", top: -60, right: 0 }}>
                <button onClick={() => { setPhase("identify"); }} className="display"
                  style={{ background: "none", border: "none", color: "var(--text-dim)", fontSize: 10, cursor: "pointer", letterSpacing: 2 }}>
                  SKIP →
                </button>
              </motion.div>
            </motion.div>
          )}

          {/* ═══ IDENTIFY PHASE ═══ */}
          {phase === "identify" && (
            <motion.div key="identify" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}>

              <div className="display" style={{ fontSize: 10, letterSpacing: 4, color: "var(--gold)", marginBottom: 24 }}>
                ◆ IDENTITY VERIFICATION REQUIRED
              </div>

              {/* Name input */}
              <div style={{ marginBottom: 28 }}>
                <label className="display" style={{ fontSize: 9, letterSpacing: 3, color: "var(--text-dim)", display: "block", marginBottom: 8 }}>
                  ENTER DESIGNATION
                </label>
                <div style={{ position: "relative" }}>
                  <span className="mono" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--cyan)", fontSize: 14 }}>{">"}</span>
                  <input ref={inputRef} type="text" value={name} onChange={e => setName(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && name.trim() && role && initScan()}
                    placeholder="Your name"
                    style={{
                      width: "100%", background: "var(--surface)", border: "1px solid var(--border-mid)",
                      color: "var(--text)", borderRadius: 2, padding: "14px 16px 14px 36px",
                      fontSize: 16, fontFamily: "var(--font-mono)",
                    }} />
                </div>
              </div>

              {/* Role selection */}
              <div style={{ marginBottom: 28 }}>
                <label className="display" style={{ fontSize: 9, letterSpacing: 3, color: "var(--text-dim)", display: "block", marginBottom: 10 }}>
                  SELECT CLASS
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {ROLES.map(r => (
                    <motion.button key={r.id} onClick={() => setRole(r.id)}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      style={{
                        background: role === r.id ? "var(--cyan-glow)" : "var(--surface)",
                        border: `1px solid ${role === r.id ? "var(--cyan)" : "var(--border)"}`,
                        borderRadius: 2, padding: "14px 16px", cursor: "pointer",
                        display: "flex", alignItems: "center", gap: 10, textAlign: "left",
                        transition: "all .2s",
                      }}>
                      <span style={{ fontSize: 20 }}>{r.icon}</span>
                      <div>
                        <div className="display" style={{ fontSize: 11, letterSpacing: 2, color: role === r.id ? "var(--cyan)" : "var(--text-sec)" }}>{r.label}</div>
                        <div style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-body)" }}>{r.desc}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Initiate button */}
              <motion.button className="btn-cyan" onClick={initScan}
                style={{ opacity: name.trim() && role ? 1 : 0.3, width: "100%", justifyContent: "center", padding: "16px", fontSize: 14 }}
                whileHover={name.trim() && role ? { scale: 1.02 } : {}}
                whileTap={name.trim() && role ? { scale: 0.98 } : {}}>
                INITIATE SCAN
              </motion.button>
            </motion.div>
          )}

          {/* ═══ SCAN PHASE ═══ */}
          {phase === "scan" && (
            <motion.div key="scan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }} style={{ textAlign: "center" }}>

              {/* Rotating ring */}
              <div style={{ position: "relative", width: 140, height: 140, margin: "0 auto 36px" }}>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ position: "absolute", inset: 0, border: "2px solid transparent", borderTop: "2px solid var(--cyan)", borderRadius: "50%" }} />
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  style={{ position: "absolute", inset: 10, border: "2px solid transparent", borderRight: "2px solid var(--gold)", borderRadius: "50%" }} />
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                  style={{ position: "absolute", inset: 22, border: "1px solid transparent", borderBottom: "1px solid var(--crimson)", borderRadius: "50%" }} />
                {/* Center dot */}
                <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }}
                  style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 8, height: 8, background: "var(--cyan)", borderRadius: "50%", boxShadow: "0 0 20px var(--cyan)" }} />
              </div>

              <div className="display" style={{ fontSize: 12, letterSpacing: 3, color: "var(--cyan)", marginBottom: 16 }}>
                {scanDone ? "IDENTITY VERIFIED" : "SCANNING..."}
              </div>

              <div className="mono" style={{ fontSize: 12, color: "var(--text-sec)", lineHeight: 2 }}>
                {SCAN_LINES.map((line, i) => (
                  i < scanLine && (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                      <span style={{ color: "var(--cyan)" }}>{">"} </span>
                      <span style={{ color: i === 2 ? "var(--neon)" : "var(--text-sec)" }}>{line}</span>
                    </motion.div>
                  )
                ))}
              </div>

              {scanDone && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <div className="display" style={{ marginTop: 24, fontSize: 14, letterSpacing: 2 }}>
                    WELCOME, <span style={{ color: "var(--gold)" }}>{name.toUpperCase()}</span>
                  </div>
                  <div className="display" style={{ marginTop: 8, fontSize: 10, letterSpacing: 3, color: "var(--text-dim)" }}>
                    ENTERING THE NEXUS...
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
