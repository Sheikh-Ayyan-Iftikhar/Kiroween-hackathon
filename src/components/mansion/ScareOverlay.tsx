"use client";
import { useEffect } from "react";
import { useMansion, type ScareId } from "@/lib/mansion-store";
import { playSting } from "@/lib/mansion-audio";

function Face({ final = false }: { final?: boolean }) {
  return (
    <svg viewBox="0 0 240 320" className={`scare-face ${final ? "scare-face-final" : ""}`} aria-hidden="true">
      <defs>
        <radialGradient id="skin2" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#d4c7b6" />
          <stop offset="45%" stopColor="#8d8074" />
          <stop offset="78%" stopColor="#4a3d38" />
          <stop offset="100%" stopColor="#120c0e" />
        </radialGradient>
        <radialGradient id="socket2" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#000" />
          <stop offset="55%" stopColor="#080205" />
          <stop offset="100%" stopColor="#2b060c" />
        </radialGradient>
        <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe8e8" />
          <stop offset="45%" stopColor="#ff3b4d" />
          <stop offset="100%" stopColor="#5a0008" />
        </radialGradient>
        <linearGradient id="bloodDrip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8f1d2c" />
          <stop offset="100%" stopColor="#3a050b" />
        </linearGradient>
        <filter id="rough2">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="glowRed">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* face */}
      <path d="M120 10 C184 12 216 62 212 126 C208 196 182 262 120 314 C58 262 32 196 28 126 C24 62 56 12 120 10 Z" fill="url(#skin2)" filter="url(#rough2)" />

      {/* gaunt shadows */}
      <path d="M48 150 C64 128 72 122 86 128 C74 138 66 156 62 178 Z" fill="#12080b" opacity="0.45" />
      <path d="M192 150 C176 128 168 122 154 128 C166 138 174 156 178 178 Z" fill="#12080b" opacity="0.45" />
      <path d="M88 258 C104 244 136 244 152 258 C136 272 104 272 88 258 Z" fill="#12080b" opacity="0.35" />

      {/* hair / scalp */}
      <path d="M56 82 C82 46 158 46 184 82 C172 60 150 40 120 40 C90 40 68 60 56 82 Z" fill="#120d10" opacity="0.9" />
      <path d="M44 120 C40 96 48 72 62 64 L56 124 Z" fill="#120d10" opacity="0.7" />
      <path d="M196 120 C200 96 192 72 178 64 L184 124 Z" fill="#120d10" opacity="0.7" />

      {/* cracked skin */}
      <g stroke="#1a0d10" strokeWidth="1.4" fill="none" opacity="0.65">
        <path d="M62 90 L74 108 L68 128 L80 148" />
        <path d="M178 94 L166 112 L172 132 L160 150" />
        <path d="M120 28 L116 52 L124 72 L118 90" />
        <path d="M52 188 L66 200 L58 218" />
        <path d="M188 192 L174 204 L182 220" />
      </g>

      {/* hollow sockets */}
      <ellipse cx="84" cy="134" rx="28" ry="22" fill="url(#socket2)" />
      <ellipse cx="156" cy="134" rx="28" ry="22" fill="url(#socket2)" />
      <path d="M54 128 C70 112 98 112 114 128" stroke="#2a1014" strokeWidth="2.5" fill="none" />
      <path d="M126 128 C142 112 170 112 186 128" stroke="#2a1014" strokeWidth="2.5" fill="none" />

      {/* eyes - tiny, wrong, glowing */}
      <g filter="url(#glowRed)">
        <circle cx="84" cy="136" r="5.5" fill="url(#eyeGlow)" />
        <circle cx="156" cy="136" r="5.5" fill="url(#eyeGlow)" />
        <circle cx="84" cy="136" r="1.8" fill="#140004" />
        <circle cx="156" cy="136" r="1.8" fill="#140004" />
      </g>

      {/* nose cavity */}
      <path d="M120 144 L108 186 L120 192 L132 186 Z" fill="#1a0c10" opacity="0.85" />
      <path d="M112 182 L120 176 L128 182" stroke="#3a2024" strokeWidth="1.5" fill="none" />

      {/* torn mouth */}
      <path d="M62 228 C84 204 156 204 178 228 C160 256 80 256 62 228 Z" fill="#0d0306" />
      <path d="M62 228 C84 214 156 214 178 228" stroke="#5a121a" strokeWidth="2.2" fill="none" />

      {/* irregular teeth */}
      <g fill="#ddd0be">
        <path d="M74 228 L80 212 L86 230 Z" />
        <path d="M88 228 L94 208 L100 232 Z" />
        <path d="M102 230 L110 206 L116 234 Z" />
        <path d="M122 234 L128 206 L136 230 Z" />
        <path d="M138 232 L144 210 L150 228 Z" />
        <path d="M152 230 L158 214 L164 228 Z" />
        <path d="M80 244 L86 258 L92 242 Z" opacity="0.9" />
        <path d="M112 246 L120 262 L128 246 Z" opacity="0.9" />
        <path d="M148 242 L154 258 L160 244 Z" opacity="0.9" />
      </g>

      {/* blood from mouth and eyes */}
      <path d="M92 236 C94 250 90 266 94 282 C96 290 92 294 90 300" stroke="url(#bloodDrip)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M146 238 C144 252 150 268 146 284" stroke="url(#bloodDrip)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M72 150 C70 164 74 176 70 188" stroke="url(#bloodDrip)" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
      <path d="M168 150 C170 162 166 174 170 184" stroke="url(#bloodDrip)" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.85" />

      {/* veins / wounds */}
      <g stroke="#6a1018" strokeWidth="1.2" fill="none" opacity="0.55">
        <path d="M100 108 C94 118 100 126 94 136" />
        <path d="M142 106 C148 118 140 128 146 138" />
        <path d="M110 196 C106 206 112 214 108 224" />
      </g>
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
