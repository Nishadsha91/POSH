import { galleryVideos } from "../data/galleryVideos";
import VideoCarousel from "./VideoCarousel";

function GallerySection() {
  return (
    <section id="gallery" className="section-padding bg-emerald-50/60" aria-labelledby="gallery-title">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">Gallery</p>
            <h2 id="gallery-title" className="mt-3 font-display text-4xl font-bold text-emerald-950 sm:text-5xl">
              Salon reels for cuts, care, and grooming
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              Short videos from the chair, treatment room, and styling floor.
            </p>
          </div>
          <a
            href="https://www.instagram.com/poshfamilysalon/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit rounded-lg border border-emerald-900/20 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:border-emerald-900 hover:bg-white"
          >
            Follow on Instagram
          </a>
        </div>

        <VideoCarousel videos={galleryVideos} />
      </div>
    </section>
  );
}

export default GallerySection;
