import ReviewCard from './ReviewCard';

const ReviewGrid = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return null; // Bu durum NoReviewResults veya NoReviewsPlaceholder ile yönetilecek
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8">
      {reviews.map((review, index) => (
        <ReviewCard key={review.slug} review={review} index={index} />
      ))}
    </div>
  );
};

export default ReviewGrid;