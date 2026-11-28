"use client";
import { useEffect } from "react";
import { useMansion, type ScareId } from "@/lib/mansion-store";
import { playSting } from "@/lib/mansion-audio";

function Face({ final = false }: { final?: boolean }) {
  return (
    <svg viewBox="0 0 240 320" className={`scare-face ${final ? "scare-face-final" : ""}`} aria-hidden="true">
      <defs>
        <radialGradient id="skin" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#d9cfc0" />
          <stop offset="62%" stopColor="#9b8d80" />
          <stop offset="100%" stopColor="#2b2420" />
        </radialGradient>
        <radialGradient id="socket" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" />
          <stop offset="70%" stopColor="#0a0507" />
          <stop offset="100%" stopColor="#3a0d14" />
        </radialGradient>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
        </filter>
      </defs>
      <path d="M120 8 C182 8 214 58 212 122 C210 190 186 258 120 312 C54 258 30 190 28 122 C26 58 58 8 120 8 Z" fill="url(#skin)" filter="url(#rough)" />
      <path d="M60 74 C84 48 156 48 180 74 C170 58 148 42 120 42 C92 42 70 58 60 74 Z" fill="#211a1c" opacity="0.8" />
      <ellipse cx="86" cy="132" rx="24" ry="18" fill="url(#socket)" />
      <ellipse cx="154" cy="132" rx="24" ry="18" fill="url(#socket)" />
      <circle cx="86" cy="132" r="4.5" fill="#f4e9d8" />
      <circle cx="154" cy="132" r="4.5" fill="#f4e9d8" />
      <circle cx="86" cy="132" r="2" fill="#1a0206" />
      <circle cx="154" cy="132" r="2" fill="#1a0206" />
      <path d="M120 140 L112 184 L128 186 Z" fill="#5c4c46" opacity="0.7" />
      <path d="M72 232 C92 214 148 214 168 232 C152 256 88 256 72 232 Z" fill="#16070b" />
      <path d="M78 232 L90 220 L98 236 L108 218 L118 238 L128 218 L138 238 L148 220 L156 236 L164 224" fill="none" stroke="#e8ddcd" strokeWidth="4" strokeLinejoin="round" />
      <path d="M96 60 L86 96 M150 54 L158 92 M120 22 L116 54" stroke="#3b2b2c" strokeWidth="1.6" opacity="0.7" />
      <path d="M44 176 C60 196 58 222 48 244 M196 176 C180 196 182 222 192 244" fill="none" stroke="#2a1c1e" strokeWidth="1.4" opacity="0.6" />
    </svg>
  );
}

function Figure({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 260" className={`scare-figure ${className}`} aria-hidden="true">
      <path d="M60 6 C78 6 88 20 88 38 C88 52 82 62 72 68 L96 84 C108 92 112 108 112 126 L112 236 L92 236 L88 150 L82 250 L62 250 L60 160 L58 250 L38 250 L32 150 L28 236 L8 236 L8 126 C8 108 12 92 24 84 L48 68 C38 62 32 52 32 38 C32 20 42 6 60 6 Z" fill="#050407" />
      <circle cx="50" cy="36" r="3" fill="#c43d4f" />
      <circle cx="70" cy="36" r="3" fill="#c43d4f" />
    </svg>
  );
}

export function ScareOverlay() {
  const scare = useMansion((s) => s.scare);
  const clear = useMansion((s) => s.clearScare);

  useEffect(() => {
    if (!scare) return;
    playSting(scare.id === "final" ? 1.5 : 0.9);
    const life = scare.id === "final" ? 2800 : scare.id === "portrait" ? 2000 : 1500;
    const t = setTimeout(clear, life);
    return () => clearTimeout(t);
  }, [scare, clear]);

  if (!scare) return null;
  const id: ScareId = scare.id;

  return (
    <div className={`scare-overlay scare-${id}`} aria-hidden="true" key={scare.nonce}>
      <div className="scare-flash" />
      {id === "sudden-face" && (
        <div className="scare-center">
          <Face />
        </div>
      )}
      {id === "final" && (
        <div className="scare-center">
          <div className="scare-veins" />
          <Face final />
          <p className="scare-final-line">IT IS ALREADY INSIDE.</p>
        </div>
      )}
      {id === "portrait" && (
        <div className="scare-center">
          <div className="scare-frame">
            <Face />
          </div>
        </div>
      )}
      {id === "shadow" && (
        <div className="scare-shadow-wrap">
          <Figure className="scare-shadow-figure" />
        </div>
      )}
      {id === "flicker" && (
        <div className="scare-flicker">
          <Figure />
          <div className="scare-strobe" />
        </div>
      )}
      {id === "door" && (
        <div className="scare-door">
          <div className="scare-door-frame">
            <div className="scare-door-slab" />
            <Figure className="scare-door-figure" />
          </div>
        </div>
      )}
    </div>
  );
}
