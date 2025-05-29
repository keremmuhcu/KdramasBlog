import CategoryCard from "./CategoryCard";
import { CATEGORIES_CONFIG } from "../../constants/homeConstants"; // Sabitleri import et

// HomeCategoriesSection, tüm kategori kartlarını içeren bölümü render eder.
const HomeCategoriesSection = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        İçerik Kategorileri
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {CATEGORIES_CONFIG.map((category) => (
          <CategoryCard key={category.key} category={category} />
        ))}
      </div>
    </section>
  );
};

export default HomeCategoriesSection;