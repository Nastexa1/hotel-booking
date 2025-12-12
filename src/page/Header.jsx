import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <h1 className="text-2xl font-bold text-indigo-700 tracking-wide">
          LunaVista <span className="text-gray-800">Hotel</span>
        </h1>

        {/* NAV LINKS - DESKTOP */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-700 font-semibold hover:text-indigo-600">Home</Link>
          <Link to="/about" className="text-gray-700 font-semibold hover:text-indigo-600">About</Link>
          <Link to="/rooms" className="text-gray-700 font-semibold hover:text-indigo-600">Rooms</Link>
          <Link to="/service" className="text-gray-700 font-semibold hover:text-indigo-600">Services</Link>
          <Link to="/contact" className="text-gray-700 font-semibold hover:text-indigo-600">Contact</Link>
        </nav>

        {/* ICONS - DESKTOP */}
        <div className="hidden md:flex items-center gap-5 text-gray-700 text-xl">
          <i className="fa-solid fa-magnifying-glass hover:text-indigo-600 cursor-pointer"></i>
          <i className="fa-regular fa-heart hover:text-indigo-600 cursor-pointer"></i>
          <i className="fa-solid fa-user hover:text-indigo-600 cursor-pointer"></i>
        </div>

        {/* HAMBURGER BUTTON */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setOpen(!open)}
        >
          <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4 animate-slideDown">
          <Link to="/" className="block text-gray-700 font-semibold hover:text-indigo-600">Home</Link>
          <Link to="/about" className="block text-gray-700 font-semibold hover:text-indigo-600">About</Link>
          <Link to="/rooms" className="block text-gray-700 font-semibold hover:text-indigo-600">Rooms</Link>
          <Link to="/services" className="block text-gray-700 font-semibold hover:text-indigo-600">Services</Link>
          <Link to="/contact" className="block text-gray-700 font-semibold hover:text-indigo-600">Contact</Link>

          <div className="flex items-center gap-5 text-gray-700 text-xl pt-3 border-t">
            <i className="fa-solid fa-magnifying-glass hover:text-indigo-600 cursor-pointer"></i>
            <i className="fa-regular fa-heart hover:text-indigo-600 cursor-pointer"></i>
            <i className="fa-solid fa-user hover:text-indigo-600 cursor-pointer"></i>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
