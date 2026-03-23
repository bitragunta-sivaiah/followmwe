"use client";
import { useState } from "react";
import { Music, ExternalLink, TestTube2 } from "lucide-react";
import type { Song } from "@/types";

interface Props {
  song: Song;
  index: number;
}

export default function SongCard({ song, index }: Props) {
  const [hovered, setHovered] = useState(false);
  const accent = song.accentColor || "var(--accent)";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center gap-3 p-3 rounded-xl transition-all"
      style={{
        background: hovered ? `${accent}12` : "var(--surface-sunken)",
        border: `1px solid ${hovered ? accent + "40" : "var(--border)"}`,
      }}
    >
      {/* Cover */}
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
        style={{ background: `${accent}20` }}
      >
        {song.coverEmoji}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>
            {song.title}
          </p>
          {song.isSample && (
            <span
              className="text-[8px] font-bold px-1 py-0.5 rounded flex-shrink-0"
              style={{ background: "rgba(251,191,36,0.2)", color: "#fbbf24" }}
            >
              SAMPLE
            </span>
          )}
        </div>
        <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
          {song.artist} · {song.genre}
        </p>
      </div>

      {/* Duration + link */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{song.duration}</span>
        {song.bpm && (
          <span className="text-[9px] px-1 rounded" style={{ background: "var(--surface-raised)", color: "var(--text-muted)" }}>
            {song.bpm} bpm
          </span>
        )}
        {song.spotifyUrl ? (
          <a href={song.spotifyUrl} target="_blank" rel="noopener noreferrer"
            className="p-1 rounded hover:bg-white/10" style={{ color: "var(--text-muted)" }}>
            <ExternalLink size={12} />
          </a>
        ) : (
          <div className="p-1" style={{ color: accent }}>
            <Music size={12} />
          </div>
        )}
      </div>
    </div>
  );
}
