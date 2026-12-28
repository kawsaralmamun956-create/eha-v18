"use client";
import { useState } from "react";
import { parseVideoEmbed } from "@/lib/video";

export default function VideoPlayer({ url, thumbnail, title = "ভিডিও প্লেয়ার" }) {
  const [playing, setPlaying] = useState(false);
  const parsed = parseVideoEmbed(url);

  if (playing && parsed) {
    if (parsed.type === "video") {
      return (
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-xl">
          <video src={parsed.src} controls autoPlay className="w-full h-full object-cover" />
        </div>
      );
    }
    return (
      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-xl">
        <iframe src={parsed.src} title={title} className="w-full h-full border-0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      </div>
    );
  }

  return (
    <div
      onClick={() => parsed && setPlaying(true)}
      className="relative aspect-video w-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 shadow-xl cursor-pointer group"
    >
      {thumbnail && <img src={thumbnail} alt={title} className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-300" />}
      <div className="absolute inset-0 bg-slate-950/25 flex items-center justify-center">
        <button type="button" aria-label="Play video" className="play-pulse w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-2xl">
          ▶
        </button>
      </div>
    </div>
  );
}
