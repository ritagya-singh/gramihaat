import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-green-700">
          GramiHaat
        </h1>

        <ul className="hidden md:flex gap-8 items-center">

      <li>
        <Link
        href="/"
        className="hover:text-green-700 transition"
        >
        Home
        </Link>
      </li>

      <li>
        <Link
          href="/about"
          className="hover:text-green-700 transition"
        >
        About
        </Link>
      </li>

      <li>
        <Link
          href="/services"
          className="hover:text-green-700 transition"
        >
        Services
        </Link>
      </li>

      <li>
        <Link
        href="/entrepreneur"
        className="hover:text-green-700 transition"
        >
        Entrepreneur
        </Link>
      </li>

      <li>
        <Link
        href="/contact"
        className="hover:text-green-700 transition"
        >
        Contact
        </Link>
      </li>

    </ul>

       <Link href="/entrepreneur">

    <button
      className="
        bg-green-700
        text-white
        px-5
        py-2
        rounded-lg
        hover:bg-green-800
        transition
      "
    >
    Become Partner
    </button>

  </Link>

      </div>
    </nav>
  );
}