const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Gallery", "#gallery"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

function Footer() {
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <img src="/footer_logo.png" alt="POSH Hair. Skin & You." className="h-10 w-32   " />
          <p className="mt-5 max-w-sm text-sm leading-7 text-emerald-50/80">
            Premium grooming, skin care, beauty treatments, and family salon services in Kurupath, Kondotty.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">Quick Links</h2>
          <ul className="mt-5 space-y-3 text-sm text-emerald-50/80">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">Contact</h2>
          <div className="mt-5 space-y-3 text-sm leading-7 text-emerald-50/80">
            <p>Kurupath, Kondotty, Kerala</p>
            <a href="tel:+918590093274" className="block transition hover:text-white">
              +91 8590093274
            </a>
            <a
              href="https://www.instagram.com/poshfamilysalon/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <span aria-hidden="true">Instagram</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs">IG</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-shell text-center text-xs text-emerald-50/60">
          &copy;  {new Date().getFullYear()} POSH Family Salon. Hair. Skin & You.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
