//src/pages/ContentPage.jsx

import { useParams, Navigate } from "react-router";
import MDXLayout from "../layouts/MDXLayout";
import { getListBySlug } from "../utils/lists";
import { getReviewBySlug } from "../utils/reviews";
import { getBlogBySlug } from "../utils/blogs";
import { useMemo } from "react";
import CommentForm from "../components/comment/CommentForm";
import CommentsSection from "../components/comment/CommentsSection";

const getPageContentBySlug = (page, slug) => {
  const fetchers = {
    blog: getBlogBySlug,
    review: getReviewBySlug,
    list: getListBySlug,
  };

  const fetch = fetchers[page];
  return fetch ? fetch(slug) : null;
};

const ContentPage = ({ page }) => {
  const { slug } = useParams();
  const pageContent = useMemo(
    () => getPageContentBySlug(page, slug),
    [page, slug]
  );

  if (!pageContent) {
    return <Navigate to={`/${page}`} replace />;
  }

  const { Content, data } = pageContent;

  return (
    <>
      <title>{`${data.title} - kdramalarım`}</title>
      <meta name="description" content={data.description} />
      <MDXLayout data={data}>
        <Content />
      </MDXLayout>
      {/* yorumlar kısmı gelecek */}
      <CommentsSection />
    </>
  );
};

export default ContentPage;
