// hooks/useReviewData.js
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router";
import { getReviewsWithPagination } from "../utils/reviews";

const REVIEWS_PER_PAGE = 8;

export const useReviewData = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // URL'den değerleri her seferinde oku
  const currentPage = parseInt(searchParams.get("page")) || 1;
  const sortBy = searchParams.get("sortBy") || "newest";
  const searchTerm = searchParams.get("searchTerm") || "";

  const [isLoading, setIsLoading] = useState(true);
  const [reviewData, setReviewData] = useState({
    reviews: [],
    totalReviews: 0,
    totalPages: 0,
    currentPage: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });

  // URL değiştiğinde veriyi yeniden çek
  useEffect(() => {
    setIsLoading(true);
    const data = getReviewsWithPagination(
      currentPage,
      REVIEWS_PER_PAGE,
      searchTerm,
      sortBy
    );
    setReviewData(data);
    setIsLoading(false);
  }, [currentPage, searchTerm, sortBy]);

  // URL'yi güncelleyen yardımcı fonksiyon
  const updateURL = (newPage, newSortBy, newSearchTerm, shouldAddToHistory = false) => {
    const params = new URLSearchParams();
    if (newPage > 1) params.set("page", newPage.toString());
    if (newSortBy !== "newest") params.set("sortBy", newSortBy);
    if (newSearchTerm) params.set("searchTerm", newSearchTerm);
    
    const navigateOptions = shouldAddToHistory ? {} : { replace: true };
    navigate(`?${params.toString()}`, navigateOptions);

    // Sayfa değiştiğinde en üste scroll
    if (shouldAddToHistory) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handler'lar
  const handleSearchChange = (newSearchTerm) => {
    // Arama değişikliği - history'ye ekleme, mevcut kaydı değiştir
    updateURL(1, sortBy, newSearchTerm, false);
  };

  const handleSortChange = (newSortBy) => {
    // Sıralama değişikliği - history'ye ekleme, mevcut kaydı değiştir
    updateURL(1, newSortBy, searchTerm, false);
  };

  const handlePageChange = (newPage) => {
    // Sayfa değişikliği - history'ye ekle ve scroll yap
    updateURL(newPage, sortBy, searchTerm, true);
  };

  const clearFilters = () => {
    // Filtre temizleme - history'ye ekleme, mevcut kaydı değiştir
    updateURL(1, "newest", "", false);
  };

  return {
    reviewData,
    isLoading,
    searchTerm,
    sortBy,
    currentPage,
    reviewsPerPage: REVIEWS_PER_PAGE,
    handleSearchChange,
    handleSortChange,
    handlePageChange,
    clearFilters,
  };
};