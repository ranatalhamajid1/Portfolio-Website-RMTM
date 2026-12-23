"use client";

import { useRef, useState } from "react";

/** Plays without sound: the piece is about movement. */
export function VideoWork() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <section id="video" aria-labelledby="video-title" className="shell pt-(--space-section)">
      <div className="video-work">
        <div>
          <h2 id="video-title" className="type-section">
            I also make things move.
          </h2>
          <p className="type-lead mt-7 max-w-[28em]">
            I edit short videos and ads, and I use AI for scenes and voices when filming is too slow
            or too expensive.
          </p>
          <p className="mt-5 max-w-[32em] text-ink-2">
            At StreamEdge Digital and Professional Crew I did this next to development work, with
            Premiere Pro, Runway ML and ElevenLabs.
          </p>
        </div>
        <figure>
          <button
            type="button"
            className="video-frame"
            aria-label={playing ? "Pause the video" : "Play the video"}
            onClick={() => {
              const player = video.current;
              if (!player) return;
              if (player.paused) player.play().catch(() => setPlaying(false));
              else player.pause();
            }}
          >
            <video
              ref={video}
              src="/video/kinetic-type.mp4"
              poster="/video/kinetic-type.jpg"
              width={720}
              height={1280}
              preload="none"
              muted
              loop
              playsInline
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
            <span className="video-label" data-playing={playing} aria-hidden="true">
              {playing ? "Pause" : "Play"}
            </span>
          </button>
          <figcaption className="mt-4 text-ink-2">Moving text, 8 seconds, no sound.</figcaption>
        </figure>
      </div>
    </section>
  );
}
