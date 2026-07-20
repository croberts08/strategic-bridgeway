export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-8 text-center">
        <p className="mb-3 font-mono text-xs tracking-[0.3em] text-steel">
          [ ABOUT US ]
        </p>
        <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Who We Are
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
          Strategic Bridgeway partners with organizations to modernize their
          technology, strengthen their security posture, and stay compliant
          in an evolving digital landscape. Our team blends deep technical
          expertise with a clear understanding of mission-critical
          operations, so every solution we deliver is built to be secure,
          scalable, and dependable.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-4xl font-bold text-steel">100%</p>
            <p className="mt-2 text-sm text-slate-600">Client-Focused Approach</p>
          </div>
          <div>
            <p className="font-display text-4xl font-bold text-steel">24/7</p>
            <p className="mt-2 text-sm text-slate-600">Security-Minded Support</p>
          </div>
          <div>
            <p className="font-display text-4xl font-bold text-steel">360°</p>
            <p className="mt-2 text-sm text-slate-600">Full-Spectrum IT Solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
}