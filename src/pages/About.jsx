function About() {
  return (
    <section id="about" className="section-padding bg-white" aria-labelledby="about-title">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative">
          <img
            src="/image.png"
            alt="Salon expert preparing a beauty treatment"
            className="aspect-[4/5] w-full rounded-xl object-cover inset-shadow-sm shadow-2xl shadow-emerald-950/15"
          />
          {/* <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/92 p-5 shadow-xl backdrop-blur">
            <p className="text-sm font-display uppercase tracking-[0.2em] text-emerald-700">P O S H</p>
            <p className="mt-2 font-display text-2xl font-bold text-emerald-950">Hair. Skin & You.</p>
          </div> */}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">About POSH</p>
          <h2 id="about-title" className="mt-3 font-display text-4xl font-bold text-emerald-950 sm:text-5xl">
            Premium grooming with a calm, family-friendly approach
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-600">
            POSH Family Salon offers premium grooming services designed for modern individuals who care about style and
            wellness. Our experts specialize in hair styling, skin care, and beauty treatments using high-quality
            products.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            From everyday haircuts and beard styling to facials, makeup, nails, and hair spa rituals, every service is
            shaped around comfort, detail, and a polished result.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Expert Care", "Quality Products", "Family Salon"].map((item) => (
              <div key={item} className="rounded-lg border border-emerald-950/10 bg-emerald-50/70 p-5">
                <p className="text-sm font-semibold text-emerald-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
