"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Video, VideoOff, ScreenShare, PhoneOff } from "lucide-react";
import { Shell } from "@/components/layout/Shell";
import { Frankie } from "@/components/Frankie";
import { Panels } from "@/components/meeting/Panels";
import { MeetingBackdrop } from "@/components/mansion/MeetingBackdrop";
import { useApp, NO_ENTRIES } from "@/stores/app-store";
import { useAuth } from "@/stores/auth-store";
import { useToast } from "@/stores/toast-store";

const round = "flex size-11 items-center justify-center gap-2 rounded-full border transition duration-150 active:scale-95 sm:w-auto sm:px-4";
export default function Room() {
  const { meetingId } = useParams<{ meetingId: string }>();
  const router = useRouter(); const push = useToast((s) => s.push);
  const meeting = useApp((s) => s.meetings.find((m) => m.id === meetingId));
  const entries = useApp((s) => s.transcripts[meetingId] ?? NO_ENTRIES);
  const setStatus = useApp((s) => s.setStatus);
  const user = useAuth((s) => s.user);
  const [mic, setMic] = useState(true); const [cam, setCam] = useState(false); const [share, setShare] = useState(false);
  const [chamber, setChamber] = useState(true);
  // Active speaker: highlight whoever just added a transcript entry, for 4 seconds
  const [active, setActive] = useState<string | null>(null);
  const prev = useRef(entries.length);
  useEffect(() => {
    const grew = entries.length > prev.current; prev.current = entries.length;
    if (!grew) return;
    setActive(entries[entries.length - 1].speaker);
    const t = setTimeout(() => setActive(null), 4000);
    return () => clearTimeout(t);
  }, [entries]);
  if (!meeting) return <Shell><p>This meeting doesn&apos;t exist on this device.</p><Link className="link" href="/dashboard">Back to meetings</Link></Shell>;
  const speaking = active;
  const people = [{ n: user?.name.split(" ")[0] ?? "You", host: true, mic, cam, me: true }, ...["Ari", "Noor", "Dev"].map((n, i) => ({ n, host: false, mic: i !== 1, cam: i === 0, me: false }))];
  const tone = (on: boolean) => `${round} ${on ? "border-line bg-obsidian hover:bg-elevated" : "border-crimson/50 bg-crimson/20 text-ink hover:bg-crimson/30"}`;
  const live = meeting.status === "live";
  return (
    <Shell>
      {chamber && <MeetingBackdrop />}
      <div className="meeting-content">
      <header className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="mr-auto min-w-0">
          <h1 className="blood-heading truncate font-display text-2xl">{meeting.title}</h1>
          <p className="mt-0.5 flex items-center gap-2 text-sm text-muted"><span className={`size-2 rounded-full ${live ? "bg-ok" : "bg-muted"}`} aria-hidden />{meeting.status} · {meeting.durationMin} min · ID {meeting.id}</p>
        </div>
        <span className="rounded-md border border-spectral/30 px-2.5 py-1 text-xs text-spectral">Demo room: other participants, camera and screen share are simulated</span>
        <button
          type="button"
          className="min-h-11 rounded-md border border-line bg-obsidian px-3 text-xs text-muted transition hover:border-blood/50 hover:text-ink"
          aria-pressed={chamber}
          onClick={() => setChamber(!chamber)}
        >
          Chamber view {chamber ? "on" : "off"}
        </button>
      </header>
      {live && (
        <div className="mb-4 flex items-center gap-3 rounded-md border border-blood/40 bg-blood/5 px-3 py-2">
          <Frankie mood="thinking" size={36} />
          <span className="font-mono text-xs tracking-[0.2em] text-blood">EXPERIMENT IN PROGRESS</span>
        </div>
      )}
      {share && <p role="status" className="mb-3 rounded-md border border-line bg-obsidian px-3 py-2 text-sm text-muted">Screen share is on (simulated). Nothing is captured or sent.</p>}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <section aria-label="Participants" className="min-w-0">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {people.map((p) => {
              const on = speaking === p.n;
              return (
                <li key={p.n} className={`surface relative flex aspect-video items-center justify-center overflow-hidden transition-shadow duration-200 ${on ? "ring-2 ring-blood" : ""}`}>
                  {p.cam && <div className="absolute inset-0 bg-gradient-to-br from-elevated to-void" aria-hidden />}
                  <span className="relative flex size-16 items-center justify-center rounded-full border border-line bg-elevated font-display text-2xl">{p.n[0]}</span>
                  {p.cam && <span className="absolute right-3 top-3 text-[11px] text-muted">Simulated camera</span>}
                  {on && <span className="bars absolute left-3 top-3 flex h-3.5 items-end gap-0.5" aria-hidden><span /><span /><span /></span>}
                  <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-md bg-void/75 px-2 py-1 text-sm backdrop-blur">
                    {p.mic ? <Mic size={13} aria-label="Microphone on" /> : <MicOff size={13} className="text-danger" aria-label="Microphone off" />}
                    {p.n}{p.me ? " (you)" : ""}{p.host && <span className="ml-1 rounded bg-elevated px-1.5 text-[10px] text-muted">Host</span>}{on && <span className="sr-only"> is speaking</span>}
                  </span>
                </li>
              );
            })}
          </ul>
          <div role="toolbar" aria-label="Meeting controls" className="surface-raised sticky bottom-4 z-10 mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-line bg-lab/95 p-2 backdrop-blur">
            <button className={tone(mic)} aria-pressed={mic} aria-label={mic ? "Mute microphone" : "Unmute microphone"} onClick={() => { setMic(!mic); push(mic ? "Microphone muted (simulated)" : "Microphone on (simulated)"); }}>{mic ? <Mic size={18} /> : <MicOff size={18} />}</button>
            <button className={tone(cam)} aria-pressed={cam} aria-label={cam ? "Turn camera off" : "Turn camera on"} onClick={() => setCam(!cam)}>{cam ? <Video size={18} /> : <VideoOff size={18} />}</button>
            <button className={tone(!share)} aria-pressed={share} aria-label={share ? "Stop screen share" : "Share screen"} onClick={() => setShare(!share)}><ScreenShare size={18} /><span className="hidden text-sm sm:inline">{share ? "Stop sharing" : "Share"}</span></button>
            <span className="mx-1 h-6 w-px bg-line" aria-hidden />
            <Link className={`${round} border-line bg-obsidian hover:bg-elevated`} href="/dashboard" aria-label="Leave meeting"><PhoneOff size={18} /><span className="hidden text-sm sm:inline">Leave</span></Link>
            <button className={`${round} border-transparent bg-crimson text-sm hover:bg-[#a02d42] sm:px-4`} onClick={() => { setStatus(meeting.id, "past"); push("Meeting ended"); router.push("/dashboard"); }}>End<span className="hidden sm:inline"> meeting</span></button>
          </div>
        </section>
        <Panels meetingId={meeting.id} userName={people[0].n} />
      </div>
      </div>
    </Shell>
  );
}
