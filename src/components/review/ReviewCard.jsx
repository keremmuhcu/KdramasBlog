import { Link } from "react-router"; // Kullandığınız router'a göre Link'i import edin
import ReviewGrid from "./ReviewGrid";

const ReviewCard = ({ review, index }) => {
  // index prop'u lazy loading için eklenebilir
  return (
    <Link
      key={review.slug}
      to={`/review/${review.slug}`}
      className="group rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      {review.data.polaroid && (
        <img
          src={review.data.polaroid}
          alt={`${review.data.title} Polaroid`}
          className="w-full object-cover transform group-hover:scale-110 transition-all duration-300"
        />
      )}
    </Link>
  );
};

export default ReviewCard;
