import { ShoppingCart, Search, Menu, X, Heart } from "lucide-react";
import { useState } from "react";
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3);
  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-tr from-orange-500 via-orange-400 to-yellow-400 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30 rotate-3 hover:rotate-6 transition-transform">
                <span className="text-2xl -rotate-3">🐾</span>
              </div>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-orange-600 to-blue-900 bg-clip-text text-transparent">
                PawStore
              </span>
              <div className="text-xs text-gray-500 -mt-1">
                Votre animalerie
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            <a
              href="#"
              className="px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition font-medium"
            >
              Accueil
            </a>
            <a
              href="#"
              className="px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition font-medium"
            >
              Animaux
            </a>
            <a
              href="#"
              className="px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition font-medium"
            >
              Fournitures
            </a>
            <a
              href="#"
              className="px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition font-medium"
            >
              Services
            </a>
            <a
              href="#"
              className="px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition font-medium"
            >
              Blog
            </a>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-2">
            <button title="btn1" className="p-2.5 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition">
              <Search size={20} />
            </button>
            <button title="btn2" className="p-2.5 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition">
              <Heart size={20} />
            </button>
            <button title="btn3" className="relative p-2.5 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>

            <button className="hidden md:block ml-2 px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition">
              Connexion
            </button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2.5 text-gray-700 hover:bg-gray-100 rounded-xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-100 space-y-2">
            <a
              href="#"
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-xl transition"
            >
              Accueil
            </a>
            <a
              href="#"
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-xl transition"
            >
              Animaux
            </a>
            <a
              href="#"
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-xl transition"
            >
              Fournitures
            </a>
            <a
              href="#"
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-xl transition"
            >
              Services
            </a>
            <a
              href="#"
              className="block py-3 px-4 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-xl transition"
            >
              Blog
            </a>
            <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold">
              Connexion
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
