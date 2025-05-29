// pages/BlogPage.jsx
import { useBlogData } from "../hooks/useBlogData";
import BlogOrListFilters from "../components/common/BlogOrListFilters";
import BlogGrid from "../components/blog/BlogGrid";
import Pagination from "../components/common/Pagination";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { FileX } from "lucide-react";
import NoSearchResults from "../components/common/NoSearchResults";
import NoDatasPlaceholder from "../components/common/NoDatasPlaceholder";

const BlogPage = () => {
  const {
    blogData,
    isLoading,
    searchTerm,
    sortBy,
    handleSearchChange,
    handleSortChange,
    handlePageChange,
    clearFilters,
  } = useBlogData();

  // İlk yükleme ve hiç blog yoksa durumu
  if (isLoading && blogData.blogs.length === 0 && !searchTerm) {
    return <LoadingSpinner fullPage message="Bloglar yükleniyor..." />;
  }

  // Blog yok (filtresiz durumda)
  if (!isLoading && blogData.totalBlogs === 0 && !searchTerm) {
    return (
      <NoDatasPlaceholder
        title="Henüz blog yazısı yok"
        message="Yakında yeni içeriklerle burada olacağım!"
        Icon={FileX}
      />
    );
  }

  return (
    <>
      <title>Blog - kdramalarım</title>
      <meta
        name="description"
        content="Kore kültürü, dizi dünyası ve izlenimler üzerine yazılar. Kore dizilerine dair samimi ve özgün içerikler, bloglar burada."
      />
      <div className="space-y-8">
        <BlogOrListFilters
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          totalResults={blogData.totalBlogs}
          onClearFilters={clearFilters}
          placeholder="Blog ara"
          notFoundMessage="Hiç blog bulunamadı"
        />

        {isLoading && <LoadingSpinner />}

        {!isLoading && blogData.blogs.length > 0 && (
          <BlogGrid blogs={blogData.blogs} />
        )}

        {!isLoading && blogData.blogs.length === 0 && searchTerm && (
          <NoSearchResults
            onClearSearch={clearFilters}
            searchTerm={searchTerm}
            buttonText="Tüm Blogları Göster"
          />
        )}

        {!isLoading && blogData.totalPages > 1 && (
          <Pagination
            currentPage={blogData.currentPage} // Veya direkt useBlogData'dan gelen currentPage
            totalPages={blogData.totalPages}
            totalBlogs={blogData.totalBlogs}
            onPageChange={handlePageChange}
            hasPrevPage={blogData.hasPrevPage}
            hasNextPage={blogData.hasNextPage}
          />
        )}
      </div>
    </>
  );
};

export default BlogPage;
