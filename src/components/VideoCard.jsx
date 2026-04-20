import { useEffect, useRef } from "react";

function VideoCard({ video, isActive, offset, onClick }) {
  const videoRef = useRef(null);
  const isVisible = Math.abs(offset) <= 1;

  useEffect(() => {
    const currentVideo = videoRef.current;

    if (!currentVideo) {
      return undefined;
    }

    if (isActive) {
      currentVideo.play().catch(() => {});
    } else {
      currentVideo.pause();
    }

    return undefined;
  }, [isActive]);

  const zIndex = offset === 0 ? "z-30" : "z-20";
  const visibility = isVisible ? "lg:opacity-100" : "lg:pointer-events-none lg:opacity-0";
  const mobileVisibility = isActive ? "opacity-100" : "pointer-events-none opacity-0 lg:pointer-events-auto";
  const desktopPosition =
    offset === 0
      ? "lg:left-1/2 lg:-translate-x-1/2 lg:scale-100 lg:rotate-0"
      : offset < 0
        ? "lg:left-[32%] lg:-translate-x-1/2 lg:scale-[0.86] lg:-rotate-2"
        : "lg:left-[68%] lg:-translate-x-1/2 lg:scale-[0.86] lg:rotate-2";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute left-1/2 top-1/2 w-[min(76vw,330px)] -translate-x-1/2 -translate-y-1/2 scale-100 text-left transition-all duration-500 ease-out md:w-[300px] lg:w-[350px] ${zIndex} ${mobileVisibility} ${visibility} ${desktopPosition}`}
      aria-label={`Show ${video.title}`}
    >
      <article
        className={`group rounded-xl transition-all duration-500 hover:scale-[1.02] ${
          isActive ? "shadow-2xl shadow-emerald-950/25" : "shadow-lg shadow-emerald-950/12 lg:brightness-75"
        }`}
      >
        <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-emerald-950 shadow-lg">
          <video
            ref={videoRef}
            className="h-full w-full rounded-xl object-cover transition duration-500 group-hover:scale-105"
            src={video.video}
            poster={video.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={video.title}
          />

          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-emerald-950/88 via-emerald-950/10 to-transparent" />

          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-900 backdrop-blur">
            {video.category}
          </div>

     
        </div>
      </article>
    </button>
  );
}

export default VideoCard;
