import { Link } from "react-router"; // İstendiği gibi bırakıldı

// CategoryCard, tek bir kategori kartını render eder.
// Stiller doğrudan bu bileşende yer alıyor.
const CategoryCard = ({ category }) => {
  return (
    <Link key={category.key} to={category.link} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
        <div className="relative h-48 overflow-hidden">
          <img
            src={category.image}
            alt={category.title}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
          {/* Renkler doğrudan HomePage'den veya categoriesConfig'den gelebilir */}
          {/* Örnek: <div className={`absolute inset-0 bg-gradient-to-t ${category.gradientColor || 'from-gray-400 to-gray-600'} opacity-30 group-hover:opacity-20 transition-opacity duration-300`}></div> */}
          {/* <div
            className={`absolute inset-0 bg-gradient-to-t ${
              category.key === "blogs"
                ? "from-blue-400 to-blue-600"
                : category.key === "reviews"
                ? "from-green-400 to-green-600"
                : "from-purple-400 to-purple-600" // Default for lists
            } opacity-30 group-hover:opacity-20 transition-opacity duration-300`}
          ></div> */}
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-darky transition-colors">
            {category.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
