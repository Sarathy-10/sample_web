function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full flex items-center justify-between px-12 py-6">

      {/* Logo */}
      <h1 className="text-3xl font-black tracking-wider bg-gradient-to-r from-yellow-300 via-orange-500 to-red-600 bg-clip-text text-transparent">
        LAKSHAYA
      </h1>

      {/* Navigation */}
      <ul className="flex items-center gap-10 uppercase font-semibold text-lg">

        <li>
          <a
            href="#home"
            className="relative text-white transition-all duration-300 hover:text-orange-400
            after:absolute after:left-0 after:-bottom-2 after:h-[2px]
            after:w-0 after:bg-orange-500 after:transition-all
            after:duration-300 hover:after:w-full"
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#legacy"
            className="relative text-white transition-all duration-300 hover:text-orange-400
            after:absolute after:left-0 after:-bottom-2 after:h-[2px]
            after:w-0 after:bg-orange-500 after:transition-all
            after:duration-300 hover:after:w-full"
          >
            Legacy
          </a>
        </li>

        <li>
          <a
            href="#sports"
            className="relative text-white transition-all duration-300 hover:text-orange-400
            after:absolute after:left-0 after:-bottom-2 after:h-[2px]
            after:w-0 after:bg-orange-500 after:transition-all
            after:duration-300 hover:after:w-full"
          >
            Sports
          </a>
        </li>

        <li>
          <a
            href="#gallery"
            className="relative text-white transition-all duration-300 hover:text-orange-400
            after:absolute after:left-0 after:-bottom-2 after:h-[2px]
            after:w-0 after:bg-orange-500 after:transition-all
            after:duration-300 hover:after:w-full"
          >
            Gallery
          </a>
        </li>

        <li>
          <a
            href="#team"
            className="relative text-white transition-all duration-300 hover:text-orange-400
            after:absolute after:left-0 after:-bottom-2 after:h-[2px]
            after:w-0 after:bg-orange-500 after:transition-all
            after:duration-300 hover:after:w-full"
          >
            Team
          </a>
        </li>

        <li>
          <a
            href="#sponsors"
            className="relative text-white transition-all duration-300 hover:text-orange-400
            after:absolute after:left-0 after:-bottom-2 after:h-[2px]
            after:w-0 after:bg-orange-500 after:transition-all
            after:duration-300 hover:after:w-full"
          >
            Sponsors
          </a>
        </li>

      </ul>

      {/* Register Button */}
      <button
        className="rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600
        px-7 py-3 font-bold text-white
        transition-all duration-300
        hover:scale-105
        hover:shadow-[0_0_25px_rgba(255,120,0,0.8)]"
      >
        Register
      </button>

    </nav>
  );
}

export default Navbar;