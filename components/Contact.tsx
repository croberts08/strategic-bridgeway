export default function Contact() {
  return (
    <section id="contact" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-3xl px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase text-blue-900">
            Get In Touch
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Contact Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Have a question or want to work with us? Send a message and
            we'll get back to you as soon as possible.
          </p>
        </div>

        <form className="grid gap-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your full name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-900"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-900"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="How can we help?"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-900"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}