"use client";
import dynamic from "next/dynamic";
import { CanvasGuard } from "./CanvasGuard";

const MansionCanvas = dynamic(() => import("./MansionCanvas").then((m) => m.MansionCanvas), { ssr: false });

export function MeetingBackdrop() {
  return (
    <div className="meeting-atmosphere" aria-hidden="true">
      <CanvasGuard label="meeting">
        <MansionCanvas variant="meeting" />
      </CanvasGuard>
    </div>
  );
}
