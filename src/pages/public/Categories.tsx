import { Dog, Cat, Fish, Bird } from "lucide-react";
function Categories() {
  const categories = [
    {
      name: "Chiens",
      icon: Dog,
      color: "from-orange-400 to-orange-600",
      count: "120+",
    },
    {
      name: "Chats",
      icon: Cat,
      color: "from-blue-400 to-blue-600",
      count: "95+",
    },
    {
      name: "Poissons",
      icon: Fish,
      color: "from-cyan-400 to-cyan-600",
      count: "200+",
    },
    {
      name: "Oiseaux",
      icon: Bird,
      color: "from-yellow-400 to-yellow-600",
      count: "75+",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explorez Nos Catégories
          </h2>
          <p className="text-xl text-gray-600">
            Trouvez votre compagnon parfait
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                ></div>

                <div className="relative z-10 text-center space-y-4">
                  <div
                    className={`w-20 h-20 mx-auto bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform`}
                  >
                    <Icon size={36} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {category.count} disponibles
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;
