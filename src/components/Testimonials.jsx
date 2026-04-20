import { useEffect, useState } from "react";
import { testimonials } from "../data/servicesData";

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = () => {
    setActiveIndex((current) => (current === testimonials.length - 1 ? 0 : current + 1));
  };

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const intervalId = window.setInterval(goToNext, 3000);
    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const getOffset = (index) => {
    const rawOffset = index - activeIndex;

    if (rawOffset > testimonials.length / 2) {
      return rawOffset - testimonials.length;
    }

    if (rawOffset < -testimonials.length / 2) {
      return rawOffset + testimonials.length;
    }

    return rawOffset;
  };

  const getCardClassName = (offset) => {
    if (offset === 0) {
      return "z-20 -translate-x-1/2 scale-100 opacity-100 blur-0";
    }

    if (offset === -1) {
      return "pointer-events-none -translate-x-[170%] scale-95 opacity-0 blur-0 md:-translate-x-[162%] md:scale-90 md:opacity-55 md:blur-sm";
    }

    if (offset === 1) {
      return "pointer-events-none translate-x-[70%] scale-95 opacity-0 blur-0 md:translate-x-[62%] md:scale-90 md:opacity-55 md:blur-sm";
    }

    return "pointer-events-none translate-x-[180%] scale-90 opacity-0";
  };

  return (
    <section className="section-padding bg-white" aria-labelledby="testimonials-title">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">Client Notes</p>
          <h2 id="testimonials-title" className="mt-3 font-display text-4xl font-bold text-emerald-950 sm:text-5xl">
            Trusted by style-conscious families
          </h2>
        </div>

        <div
          className="mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative mx-auto h-[340px] max-w-sm overflow-hidden md:h-[330px] md:max-w-none md:overflow-visible">
            {testimonials.map((item, index) => {
              const offset = getOffset(index);

              return (
                <article
                  key={item.name}
                  className={`absolute left-1/2 top-0 w-full max-w-sm rounded-lg border border-emerald-950/10 bg-white p-7 shadow-xl shadow-emerald-950/10 transition-all duration-500 md:max-w-[360px] ${getCardClassName(
                    offset,
                  )}`}
                >
                  <div className="flex gap-1 text-emerald-600" aria-label={`${item.rating} star rating`}>
                    {Array.from({ length: item.rating }).map((_, starIndex) => (
                      <svg key={starIndex} viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                        <path d="m12 2.5 2.9 6 6.6 1-4.8 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.8-4.6 6.6-1L12 2.5Z" />
                      </svg>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">"{item.review}"</p>
                  <h3 className="mt-6 font-semibold text-emerald-950">{item.name}</h3>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            {/* <button
              type="button"
              onClick={goToPrevious}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-900/15 bg-white text-emerald-950 shadow-sm transition hover:border-emerald-900 hover:bg-emerald-900 hover:text-white"
              aria-label="Previous testimonial"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                <path d="m14.8 5.3 1.4 1.4L10.9 12l5.3 5.3-1.4 1.4L8.1 12l6.7-6.7Z" />
              </svg>
            </button> */}

            <div className="flex items-center gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex ? "w-8 bg-emerald-900" : "w-2.5 bg-emerald-900/20 hover:bg-emerald-900/45"
                  }`}
                  aria-label={`Show testimonial from ${item.name}`}
                />
              ))}
            </div>
{/* 
            <button
              type="button"
              onClick={goToNext}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-900/15 bg-white text-emerald-950 shadow-sm transition hover:border-emerald-900 hover:bg-emerald-900 hover:text-white"
              aria-label="Next testimonial"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                <path d="M9.2 18.7 7.8 17.3l5.3-5.3-5.3-5.3 1.4-1.4 6.7 6.7-6.7 6.7Z" />
              </svg>
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
