import { ListOrdered } from "lucide-react";
import BlogOrListFilters from "../components/common/BlogOrListFilters";
import LoadingSpinner from "../components/common/LoadingSpinner";
import NoDatasPlaceholder from "../components/common/NoDatasPlaceholder";
import NoSearchResults from "../components/common/NoSearchResults";
import Pagination from "../components/common/Pagination";
import ListGrid from "../components/list/ListGrid";
import { useListData } from "../hooks/useListData";

const ListPage = () => {
  const {
    listData,
    isLoading,
    searchTerm,
    sortBy,
    handleSearchChange,
    handleSortChange,
    handlePageChange,
    clearFilters,
  } = useListData();

  if (isLoading && listData.lists.length === 0 && !searchTerm) {
    return <LoadingSpinner fullPage message="Listeler yükleniyor..." />;
  }

  // Liste yok (filtresiz durumda)
  if (!isLoading && listData.totalLists === 0 && !searchTerm) {
    return (
      <NoDatasPlaceholder
        title="Henüz liste yazısı yok"
        message="Yakında yeni içeriklerle burada olacağım!"
        Icon={ListOrdered}
      />
    );
  }

  return (
    <>
      <title>Listeler - kdramalarım</title>
      <meta
        name="description"
        content="En iyi Kore dizileri, romantik yapımlar, gençlik temalı seriler ve daha fazlası bu listelerde! Dizi seçmek artık bu tavsiyelerle çok kolay."
      />
      <div className="space-y-8">
        <BlogOrListFilters
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          totalResults={listData.totalLists}
          onClearFilters={clearFilters}
          placeholder="Liste ara"
          notFoundMessage="Hiç liste bulunamadı"
        />

        {isLoading && <LoadingSpinner />}

        {!isLoading && listData.lists.length > 0 && (
          <ListGrid lists={listData.lists} />
        )}

        {!isLoading && listData.lists.length === 0 && searchTerm && (
          <NoSearchResults
            onClearSearch={clearFilters}
            searchTerm={searchTerm}
            buttonText="Tüm Listeleri Göster"
          />
        )}

        {!isLoading && listData.totalPages > 1 && (
          <Pagination
            currentPage={listData.currentPage} // Veya direkt listData'dan gelen currentPage
            totalPages={listData.totalPages}
            totalBlogs={listData.totalLists}
            onPageChange={handlePageChange}
            hasPrevPage={listData.hasPrevPage}
            hasNextPage={listData.hasNextPage}
          />
        )}
      </div>
    </>
  );
};

export default ListPage;
