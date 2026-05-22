import { useEffect, useRef } from "react";

export function HexGrid() {
  const ref = useRef(null);
  const mouse = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let W = 0, H = 0;
    const S = 28; // hex size
    let hexes = [];

    const build = () => {
      W = c.offsetWidth; H = c.offsetHeight;
      c.width = W; c.height = H;
      hexes = [];
      const h = S * Math.sqrt(3);
      for (let row = 0; row * h * 0.75 < H + h; row++) {
        const off = row % 2 === 0 ? 0 : S * 1.5;
        for (let col = 0; col * S * 3 + off < W + S * 3; col++) {
          hexes.push({ x: col * S * 3 + off, y: row * h * 0.75, pulse: Math.random() * Math.PI * 2 });
        }
      }
    };

    const onMouse = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    let raf;

    const drawHex = (x, y, r, alpha, color) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + r * Math.cos(a), py = y + r * Math.sin(a);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = color || `rgba(0,229,255,${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const mx = mouse.current.x, my = mouse.current.y;
      hexes.forEach(h => {
        h.pulse += 0.008;
        const dx = h.x - mx, dy = h.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const base = 0.03 + 0.015 * Math.sin(h.pulse);
        if (dist < 150) {
          const f = (150 - dist) / 150;
          drawHex(h.x, h.y, S, 0, `rgba(0,229,255,${base + f * 0.3})`);
          if (f > 0.5) {
            ctx.fillStyle = `rgba(0,229,255,${f * 0.04})`;
            ctx.fill();
          }
        } else {
          drawHex(h.x, h.y, S, base);
        }
      });
      raf = requestAnimationFrame(draw);
    };

    build(); draw();
    window.addEventListener("resize", build);
    window.addEventListener("mousemove", onMouse);
    return () => { window.removeEventListener("resize", build); window.removeEventListener("mousemove", onMouse); cancelAnimationFrame(raf); };
  }, []);

  return <canvas ref={ref} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} />;
}
