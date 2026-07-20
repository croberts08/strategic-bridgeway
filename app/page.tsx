import Services from "../components/Services";
import Navbar from "../components/Navbar";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="relative overflow-hidden bg-ink pt-40 pb-32">
        <div
          className="absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #29D3C6 0%, transparent 70%)" }}
        />

        <svg
          className="pointer-events-none absolute right-0 top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 opacity-25 lg:block"
          viewBox="0 0 400 400"
          fill="none"
        >
          <line x1="60" y1="80" x2="200" y2="60" stroke="#29D3C6" strokeWidth="1" />
          <line x1="200" y1="60" x2="340" y2="120" stroke="#29D3C6" strokeWidth="1" />
          <line x1="200" y1="60" x2="180" y2="200" stroke="#29D3C6" strokeWidth="1" />
          <line x1="180" y1="200" x2="60" y2="80" stroke="#29D3C6" strokeWidth="1" />
          <line x1="180" y1="200" x2="340" y2="120" stroke="#29D3C6" strokeWidth="1" />
          <line x1="180" y1="200" x2="120" y2="330" stroke="#29D3C6" strokeWidth="1" />
          <line x1="180" y1="200" x2="300" y2="300" stroke="#29D3C6" strokeWidth="1" />
          <circle cx="60" cy="80" r="4" fill="#29D3C6" />
          <circle cx="200" cy="60" r="4" fill="#29D3C6" />
          <circle cx="340" cy="120" r="4" fill="#29D3C6" />
          <circle cx="120" cy="330" r="4" fill="#29D3C6" />
          <circle cx="300" cy="300" r="4" fill="#29D3C6" />
          <circle cx="180" cy="200" r="6" fill="#29D3C6" className="animate-pulse" />
        </svg>
        <div
          className="absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #29D3C6 0%, transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 font-mono text-sm font-semibold uppercase tracking-[0.3em] text-signal">
            [ Strategic Bridgeway ]
          </p>

          <h1 className="max-w-4xl mx-auto font-display text-5xl font-bold leading-tight text-white">
            Bridging Technology.
            <br />
            Securing Missions.
          </h1>

          <p className="mt-8 max-w-2xl mx-auto text-xl text-fog">
            Strategic Bridgeway delivers modern IT, cybersecurity, cloud,
            and governance solutions that help organizations operate
            securely and efficiently.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <a
              href="#services"
              className="rounded-lg bg-steel px-6 py-3 text-white font-semibold shadow-lg shadow-steel/30 hover:bg-steel/90 hover:shadow-steel/50 transition-all"
            >
              Explore Services
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white hover:border-signal hover:text-signal transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
      <div className="h-24 bg-gradient-to-b from-ink to-white" />

      <About />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}