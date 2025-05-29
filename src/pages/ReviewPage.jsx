import { useReviewData } from "../hooks/useReviewData";
import ReviewFilters from "../components/review/ReviewFilters";
import ReviewGrid from "../components/review/ReviewGrid";
import Pagination from "../components/common/Pagination"; // Ortak Pagination bileşeni
import LoadingSpinner from "../components/common/LoadingSpinner"; // Ortak LoadingSpinner bileşeni
import NoDatasPlaceholder from "../components/common/NoDatasPlaceholder";
import NoSearchResults from "../components/common/NoSearchResults";
import { Film } from "lucide-react";
// import { formatDate } from "../../utils/formatDate"; "../utils/formatDate";

const ReviewPage = () => {
  const {
    reviewData,
    isLoading,
    searchTerm,
    sortBy,
    // currentPage, // Artık reviewData.currentPage'den alınıyor
    handleSearchChange,
    handleSortChange,
    handlePageChange,
    clearFilters,
  } = useReviewData();

  // İlk yükleme (veya filtreler değiştiğinde) ve henüz veri yoksa
  if (isLoading && reviewData.reviews.length === 0) {
    return <LoadingSpinner fullPage message="İncelemeler yükleniyor..." />;
  }

  // Hiç inceleme yoksa (filtresiz durumda)
  if (!isLoading && reviewData.totalReviews === 0 && !searchTerm) {
    return (
      <NoDatasPlaceholder
        title="Henüz Hiç İnceleme Yok"
        message="Yakında yeni incelemelerle burada olacağım!"
        Icon={Film}
      />
    );
  }

  return (
    <>
      <title>İncelemeler - kdramalarım</title>
      <meta
        name="description"
        content="İzlediğim Kore dizilerine dair detaylı incelemeler, karakter analizleri ve kişisel yorumlar. İzlediğin diziye farklı bir gözden bak!"
      />
      <div className="space-y-8">
        <ReviewFilters
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          totalResults={reviewData.totalReviews}
          onClearFilters={clearFilters}
        />

        {/* Filtreleme sırasında ara yükleme göstergesi */}
        {isLoading && reviewData.reviews.length > 0 && (
          <LoadingSpinner message="İncelemeler güncelleniyor..." />
        )}

        {!isLoading && reviewData.reviews.length > 0 && (
          <ReviewGrid reviews={reviewData.reviews} />
        )}

        {!isLoading && reviewData.reviews.length === 0 && searchTerm && (
          <NoSearchResults
            onClearSearch={clearFilters}
            searchTerm={searchTerm}
            buttonText="Tüm İncelemeleri Göster"
          />
        )}

        {!isLoading && reviewData.totalPages > 1 && (
          <Pagination
            currentPage={reviewData.currentPage}
            totalPages={reviewData.totalPages}
            totalBlogs={reviewData.totalReviews} // Prop adını totalItems olarak değiştirmek daha iyi olabilir
            onPageChange={handlePageChange}
            hasPrevPage={reviewData.hasPrevPage}
            hasNextPage={reviewData.hasNextPage}
          />
        )}
      </div>
    </>
  );
};

export default ReviewPage;
