const whatsappHref =
  "https://wa.me/918590093274?text=Hi%20POSH%20Family%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment.";

function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-emerald-950 text-white" aria-labelledby="contact-title">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-200">Visit POSH</p>
          <h2 id="contact-title" className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Book your next salon day
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-emerald-50/80">
            POSH Family Salon is located in Kurupath, Kondotty, Kerala. Call or message us for appointments, service
            guidance, and availability.
          </p>

          <div className="mt-8 space-y-5 text-sm text-emerald-50/85">
            <div>
              <p className="font-semibold text-white">Address</p>
              <p className="mt-1">A T tower, Kurupath - Chirayil Rd, Kondotty, Kerala 673638</p>
            </div>
            <div>
              <p className="font-semibold text-white">Phone</p>
              <a href="tel:+918590093274" className="mt-1 inline-block transition hover:text-emerald-200">
                +91 8590093274
              </a>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:brightness-105"
            >
              WhatsApp Booking
            </a>
          </div>
        </div>

        <div className="grid gap-6">
          <form className="rounded-lg bg-white p-6 text-slate-900 shadow-2xl shadow-black/20" aria-label="Contact form">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-700"
                />
              </label>
              <label className="text-sm font-medium">
                Phone
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-700"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-medium">
              Service
              <input
                type="text"
                name="service"
                placeholder="Haircut, facial, makeup..."
                className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-700"
              />
            </label>
            <label className="mt-4 block text-sm font-medium">
              Message
              <textarea
                name="message"
                rows="4"
                placeholder="Preferred date, time, or treatment details"
                className="mt-2 w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-700"
              />
            </label>
            <button
              type="button"
              className="mt-5 w-full rounded-lg bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Send Enquiry
            </button>
          </form>

          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/10">
            <iframe
              title="POSH Family Salon location map"
              src="https://www.google.com/maps?q=Kurupath%2C%20Kondotty%2C%20Kerala&output=embed"
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
