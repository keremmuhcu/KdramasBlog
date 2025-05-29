import { useParams, Navigate } from "react-router";
import { getReviewBySlug } from "../utils/reviews"; // Yardımcı fonksiyonumuzu import ediyoruz
import MDXLayout from "../layouts/MDXLayout";
import { formatDate } from "../utils/formatDate";

const SingleReviewPage = () => {
  const { slug } = useParams(); // URL'den slug parametresini alıyoruz
  const review = getReviewBySlug(slug);

  if (!review) {
    return <Navigate to="/review" replace />; 
  }

  const { Content, data } = review; 

  return (
        <MDXLayout data={data}>
          <Content />
        </MDXLayout>
  );
};

export default SingleReviewPage;
