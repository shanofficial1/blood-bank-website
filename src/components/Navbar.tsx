import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Logo component
  const BrandLogo = () => (
    <Link to="/" className="flex items-center gap-2 select-none">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
        <div className="w-3 h-4 bg-white rounded-full"></div>
      </div>
      <span className="font-bold text-xl tracking-tight text-on-surface">
        BLOOD <span className="text-primary font-medium text-sm tracking-widest ml-1">CONNECT</span>
      </span>
    </Link>
  );

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 transition-all duration-200" id="navbar-header">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">
        {/* Brand */}
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-semibold text-sm transition-colors hover:text-primary ${
                isActive
                  ? "text-primary"
                  : "text-slate-600"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/find"
            className={({ isActive }) =>
              `font-semibold text-sm transition-colors hover:text-primary ${
                isActive
                  ? "text-primary"
                  : "text-slate-600"
              }`
            }
          >
            Find Blood
          </NavLink>
          <NavLink
            to="/register"
            className={({ isActive }) =>
              `font-semibold text-sm transition-colors hover:text-primary ${
                isActive
                  ? "text-primary"
                  : "text-slate-600"
              }`
            }
          >
            Become a Donor
          </NavLink>
        </nav>

        {/* Action Button & Menu Icon */}
        <div className="flex items-center gap-4">
          <Link
            to="/register"
            className="hidden md:flex bg-primary text-white px-5 py-2 rounded-full font-semibold text-sm hover:bg-primary-container transition-all active:scale-95 shadow-lg shadow-red-200"
          >
            Become a Donor
          </Link>

          <button
            onClick={toggleMenu}
            className="p-2 text-primary hover:bg-primary/5 rounded-lg md:hidden transition-colors outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white shadow-lg animate-in slide-in-from-top-1 duration-200 absolute w-full left-0">
          <div className="px-6 py-6 flex flex-col gap-4">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-sm font-semibold py-2 px-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-primary/5 text-primary"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/find"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-sm font-semibold py-2 px-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-primary/5 text-primary"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              Find Blood
            </NavLink>
            <NavLink
              to="/register"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-sm font-semibold py-2 px-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-primary/5 text-primary"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              Become a Donor
            </NavLink>
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="mt-2 bg-primary text-white px-4 py-2.5 rounded-full text-center font-semibold text-sm transition-all active:scale-95 shadow-lg shadow-red-200"
            >
              Become a Donor
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
