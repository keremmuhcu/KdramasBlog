import { useState, useEffect } from 'react';
import { CATEGORIES_CONFIG } from '../constants/homeConstants';

// Bu hook, ana sayfa için öne çıkan içerikleri çekme ve işleme mantığını yönetir.
const useFeaturedContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [allFeaturedItems, setAllFeaturedItems] = useState([]);

  // Ekran boyutuna göre limitleri belirle
  // Bu değerler hook içinde tanımlanabilir veya parametre olarak alınabilir.
  const MAX_FEATURED_PER_CATEGORY = window.innerWidth < 640 ? 1 : 2;
  const TOTAL_MAX_FEATURED_ITEMS = window.innerWidth < 640 ? 3 : 6;

  useEffect(() => {
    const fetchAll = async () => {
      setIsLoading(true);
      let collectedItems = [];

      for (const category of CATEGORIES_CONFIG) {
        try {
          const items = category.fetchFunction(MAX_FEATURED_PER_CATEGORY);
          if (items && items.length > 0) {
            const itemsWithPrefix = items.map((item) => ({
              ...item,
              pathPrefix: category.pathPrefix,
            }));
            collectedItems = [...collectedItems, ...itemsWithPrefix];
          }
        } catch (error) {
          console.error(`Error fetching content for category ${category.key}:`, error);
          // Hata durumunda bu kategoriyi atlayabilir veya kullanıcıya bilgi verebilirsiniz.
        }
      }

      collectedItems.sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
      const finalFeaturedItems = collectedItems.slice(0, TOTAL_MAX_FEATURED_ITEMS);

      setAllFeaturedItems(finalFeaturedItems);
      setIsLoading(false);
    };

    fetchAll();
    // MAX_FEATURED_PER_CATEGORY ve TOTAL_MAX_FEATURED_ITEMS,
    // useEffect'in bağımlılık dizisine eklenebilir eğer pencere boyutu
    // değişimlerinde yeniden veri çekilmesi isteniyorsa.
    // Ancak şu anki mantıkla sadece ilk yüklemede çalışıyorlar.
  }, []); // Bağımlılık dizisi boş, sadece mount'ta çalışır.

  return { isLoading, allFeaturedItems };
};

export default useFeaturedContent;