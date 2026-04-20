import { useState } from "react";
import VideoCard from "./VideoCard";

function VideoCarousel({ videos }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? videos.length - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === videos.length - 1 ? 0 : current + 1));
  };

  const getOffset = (index) => {
    const rawOffset = index - activeIndex;

    if (rawOffset > videos.length / 2) {
      return rawOffset - videos.length;
    }

    if (rawOffset < -videos.length / 2) {
      return rawOffset + videos.length;
    }

    return rawOffset;
  };

  return (
    <div className="mt-12">
      <div className="relative mx-auto h-[570px] overflow-hidden rounded-xl md:h-[610px] lg:h-[680px]">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-40 w-16 bg-gradient-to-r from-emerald-50/95 to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-40 w-16 bg-gradient-to-l from-emerald-50/95 to-transparent md:w-28" />

        {videos.map((video, index) => {
          const offset = getOffset(index);

          return (
            <VideoCard
              key={video.id}
              video={video}
              isActive={index === activeIndex}
              offset={offset}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={goToPrevious}
          className="flex h-12 w-12 items-center justify-center rounded-lg border border-emerald-900/15 bg-white text-emerald-950 shadow-sm transition hover:border-emerald-900 hover:bg-emerald-900 hover:text-white"
          aria-label="Previous gallery video"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
            <path d="m14.8 5.3 1.4 1.4L10.9 12l5.3 5.3-1.4 1.4L8.1 12l6.7-6.7Z" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${video.title}`}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex ? "w-8 bg-emerald-900" : "w-2.5 bg-emerald-900/20 hover:bg-emerald-900/45"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goToNext}
          className="flex h-12 w-12 items-center justify-center rounded-lg border border-emerald-900/15 bg-white text-emerald-950 shadow-sm transition hover:border-emerald-900 hover:bg-emerald-900 hover:text-white"
          aria-label="Next gallery video"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
            <path d="M9.2 18.7 7.8 17.3l5.3-5.3-5.3-5.3 1.4-1.4 6.7 6.7-6.7 6.7Z" />
          </svg>
        </button>
      </div>

    </div>
  );
}

export default VideoCarousel;
