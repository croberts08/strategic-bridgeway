import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ink/90 backdrop-blur border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="Strategic Bridgeway Logo"
            width={120}
            height={120}
            priority
          />
          <div>
            <h1 className="text-lg font-bold text-white">
              Strategic Bridgeway
            </h1>
            <p className="text-xs text-fog">
              Delivering Innovative Solutions
            </p>
          </div>
        </div>

        <div className="hidden gap-8 font-medium md:flex">
          <a href="#" className="text-fog hover:text-signal transition-colors">
            Home
          </a>
          <a href="#about" className="text-fog hover:text-signal transition-colors">
            About
          </a>
          <a href="#services" className="text-fog hover:text-signal transition-colors">
            Services
          </a>
          <a href="#contact" className="text-fog hover:text-signal transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}