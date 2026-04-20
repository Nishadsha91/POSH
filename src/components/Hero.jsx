const bookingHref =
  "https://wa.me/918590093274?text=Hi%20POSH%20Family%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment.";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-78px)] overflow-hidden bg-emerald-950 text-white"
      aria-labelledby="hero-title"
    >
      <img
        src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1800&q=85"
        alt="Premium salon styling station"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/76 to-emerald-950/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(167,243,208,0.18),transparent_32%)]" />

      <div className="container-shell relative z-10 flex min-h-[calc(100vh-78px)] items-center py-16">
        <div className="max-w-3xl">
          {/* <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-50 backdrop-blur">
            POSH Family Salon
          </p> */}
          <h1 id="hero-title" className="font-display text-balance text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Premium Family Salon Experience
          </h1>
          <p className="mt-5 font-display text-2xl text-emerald-100 sm:text-3xl">Hair. Skin & You.</p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50/85 sm:text-lg">
            Expert hair, skin, makeup, nail, and grooming services crafted for modern families.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={bookingHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-white px-6 py-4 text-center text-sm font-semibold text-emerald-950 shadow-xl shadow-emerald-950/20 transition hover:bg-emerald-50"
            >
              Book Appointment
            </a>
            <a
              href="#services"
              className="rounded-lg border border-white/30 bg-white/10 px-6 py-4 text-center text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
