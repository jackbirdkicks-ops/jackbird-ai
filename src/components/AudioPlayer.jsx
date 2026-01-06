// src/components/AudioPlayer.jsx
import React, { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause, FaHeadphones, FaTimes } from "react-icons/fa";

export default function AudioPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false); // panel open/closed
  const [volume, setVolume] = useState(0.75);
  const [progress, setProgress] = useState(0.35);

  // keep volume in sync
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // update progress periodically while playing
  useEffect(() => {
    let raf = null;
    function tick() {
      if (audioRef.current && !audioRef.current.paused) {
        const p = audioRef.current.currentTime / (audioRef.current.duration || 1);
        setProgress(Number.isFinite(p) ? p : 0);
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      const p = audioRef.current.play();
      if (p && p.then) p.catch(() => {});
      setPlaying(true);
    }
  };

  const onSmallClick = () => {
    // single click toggles play/pause (collapsed quick action)
    togglePlay();
  };

  const onSmallDouble = () => {
    // double click opens panel
    setOpen(true);
  };

  const closePanel = () => setOpen(false);

  // seek handler (fake seeking for demo; adjust to real audio durations if you use real audio file)
  const onSeek = (e) => {
    const val = Number(e.target.value);
    setProgress(val);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = val * audioRef.current.duration;
    }
  };

  return (
    <div style={{ position: "fixed", right: 22, bottom: 22, zIndex: 9999, display: "flex", alignItems: "flex-end", gap: 10 }}>
      {/* small collapsed button (always visible) */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button
          onClick={onSmallClick}
          onDoubleClick={onSmallDouble}
          title="Click to Play/Pause — Double-click to open"
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: playing ? "#dc2626" : "#2563eb",
            border: "none",
            color: "#fff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
            flexShrink: 0,
          }}
        >
          {playing ? <FaPause /> : <FaPlay />}
        </button>
      </div>

      {/* sliding panel (open/close) */}
      <div
        style={{
          width: open ? 360 : 0,
          maxWidth: open ? 360 : 0,
          overflow: "hidden",
          borderRadius: 14,
          transition: "max-width .36s cubic-bezier(.2,.9,.2,1), box-shadow .2s",
          boxShadow: open ? "0 12px 40px rgba(2,6,23,0.45)" : "none",
          background: open ? "#0f172a" : "transparent",
          padding: open ? 14 : 0,
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        {open && (
          <div style={{ width: "100%" }}>
            {/* keyframes for equalizer */}
            <style>{`
              @keyframes eq {
                0% { transform: scaleY(0.35); opacity: 0.6; }
                50% { transform: scaleY(1.05); opacity: 1; }
                100% { transform: scaleY(0.45); opacity: 0.7; }
              }
            `}</style>

            {/* header row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "#0b1220",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#cbd5e1",
                }}>
                  <FaHeadphones />
                </div>

                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#f8fafc" }}>Dolby Atmos</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Smooth Surrounding Sound</div>
                </div>
              </div>

              {/* close button */}
              <button
                onClick={closePanel}
                title="Close"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "#0b1220",
                  border: "none",
                  color: "#cbd5e1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <FaTimes />
              </button>
            </div>

            {/* progress slider */}
            <div style={{ marginBottom: 10 }}>
              <input
                aria-label="progress"
                type="range"
                min="0"
                max="1"
                step="0.001"
                value={progress}
                onChange={onSeek}
                style={{
                  width: "100%",
                  accentColor: "#2563eb",
                }}
              />
            </div>

            {/* equalizer area */}
            <div style={{ marginTop: 4 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "end", height: 16 }}>
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 18,
                      height: 8 + (i % 3) * 2,
                      background: "linear-gradient(90deg,#2563eb,#9333ea)",
                      transformOrigin: "bottom center",
                      borderRadius: 4,
                      opacity: playing ? 1 : 0.35,
                      animation: playing ? `eq ${0.6 + (i % 3) * 0.12}s ease-in-out ${i * 0.05}s infinite` : "none",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* audio element (place file at public/ambient-loop.mp3 or change path) */}
      <audio ref={audioRef} src="/ambient-loop.mp3" preload="auto" loop />
    </div>
  );
}
