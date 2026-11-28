"use client";
import { useEffect } from "react";
import { useMansion, type ScareId } from "@/lib/mansion-store";
import { playSting } from "@/lib/mansion-audio";

type FaceKind = "slasher" | "clown" | "wraith" | "doll";

function Face({ final = false, kind = "wraith" }: { final?: boolean; kind?: FaceKind }) {
  const common = `scare-face ${final ? "scare-face-final" : ""}`;
  if (kind === "slasher") {
    return (
      <svg viewBox="0 0 240 320" className={common} aria-hidden="true">
        <defs>
          <linearGradient id="maskG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#efe7d8" /><stop offset="100%" stopColor="#8e8579" />
          </linearGradient>
          <filter id="maskRough"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.2"/></filter>
        </defs>
        <path d="M120 16 C182 16 212 66 210 128 C206 196 180 258 120 308 C60 258 34 196 30 128 C28 66 58 16 120 16 Z" fill="url(#maskG)" filter="url(#maskRough)" />
        <path d="M54 118 C72 94 100 92 120 104 C140 92 168 94 186 118 C170 112 150 114 120 128 C90 114 70 112 54 118 Z" fill="#120b0d" opacity="0.9" />
        <ellipse cx="88" cy="138" rx="18" ry="24" fill="#050203" />
        <ellipse cx="152" cy="138" rx="18" ry="24" fill="#050203" />
        <path d="M88 126 C92 150 84 154 88 166 M152 126 C148 150 156 154 152 166" stroke="#6a1018" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M120 164 L108 200 L132 200 Z" fill="#050203" />
        <path d="M76 236 C94 220 146 220 164 236 C146 248 94 248 76 236 Z" fill="#050203" />
        <g stroke="#7a121d" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M68 70 L86 104" /><path d="M172 72 L154 104" /><path d="M120 40 L120 76" />
          <path d="M52 190 C66 206 60 224 70 242" /><path d="M188 190 C174 206 180 224 170 242" />
        </g>
        <path d="M96 242 C98 258 92 272 96 290" stroke="#8f1d2c" strokeWidth="4" strokeLinecap="round" fill="none" />
      </svg>
    );
  }
  if (kind === "clown") {
    return (
      <svg viewBox="0 0 240 320" className={common} aria-hidden="true">
        <defs>
          <radialGradient id="clownSkin" cx="50%" cy="40%" r="65%"><stop offset="0%" stopColor="#f4efe7"/><stop offset="100%" stopColor="#b9aea0"/></radialGradient>
          <filter id="clownR"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.4"/></filter>
        </defs>
        <path d="M120 12 C184 14 214 64 210 128 C206 196 180 260 120 312 C60 260 34 196 30 128 C26 64 56 14 120 12 Z" fill="url(#clownSkin)" filter="url(#clownR)" />
        <path d="M44 120 C36 90 48 52 84 44 C70 66 62 92 60 124 Z" fill="#6d121d" />
        <path d="M196 120 C204 90 192 52 156 44 C170 66 178 92 180 124 Z" fill="#6d121d" />
        <path d="M64 126 L86 110 L108 126 L86 142 Z" fill="#12070a" />
        <path d="M132 126 L154 110 L176 126 L154 142 Z" fill="#12070a" />
        <circle cx="86" cy="126" r="4" fill="#ff3347" />
        <circle cx="154" cy="126" r="4" fill="#ff3347" />
        <circle cx="120" cy="178" r="16" fill="#8f1d2c" />
        <circle cx="120" cy="174" r="10" fill="#c43d4f" opacity="0.6" />
        <path d="M58 214 C82 246 158 246 182 214 C170 268 70 268 58 214 Z" fill="#12060a" />
        <g fill="#efe7d8">
          {Array.from({length:9}).map((_,i)=>{const x=70+i*11; return <path key={i} d={`M${x} 214 L${x+5} ${i%2?232:238} L${x+10} 214 Z`} />})}
        </g>
        <path d="M72 220 C54 236 52 256 60 274 M168 220 C186 236 188 256 180 274" stroke="#8f1d2c" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M84 96 L84 156 M156 96 L156 156" stroke="#1a0d10" strokeWidth="3" opacity="0.5" />
      </svg>
    );
  }
  if (kind === "doll") {
    return (
      <svg viewBox="0 0 240 320" className={common} aria-hidden="true">
        <defs>
          <radialGradient id="porcelain" cx="50%" cy="38%" r="65%"><stop offset="0%" stopColor="#f3eee7"/><stop offset="100%" stopColor="#b7aea3"/></radialGradient>
        </defs>
        <path d="M120 14 C180 14 210 64 208 126 C204 194 180 258 120 310 C60 258 36 194 32 126 C30 64 60 14 120 14 Z" fill="url(#porcelain)" />
        <path d="M48 96 C76 52 164 52 192 96 C176 74 150 58 120 58 C90 58 64 74 48 96 Z" fill="#2a1a12" />
        <ellipse cx="86" cy="138" rx="18" ry="14" fill="#111" />
        <ellipse cx="154" cy="138" rx="18" ry="14" fill="#111" />
        <circle cx="90" cy="134" r="5" fill="#f4efe7" />
        <circle cx="158" cy="134" r="5" fill="#f4efe7" />
        <path d="M84 160 C86 174 82 186 86 198" stroke="#7a121d" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M120 170 L112 192 L128 192 Z" fill="#8a7f76" opacity="0.5" />
        <path d="M78 228 C98 212 142 212 162 228 C142 242 98 242 78 228 Z" fill="#2a0b10" />
        <path d="M78 228 C98 218 142 218 162 228" stroke="#6a1018" strokeWidth="2" fill="none" />
        <g stroke="#2a1a1c" strokeWidth="2.2" fill="none">
          <path d="M132 44 L122 90 L136 128 L118 170 L130 214 L116 260" />
          <path d="M66 180 L86 196 L72 214" />
        </g>
        <g stroke="#7a121d" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M58 122 L72 122 M168 122 L182 122 M58 144 L72 144 M168 144 L182 144" />
        </g>
      </svg>
    );
  }
  // wraith (default)
  return (
    <svg viewBox="0 0 240 320" className={common} aria-hidden="true">
      <defs>
        <radialGradient id="skin2" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#d4c7b6" /><stop offset="45%" stopColor="#8d8074" /><stop offset="78%" stopColor="#4a3d38" /><stop offset="100%" stopColor="#120c0e" />
        </radialGradient>
        <radialGradient id="socket2" cx="50%" cy="45%" r="55%"><stop offset="0%" stopColor="#000" /><stop offset="55%" stopColor="#080205" /><stop offset="100%" stopColor="#2b060c" /></radialGradient>
        <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffe8e8" /><stop offset="45%" stopColor="#ff3b4d" /><stop offset="100%" stopColor="#5a0008" /></radialGradient>
        <linearGradient id="bloodDrip" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8f1d2c" /><stop offset="100%" stopColor="#3a050b" /></linearGradient>
        <filter id="rough2"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="glowRed"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path d="M120 10 C184 12 216 62 212 126 C208 196 182 262 120 314 C58 262 32 196 28 126 C24 62 56 12 120 10 Z" fill="url(#skin2)" filter="url(#rough2)" />
      <path d="M48 150 C64 128 72 122 86 128 C74 138 66 156 62 178 Z" fill="#12080b" opacity="0.45" />
      <path d="M192 150 C176 128 168 122 154 128 C166 138 174 156 178 178 Z" fill="#12080b" opacity="0.45" />
      <path d="M56 82 C82 46 158 46 184 82 C172 60 150 40 120 40 C90 40 68 60 56 82 Z" fill="#120d10" opacity="0.9" />
      <ellipse cx="84" cy="134" rx="28" ry="22" fill="url(#socket2)" />
      <ellipse cx="156" cy="134" rx="28" ry="22" fill="url(#socket2)" />
      <g filter="url(#glowRed)">
        <circle cx="84" cy="136" r="5.5" fill="url(#eyeGlow)" /><circle cx="156" cy="136" r="5.5" fill="url(#eyeGlow)" />
        <circle cx="84" cy="136" r="1.8" fill="#140004" /><circle cx="156" cy="136" r="1.8" fill="#140004" />
      </g>
      <path d="M120 144 L108 186 L120 192 L132 186 Z" fill="#1a0c10" opacity="0.85" />
      <path d="M62 228 C84 204 156 204 178 228 C160 256 80 256 62 228 Z" fill="#0d0306" />
      <g fill="#ddd0be">
        <path d="M74 228 L80 212 L86 230 Z" /><path d="M88 228 L94 208 L100 232 Z" /><path d="M102 230 L110 206 L116 234 Z" />
        <path d="M122 234 L128 206 L136 230 Z" /><path d="M138 232 L144 210 L150 228 Z" /><path d="M152 230 L158 214 L164 228 Z" />
      </g>
      <path d="M92 236 C94 250 90 266 94 282" stroke="url(#bloodDrip)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M146 238 C144 252 150 268 146 284" stroke="url(#bloodDrip)" strokeWidth="3" strokeLinecap="round" fill="none" />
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
  const faceByScare: Record<ScareId, FaceKind> = {
    "sudden-face": "slasher",
    portrait: "doll",
    shadow: "wraith",
    flicker: "clown",
    door: "wraith",
    final: "slasher",
  };

  return (
    <div className={`scare-overlay scare-${id}`} aria-hidden="true" key={scare.nonce}>
      <div className="scare-flash" />
      {id === "sudden-face" && (
        <div className="scare-center">
          <Face kind={faceByScare[id]} />
        </div>
      )}
      {id === "final" && (
        <div className="scare-center">
          <div className="scare-veins" />
          <Face final kind={faceByScare[id]} />
          <p className="scare-final-line">IT IS ALREADY INSIDE.</p>
        </div>
      )}
      {id === "portrait" && (
        <div className="scare-center">
          <div className="scare-frame">
            <Face kind={faceByScare[id]} />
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
