import { blogs } from './blogs';
import { reviews } from './reviews';
import { lists } from './lists';

// Normalize fonksiyonu, locale parametresiyle birlikte
const normalizeStringForSearch = (str, locale = 'tr-TR') => {
  if (!str) return "";
  return str
    .toLocaleLowerCase(locale) // Locale'e özgü küçük harfe çevir
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // Aksanları temizle
};

// Arama işlemi: verilen locale'e göre normalize edip arar
const filterItems = (items, normalizedSearchTerm, locale = 'tr-TR') => {
  return items.filter(item => {
    if (!item || !item.data || !item.data.title) {
      return false;
    }

    const normalizedTitle = normalizeStringForSearch(item.data.title, locale);
    return normalizedTitle.includes(normalizedSearchTerm);
  });
};

export const searchAllContent = (searchTerm) => {
  if (!searchTerm || searchTerm.trim() === "") {
    return [];
  }

  const allItems = [...blogs, ...reviews, ...lists];

  let results = allItems.filter(item =>
      item.data.title.toLowerCase().includes(searchTerm.toLowerCase())
      // İsterseniz diğer alanları da ekleyebilirsiniz:
      // || (review.data.type && review.data.type.toLowerCase().includes(searchTerm.toLowerCase()))
    );

  //const normalizedSearchTR = normalizeStringForSearch(searchTerm.trim(), 'tr-TR');
  //let results = filterItems(allItems, normalizedSearchTR, 'tr-TR');

  // Eğer Türkçe aramada sonuç bulunamadıysa, İngilizce dene
  // if (results.length === 0) {
  //   const normalizedSearchEN = normalizeStringForSearch(searchTerm.trim(), 'en-US');
  //   results = filterItems(allItems, normalizedSearchEN, 'en-US');
  // }

  // Sonuçları tarihe göre sırala
  results.sort((a, b) => new Date(b.data.date) - new Date(a.data.date));

  return results;
};
