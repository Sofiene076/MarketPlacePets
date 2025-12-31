function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-tr from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                <span className="text-2xl">🐾</span>
              </div>
              <span className="text-2xl font-bold">PawStore</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Votre destination de confiance pour des animaux heureux et en
              bonne santé depuis 2020.
            </p>
            <div className="flex space-x-3">
              <button className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-xl flex items-center justify-center transition">
                <span>f</span>
              </button>
              <button className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-xl flex items-center justify-center transition">
                <span>𝕏</span>
              </button>
              <button className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-xl flex items-center justify-center transition">
                <span>in</span>
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Animaux
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Fournitures
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Centre d'aide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Livraison
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Retours
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">Recevez nos offres exclusives</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 bg-gray-800 rounded-l-xl text-white border border-gray-700 focus:outline-none focus:border-orange-500"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-r-xl font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            © 2025 PawStore. Tous droits réservés. Fait avec ❤️ pour les animaux
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
