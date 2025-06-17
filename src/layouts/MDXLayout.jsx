//layouts/MDXLayout.jsx
import { ScrollRestoration, useLocation } from "react-router";
import { MDXProvider } from "@mdx-js/react";
import { getLatestBlogs } from "../utils/blogs";
import { getLatestReviews } from "../utils/reviews";
import { getLatestLists } from "../utils/lists";
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { formatDate } from "../utils/formatDate";
import Image from "../components/Image";

const MDXLayout = ({ children, data }) => {
  const location = useLocation();
  const isTypeReview = location.pathname.startsWith("/incelemeler");
  const [isLoading, setIsLoading] = useState(true);
  const [sideBarDatas, setSideBarDatas] = useState({
    blogs: [],
    reviews: [],
    lists: [],
  });

  useEffect(() => {
    setIsLoading(true);
    const itemCount = window.innerWidth < 1024 ? 3 : 5;

    const blogData = getLatestBlogs(itemCount);
    const reviewData = getLatestReviews();
    const listData = getLatestLists(itemCount);

    setSideBarDatas({
      blogs: blogData,
      reviews: reviewData,
      lists: listData,
    });
    setIsLoading(false);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Tarih ve Başlık */}
      <div className="w-full lg:w-2/3 prose max-w-none prose-headings:text-2xl sm:prose-headings:text-4xl  text-black mb-6">
        <small className="text-gray-700 lg:text-sm">
          {formatDate(data.date)} • {<span className="font-bold text-darky">{data.type}</span>} • {data.readTime} dk okuma
        </small>
        <h1>{data.title}</h1>
        {!isTypeReview && <Image src={data.cover} alt="" />} {/* Eğer inceleme ise cover'ı mdx içine koy */}
      </div>
      <div>
        <div className="flex flex-col lg:flex-row w-full gap-8">
          <div className="w-full lg:w-2/3 prose lg:prose-lg max-w-none text-black">
            <MDXProvider>{children}</MDXProvider>
          </div>
          {!isLoading && (
            <Sidebar
              isTypeReview={isTypeReview ? data.polaroid : ""}  /* polaroid yalnızca incelemelerde var. */
              sideBarDatas={sideBarDatas}
            />
          )}
        </div>
        <ScrollRestoration />
      </div>
    </div>
  );
};

export default MDXLayout;
