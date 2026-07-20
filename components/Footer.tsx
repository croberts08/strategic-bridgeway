export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-8 py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-white">Strategic Bridgeway</h3>
            <p className="mt-2 text-sm text-slate-400">
              Delivering Innovative Solutions
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase text-slate-200">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">About</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">Services</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase text-slate-200">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>info@strategicbridgeway.com</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © {year} Strategic Bridgeway LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}