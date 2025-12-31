import { Star, Sparkles, ArrowRight } from "lucide-react";
function Hero() {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-blue-50 pt-20 pb-32 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-orange-100">
                <Sparkles size={16} className="text-orange-500" />
                <span className="text-sm font-medium text-gray-700">
                  Nouvelle collection disponible
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Votre Bonheur
                <span className="block bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  À Quatre Pattes
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Découvrez notre sélection premium d'animaux de compagnie et
                d'accessoires de qualité pour le bien-être de vos compagnons.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-semibold hover:shadow-xl hover:shadow-orange-500/30 transition inline-flex items-center space-x-2">
                  <span>Explorer maintenant</span>
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition"
                  />
                </button>
                <button className="px-8 py-4 bg-white text-gray-700 rounded-2xl font-semibold border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition">
                  En savoir plus
                </button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Animaux adoptés</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">1000+</div>
                  <div className="text-sm text-gray-600">
                    Clients satisfaits
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">4.9/5</div>
                  <div className="text-sm text-gray-600">Note moyenne</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-orange-400 to-orange-600 rounded-[3rem] p-8 shadow-2xl shadow-orange-500/30 transform hover:scale-105 transition-transform duration-500">
                <div className="bg-white rounded-[2.5rem] p-8 text-center">
                  <div className="text-9xl mb-4">🐕</div>
                  <div className="space-y-4">
                    <div className="flex justify-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={20}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 font-medium">
                      Animaux certifiés & vaccinés
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div
                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce"
                style={{ animationDuration: "3s" }}
              >
                <div className="text-4xl">🎁</div>
              </div>
              <div
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce"
                style={{ animationDuration: "3s", animationDelay: "1s" }}
              >
                <div className="text-4xl">❤️</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
