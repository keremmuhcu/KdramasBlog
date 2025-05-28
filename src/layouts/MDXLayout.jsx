//layouts/MDXLayout.jsx
import { Link, ScrollRestoration, useLocation } from "react-router";
import { MDXProvider } from "@mdx-js/react"; // MDX içeriğini sarmalamak için
import { getLatestBlogs } from "../utils/blogs";
import { getLatestReviews } from "../utils/reviews";
import { getLatestLists } from "../utils/lists";
import { useEffect, useState } from "react";

const MDXLayout = ({ children, data }) => {
  const location = useLocation();
  const showTopImage = location.pathname.startsWith("/review");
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
    <div>
      <div className="flex flex-col lg:flex-row w-full max-w-7xl mx-auto gap-8">
        {/* Ana içerik alanı - Desktop: 2/3, Mobile: tam genişlik */}
        <div className="w-full lg:w-2/3 prose lg:prose-lg max-w-none text-black">
          <MDXProvider>{children}</MDXProvider>
        </div>

        {/* Yan panel - Desktop: 1/3, Mobile: tam genişlik */}
        {!isLoading && (
          <div className="lg:mt-30 flex flex-col gap-12 w-full lg:w-1/3 lg:border-l border-t lg:border-t-0 border-secondary pt-8 lg:pt-0 lg:pl-8">
            {showTopImage && (
              <div>
                <img src={data.polaroid} alt="polaroid-image" />
              </div>
            )}
            <section className="flex flex-col gap-4">
              <h2 className="text-xl lg:text-2xl font-medium">Son Bloglar</h2>
              {sideBarDatas.blogs.map((blog, index) => (
                <Link
                  to={`/blog/${blog.data.slug}`}
                  key={index}
                  className="p-3 sm:p-4 bg-secondary/70 rounded-lg shadow-md cursor-pointer hover:underline hover:bg-secondary"
                >
                  <p className="text-sm sm:text-base">{blog.data.title}</p>
                </Link>
              ))}
            </section>
            {/* SON INCELEMELER SECTION */}
            <section className="flex flex-col gap-4">
              <h2 className="text-xl lg:text-2xl font-medium">
                Son incelemeler
              </h2>
              <div className="grid gap-4 grid-flow-col auto-cols-[minmax(105px,1fr)] lg:grid-flow-row lg:auto-cols-auto overflow-x-auto">
                {sideBarDatas.reviews.map((review, index) => (
                  <Link
                    to={`/review/${review.data.slug}`}
                    key={index}
                    className="flex flex-col w-full lg:flex-row gap-3 md:gap-2 items-center bg-secondary/70 rounded-md hover:bg-secondary hover:underline shadow-md p-1"
                  >
                    <img
                      src={review.data.cover}
                      alt={`kapak görseli : ${review.data.title}`}
                      className="w-full lg:w-1/3 h-[75px] rounded-md"
                    />
                    <p className="text-sm text-center lg:text-left lg:text-base  pb-2">
                      {review.data.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
            {/* <section className="flex flex-col gap-4">
              <h2 className="text-xl lg:text-2xl font-medium">
                Son incelemeler
              </h2>
              <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-4">
                {sideBarDatas.reviews.map((review, index) => (
                  <Link
                    to={`/review/${review.data.slug}`}
                    key={index}
                    className="flex-shrink-0 flex flex-col lg:flex-row items-center lg:justify-start lg:gap-2 p-2 bg-secondary/70 rounded-lg cursor-pointer hover:underline w-[100px] lg:w-full"
                  >
                    <img
                      src={review.data.cover}
                      alt={`kapak görseli : ${review.data.title}`}
                      className="w-[75px] h-[75px] rounded-md flex-shrink-0" // flex-shrink-0 eklendi, resmin küçülmemesi için
                    />
                    <p className="text-sm text-center mt-3 lg:mt-0 break-words w-full lg:text-left lg:w-auto lg:flex-1 lg:min-w-0">
                      {review.data.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section> */}

            <section className="flex flex-col gap-4">
              <h2 className="text-xl lg:text-2xl font-medium">Son Listeler</h2>
              {sideBarDatas.lists.map((list, index) => (
                <Link
                  to={`/list/${list.data.slug}`}
                  key={index}
                  className="p-3 sm:p-4 bg-secondary/70 rounded-lg shadow-md cursor-pointer hover:underline hover:bg-secondary"
                >
                  <p className="text-sm sm:text-base">{list.data.title}</p>
                </Link>
              ))}
            </section>
          </div>
        )}
        <ScrollRestoration />
      </div>
    </div>
  );
};

export default MDXLayout;
