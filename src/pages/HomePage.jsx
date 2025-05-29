import { Link } from "react-router"; // Bu import istendiği gibi bırakıldı.
// import { TrendingUp } from "lucide-react"; // Artık HomeFeaturedSection içinde değil, gerekirse burada kalabilir
import Hero from "../components/Hero";
import LoadingSpinner from "../components/common/LoadingSpinner";
import HomeCategoriesSection from "../components/home/HomeCategoriesSection";
import HomeFeaturedSection from "../components/home/HomeFeaturedSection";
import useFeaturedContent from "../hooks/useFeaturedContent"; // Yeni hook'u import et

const HomePage = () => {
  const { isLoading, allFeaturedItems } = useFeaturedContent(); // Hook'u kullan

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <Link to="/blog/kdramalar-nedir-turleri-kliseleri-ve-daha-fazlasi">
        <Hero />
      </Link>

      {/* Main Categories Section */}
      <HomeCategoriesSection />

      {/* Featured Posts Section */}
      <HomeFeaturedSection items={allFeaturedItems} />
    </div>
  );
};

export default HomePage;
