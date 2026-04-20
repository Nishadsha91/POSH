import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const bookingHref =
  "https://wa.me/918590093274?text=Hi%20POSH%20Family%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment.";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 rounded-b-lg shadow-lg border transition-all duration-300 ${
        isScrolled
          ? "border-emerald-950/10 bg-white/95  shadow-[0_10px_32px_rgba(6,78,59,0.08)] backdrop-blur"
          : "border-transparent bg-white/90 backdrop-blur"
      }`}
    >
      <nav className="container-shell flex h-16 items-center gap-3 sm:h-[72px] md:h-20 lg:gap-6">

  {/* LEFT - LOGO */}
  <div className="flex min-w-0 flex-1 items-center">
    <a
      href="#home"
      className="flex h-full w-[116px] shrink-0 items-center overflow-hidden sm:w-[150px] md:w-[180px] lg:w-[200px]"
      onClick={closeMenu}
      aria-label="POSH Family Salon home"
    >
      <img
        src="/posh_logo.png"
        alt="POSH Hair. Skin & You."
        className="h-10  w-full object-contain object-left sm:max-h-12 md:max-h-14"
      />
      <span className="sr-only">POSH Family Salon</span>
    </a>
  </div>

  {/* CENTER - NAV LINKS */}
  <div className="hidden min-w-0 flex-1 justify-center lg:flex">
    <ul className="flex items-center gap-6 text-sm font-medium text-slate-700 xl:gap-8">
      {navLinks.map((link) => (
        <li key={link.href}>
          <a
            className="relative pb-1 transition hover:text-emerald-900 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:rounded-full after:bg-emerald-900 after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
            href={link.href}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>

  {/* RIGHT - BUTTON */}
  <div className="hidden min-w-0 flex-1 justify-end lg:flex">
    <a
      href={bookingHref}
      target="_blank"
      rel="noreferrer"
      className="rounded-lg bg-emerald-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/15 transition hover:bg-emerald-800"
    >
      Book Appointment
    </a>
  </div>

  {/* MOBILE MENU BUTTON */}
  <button
    type="button"
    className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-900/15 text-emerald-950 lg:hidden"
    aria-label="Toggle navigation menu"
    aria-expanded={isOpen}
    onClick={() => setIsOpen((value) => !value)}
  >
    <span className="relative h-4 w-5">
      <span
        className={`absolute left-0 h-0.5 w-5 bg-current transition ${isOpen ? "top-2 rotate-45" : "top-0"}`}
      />
      <span
        className={`absolute left-0 top-2 h-0.5 w-5 bg-current transition ${isOpen ? "opacity-0" : "opacity-100"}`}
      />
      <span
        className={`absolute left-0 h-0.5 w-5 bg-current transition ${isOpen ? "top-2 -rotate-45" : "top-4"}`}
      />
    </span>
  </button>

      </nav>

      <div
        className={`grid overflow-hidden border-t border-emerald-950/10 bg-white transition-all duration-300 lg:hidden ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <div className="container-shell flex flex-col gap-2 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href={bookingHref}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="mt-2 rounded-lg bg-emerald-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
