export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div>
          <h1 className="text-xl font-bold tracking-wide text-slate-900">
            Strategic Bridgeway
          </h1>
        </div>

        <div className="hidden gap-8 font-medium md:flex">
          <a href="#" className="hover:text-teal-600">
            Home
          </a>

          <a href="#" className="hover:text-teal-600">
            About
          </a>

          <a href="#" className="hover:text-teal-600">
            Services
          </a>

          <a href="#" className="hover:text-teal-600">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
