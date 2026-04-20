import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const whatsappHref =
  "https://wa.me/918590093274?text=Hi%20POSH%20Family%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment.";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Book on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-emerald-950/30 transition hover:scale-105"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 fill-current">
          <path d="M16.04 3.2A12.7 12.7 0 0 0 5.1 22.35L3.4 28.8l6.6-1.65A12.72 12.72 0 1 0 16.04 3.2Zm0 23.2c-2.03 0-3.92-.58-5.52-1.6l-.4-.25-3.9.98 1.04-3.8-.27-.42A10.48 10.48 0 1 1 16.04 26.4Zm5.76-7.86c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59a9.65 9.65 0 0 1-1.78-2.22c-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.48 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.88-.77 2.15-1.51.27-.75.27-1.39.19-1.52-.08-.14-.29-.22-.61-.38Z" />
        </svg>
      </a>
    </div>
  );
}

export default MainLayout;
