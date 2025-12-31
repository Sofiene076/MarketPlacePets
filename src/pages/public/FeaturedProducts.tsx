import { ShoppingCart, Heart, Star, ArrowRight } from "lucide-react";
function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Golden Retriever",
      price: "1200",
      image: "🐕",
      category: "Chiens",
      badge: "Populaire",
      badgeColor: "bg-orange-500",
      rating: 4.9,
    },
    {
      id: 2,
      name: "Chaton Persan",
      price: "800",
      image: "🐱",
      category: "Chats",
      badge: "Nouveau",
      badgeColor: "bg-blue-500",
      rating: 4.8,
    },
    {
      id: 3,
      name: "Croquettes Premium",
      price: "45",
      image: "🍖",
      category: "Alimentation",
      badge: "-20%",
      badgeColor: "bg-green-500",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Aquarium Deluxe",
      price: "150",
      image: "🐠",
      category: "Accessoires",
      badge: "Top vente",
      badgeColor: "bg-purple-500",
      rating: 4.9,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
              Produits Vedettes
            </h2>
            <p className="text-xl text-gray-600">
              Nos meilleures ventes du moment
            </p>
          </div>
          <button className="hidden md:flex items-center space-x-2 px-6 py-3 text-orange-500 font-semibold hover:bg-orange-50 rounded-xl transition">
            <span>Voir tout</span>
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative bg-gradient-to-br from-orange-50 to-blue-50 h-56 flex items-center justify-center overflow-hidden">
                <div className="text-8xl group-hover:scale-110 transition-transform duration-500">
                  {product.image}
                </div>

                <div
                  className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg`}
                >
                  {product.badge}
                </div>

                <button title="btn1" className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-white">
                  <Heart size={18} className="text-gray-700" />
                </button>

                <button title="btn2" className="absolute bottom-4 right-4 bg-white rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:shadow-xl">
                  <ShoppingCart size={18} className="text-orange-500" />
                </button>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-orange-500 bg-orange-50 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      {product.rating}
                    </span>
                  </div>
                </div>

                <h3 className="font-bold text-lg text-gray-900">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">
                      {product.price}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">DT</span>
                  </div>
                  <button className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition">
                    Acheter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
