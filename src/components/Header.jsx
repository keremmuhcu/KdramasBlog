import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Link, ScrollRestoration } from "react-router";
import logo from "../assets/logo.png";
import Search from "./Search";
import { navigationItems } from "../constants/navigationItems";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-lg mb-2">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-14 gap-4">
          {/* Logo & Başlık */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
            onClick={closeMenu}
          >
            <img src={logo} alt="kdramalarım logo" className="h-8" />
            <span className="text-lg font-semibold">kdramalarım</span>
          </Link>

          {/* Masaüstü Menü */}
          <nav className="hidden lg:flex gap-8">
            {navigationItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({isActive}) => 
                  `font-medium hover:text-accent transition-colors whitespace-nowrap ${
                    isActive ? "text-darky font-bold border-b-2 border-darky" : "hover:text-darky"
                  }`
                  
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Masaüstü Arama */}
          <Search className="hidden md:flex flex-1 max-w-xs" closeMenu={closeMenu} />

          {/* Mobil Menü Butonu */}
          <button
            className="lg:hidden p-2 hover:bg-opacity-10 rounded transition-colors flex-shrink-0"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobil Menü İçeriği */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-primary border-t fixed top-14 left-0 right-0">
          <div className="container mx-auto px-4 py-4">
            {/* Mobil Arama (sadece küçük ekranlarda) */}
            <div className="md:hidden mb-4">
              <Search className="w-full" isMobile={true} closeMenu={closeMenu} />
            </div>

            <div className="flex flex-col gap-4">
              {navigationItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={closeMenu}
                  className={({isActive}) => 
                    `py-2 font-medium hover:text-accent transition-colors ${
                    isActive
                      ? "text-darky font-bold px-3 rounded"
                      : "hover:text-darky"
                  }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>
      )}
      <ScrollRestoration />
    </header>
  );
};

export default Header;
