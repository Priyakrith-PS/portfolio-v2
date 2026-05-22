import { useState, useEffect, useRef } from "react";
import { REPOS, FEATURED, SKILLS, SUGGESTED, SYSTEM_PROMPT } from "../data/data";

/* ═══════════════════════════════════════════════════════════
   AI TWIN — HuggingFace Inference API + Local Fallback
   No API = instant local keyword matching
   With HF token = real LLM responses via Mistral/Zephyr
   ═══════════════════════════════════════════════════════════ */

// ─── LOCAL KNOWLEDGE BASE (always works, no API) ───
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, "");
const TOTAL = REPOS.length;
const TAGS = [...new Set(REPOS.map(r => r.tag))];

function findRepos(q) {
  const n = normalize(q);
  return REPOS.filter(r => normalize(r.name).includes(n) || normalize(r.tag).includes(n) || (r.desc && normalize(r.desc).includes(n)));
}
function fmtRepos(repos, max=5) {
  const s = repos.slice(0,max).map(r => `• ${r.name} (${r.tag})`).join("\n");
  return repos.length > max ? s + `\n...and ${repos.length - max} more.` : s;
}

const KB = [
  { m:/^(hi|hey|hello|sup|yo)/i, r:()=>"Hey! I'm Priyakrith's AI twin 👋 Ask me about projects, skills, or internship availability!" },
  { m:/who (are|is)|your name|about (yourself|you)/i, r:()=>"I'm Priyakrith P S — B.Tech AI & Data Science at IIIT Raichur. I build end-to-end AI systems, from backprop in NumPy to RAG pipelines." },
  { m:/intern|available|hiring|job|work|position|hire/i, r:()=>"Yes! Available for internships from May/June 2027. Looking for AI/ML roles. Email: priyakrithps@gmail.com" },
  { m:/strong|best|top|highlight|proud|favorite/i, r:()=>{const l=FEATURED.slice(0,4).map(p=>`• ${p.name} — ${p.desc.split('.')[0]}`).join("\n");return `My strongest projects:\n\n${l}`;}},
  { m:/rag|retrieval|langchain|chromadb|vector/i, r:()=>{const r=REPOS.filter(x=>x.tag==="RAG"||normalize(x.name).includes("rag"));return `RAG is a core focus. ${r.length} projects:\n\n${fmtRepos(r)}`;}},
  { m:/medical|health|brain|tumor|embryo|busi|dlmi/i, r:()=>{const m=REPOS.filter(x=>x.tag==="Medical AI");return `Medical AI work:\n\n${fmtRepos(m)}`;}},
  { m:/scratch|numpy|backprop|fundamental/i, r:()=>{const s=REPOS.filter(x=>normalize(x.name).includes("scratch")||x.tag==="ML Fundamentals");return `Built from scratch:\n\n${fmtRepos(s)}`;}},
  { m:/transformer|attention|bert|gpt/i, r:()=>{const t=REPOS.filter(x=>x.tag==="Transformers"||normalize(x.name).includes("attention"));return `Attention/transformer work:\n\n${fmtRepos(t)}`;}},
  { m:/\bnlp\b|language|text|ner|seq2seq/i, r:()=>{const n=REPOS.filter(x=>x.tag==="NLP");return `NLP projects:\n\n${fmtRepos(n)}`;}},
  { m:/\bcnn\b|vision|image|resnet/i, r:()=>{const c=REPOS.filter(x=>x.tag==="CNN");return `Computer vision:\n\n${fmtRepos(c)}`;}},
  { m:/skill|tech|stack|tool|framework/i, r:()=>{return `Tech stack:\n\n${SKILLS.map(s=>`**${s.group}**: ${s.items.slice(0,4).join(", ")}`).join("\n")}`;}},
  { m:/github|repo|how many|count|project/i, r:()=>`${TOTAL} repos across ${TAGS.length} domains: ${TAGS.join(", ")}.` },
  { m:/education|college|iiit|raichur|degree/i, r:()=>"B.Tech AI & Data Science at IIIT Raichur, Kerala. Graduating 2027." },
  { m:/contact|email|reach|connect/i, r:()=>"Email: priyakrithps@gmail.com\nLinkedIn: linkedin.com/in/priyakrith-p-s-7ba881310\nGitHub: github.com/Priyakrith-PS" },
  { m:/ai.support|support.platform/i, r:()=>"ai-support-platform is my featured project — an AI-powered support platform with intelligent ticket routing, contextual response generation, and multi-turn conversation management using LLM pipelines." },
  { m:/empathy|emotion|tts|speech/i, r:()=>"empathy-engine: emotion-aware speech synthesis. Transformer-based emotion detection → neural TTS modulation of pitch, speed, and energy." },
  { m:/agent|agentic|autostream/i, r:()=>"autostream-agent: autonomous agentic AI with streaming, tool-use, memory, and multi-step reasoning." },
  { m:/generative|gan|vae|diffusion/i, r:()=>"autoencoder-vae-dcgan-diffusion-mnist: full generative progression from Autoencoder → VAE → DCGAN → Diffusion with latent space visualizations." },
  { m:/resume|cv|download/i, r:()=>"Download my resume using the Resume button in the hero section or contact area." },
  { m:/thank|thx|appreciate/i, r:()=>"You're welcome! Feel free to ask more 😊" },
];

function localReply(q) {
  for (const e of KB) { if (e.m.test(q)) return e.r(); }
  const f = findRepos(q);
  if (f.length > 0 && f.length <= 8) return `Found ${f.length} repo(s):\n\n${fmtRepos(f,8)}`;
  return `I can tell you about:\n• Projects (RAG, medical AI, NLP, CNNs)\n• Skills & tech stack\n• Internship availability\n• Education\n• Contact info\n\nTry asking about any of these!`;
}

// ─── HUGGINGFACE API ───
async function hfReply(token, messages) {
  const lastUser = messages.filter(m => m.role === "user").pop()?.content || "";
  const prompt = `<s>[INST] ${SYSTEM_PROMPT}\n\nUser question: ${lastUser} [/INST]`;
  try {
    const res = await fetch("https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2", {
      method: "POST",
      headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 300, temperature: 0.7, return_full_text: false } }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    const text = Array.isArray(data) ? data[0]?.generated_text : data.generated_text;
    return text?.trim() || null;
  } catch (e) {
    console.warn("HF API error, falling back to local:", e.message);
    return null;
  }
}

export function AiTwinChat() {
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Welcome to the Nexus AI interface 🤖 Ask me anything about Priyakrith's projects, skills, or background." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hfToken, setHfToken] = useState("");
  const [showSetup, setShowSetup] = useState(false);
  const [mode, setMode] = useState("local"); // "local" or "hf"
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, loading]);

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    const next = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setLoading(true);

    let reply;
    if (mode === "hf" && hfToken) {
      reply = await hfReply(hfToken, next);
    }
    if (!reply) {
      // Small delay for local responses to feel natural
      await new Promise(r => setTimeout(r, 300 + Math.random() * 400));
      reply = localReply(q);
    }

    setMsgs(p => [...p, { role: "assistant", content: reply }]);
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Mode indicator */}
      <div style={{ padding: "4px 14px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 10 }}>
        <span className="display" style={{ letterSpacing: 1, color: mode === "hf" ? "var(--cyan)" : "var(--text-dim)", fontSize: 9 }}>
          {mode === "hf" ? "◆ AI MODE" : "◇ LOCAL MODE"}
        </span>
        <button onClick={() => setShowSetup(s => !s)}
          style={{ background: "none", border: "1px solid var(--border)", borderRadius: 2, padding: "2px 8px", color: "var(--text-dim)", fontSize: 9, cursor: "pointer", fontFamily: "var(--font-display)", letterSpacing: 1 }}>
          {mode === "hf" ? "AI ✓" : "UPGRADE"}
        </button>
      </div>

      {/* HF Setup panel */}
      {showSetup && (
        <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)", background: "var(--surface)" }}>
          <div style={{ fontSize: 11, color: "var(--text-sec)", marginBottom: 8, lineHeight: 1.6 }}>
            Enter your free <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)" }}>HuggingFace token</a> for AI-powered responses. Without it, the local knowledge base answers instantly.
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <input type="password" placeholder="hf_..." value={hfToken} onChange={e => setHfToken(e.target.value)}
              style={{ flex: 1, background: "var(--card)", border: "1px solid var(--border-mid)", color: "var(--text)", borderRadius: 2, padding: "7px 10px", fontSize: 12, fontFamily: "var(--font-mono)" }} />
            <button onClick={() => { if (hfToken.startsWith("hf_")) { setMode("hf"); setShowSetup(false); } }}
              style={{ background: hfToken.startsWith("hf_") ? "var(--cyan)" : "var(--card)", border: "none", color: hfToken.startsWith("hf_") ? "#000" : "var(--text-dim)", borderRadius: 2, padding: "7px 14px", fontSize: 11, fontWeight: 600, cursor: hfToken.startsWith("hf_") ? "pointer" : "default", fontFamily: "var(--font-display)", letterSpacing: 1 }}>
              ACTIVATE
            </button>
          </div>
          {mode === "hf" && (
            <button onClick={() => { setMode("local"); setHfToken(""); setShowSetup(false); }}
              style={{ background: "none", border: "none", color: "var(--crimson)", fontSize: 10, cursor: "pointer", marginTop: 6, fontFamily: "var(--font-display)", letterSpacing: 1 }}>
              SWITCH TO LOCAL
            </button>
          )}
        </div>
      )}

      {/* Messages */}
      <div className="no-scroll" style={{ flex: 1, overflowY: "auto", padding: "14px 14px 6px", display: "flex", flexDirection: "column", gap: 10 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "83%", padding: "9px 13px", fontSize: 13, lineHeight: 1.65,
              borderRadius: m.role === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
              background: m.role === "user" ? "linear-gradient(135deg,rgba(0,229,255,.15),rgba(0,229,255,.08))" : "var(--card)",
              border: m.role === "user" ? "1px solid rgba(0,229,255,.25)" : "1px solid var(--border)",
              color: m.role === "user" ? "var(--text)" : "var(--text-sec)",
              whiteSpace: "pre-line",
            }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex" }}>
            <div style={{ padding: "10px 16px", borderRadius: "12px 12px 12px 2px", background: "var(--card)", border: "1px solid var(--border)", display: "flex", gap: 5 }}>
              {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--cyan)", display: "inline-block", animation: `dotBounce 1.2s ease-in-out ${i*0.2}s infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {msgs.length <= 2 && (
        <div style={{ padding: "0 10px 8px", display: "flex", gap: 5, flexWrap: "wrap" }}>
          {SUGGESTED.map(s => (
            <button key={s} onClick={() => send(s)}
              style={{ background: "var(--cyan-glow)", border: "1px solid rgba(0,229,255,.15)", color: "var(--cyan)", borderRadius: 2, padding: "4px 10px", fontSize: 10, cursor: "pointer", transition: "background .15s", whiteSpace: "nowrap", fontFamily: "var(--font-mono)" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(0,229,255,.15)"}
              onMouseLeave={e => e.currentTarget.style.background = "var(--cyan-glow)"}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: "8px 10px", borderTop: "1px solid var(--border)", display: "flex", gap: 7 }}>
        <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask me anything..."
          style={{ flex: 1, background: "var(--surface)", border: "1px solid var(--border-mid)", color: "var(--text)", borderRadius: 2, padding: "9px 12px", fontSize: 13, fontFamily: "var(--font-mono)" }} />
        <button onClick={() => send()} disabled={!input.trim() || loading}
          style={{ background: input.trim() && !loading ? "var(--cyan)" : "var(--card)", border: "none", color: input.trim() && !loading ? "#000" : "var(--text-dim)", borderRadius: 2, padding: "0 14px", cursor: input.trim() && !loading ? "pointer" : "default", fontSize: 16, fontWeight: 700, transition: "background .2s" }}>↑</button>
      </div>
    </div>
  );
}
