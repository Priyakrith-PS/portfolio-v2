import { useState, useEffect } from "react";

export function TypeWriter({ text, speed = 45, startDelay = 0, onDone }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed(""); setDone(false);
    let i = 0;
    const timeout = setTimeout(() => {
      const iv = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, ++i));
        } else {
          setDone(true);
          clearInterval(iv);
          if (onDone) onDone();
        }
      }, speed);
      return () => clearInterval(iv);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return (
    <span>
      {displayed}
      {!done && <span className="blink" style={{ opacity: 1 }}>▌</span>}
    </span>
  );
}
