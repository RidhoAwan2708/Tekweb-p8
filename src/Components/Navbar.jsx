import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <nav className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo / Title */}
        <h1 className="text-lg md:text-xl font-bold text-blue-600">
          My Portfolio
        </h1>

        {/* Menu */}
        <div className="flex gap-4 md:gap-6 text-sm md:text-base">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Home
          </Link>
          <Link
            to="/projects"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Projects
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
