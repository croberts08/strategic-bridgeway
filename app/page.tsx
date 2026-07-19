import Navbar from "../components/Navbar";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">
          Strategic Bridgeway
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          Bridging Technology.
          <br />
          Securing Missions.
        </h1>

        <p className="mt-8 max-w-2xl text-xl text-gray-600">
          Strategic Bridgeway delivers modern IT, cybersecurity, cloud,
          and governance solutions that help organizations operate
          securely and efficiently.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-lg bg-blue-900 px-8 py-4 font-semibold text-white transition hover:bg-blue-800">
            Explore Services
          </button>

          <button className="rounded-lg border border-gray-300 px-8 py-4 font-semibold transition hover:bg-gray-100">
            Contact Us
          </button>
        </div>
      </section>
    </main>
  );
}