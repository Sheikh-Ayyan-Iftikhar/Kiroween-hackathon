"use client";
import { useEffect, useState } from "react";
import { Frankie } from "./Frankie";

export function Awakening() {
  const [phase, setPhase] = useState(0); // 0 hidden, 1 init, ...
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = localStorage.getItem("frankenstein-awakened");
    if (seen) return;
    setShow(true);
    const t1 = setTimeout(() => setPhase(1), 200);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2200);
    const t4 = setTimeout(() => setPhase(4), 3200);
    const t5 = setTimeout(() => finish(), 4400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  const finish = () => {
    localStorage.setItem("frankenstein-awakened", "1");
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void text-ink" onClick={finish}>
      <div className="mb-6" style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 0.6s" }}>
        <Frankie mood={phase >= 3 ? "idle" : "asleep"} size={120} />
      </div>
      <div className="font-mono text-xs tracking-[0.3em] text-muted">
        {phase >= 1 && <p className="fade">INITIALIZING EXPERIMENT...</p>}
        {phase >= 2 && <p className="fade mt-2">MEMORY CORE: ONLINE</p>}
        {phase >= 4 && <p className="fade mt-4 text-blood text-sm">OH. YOU&apos;RE BACK.</p>}
      </div>
      <button onClick={finish} className="absolute bottom-8 right-8 text-xs text-muted underline">Skip</button>
    </div>
  );
}
