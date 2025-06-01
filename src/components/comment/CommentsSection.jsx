// components/CommentsSection.jsx
import CommentForm from "./CommentForm";
import CommentsList from "./CommentsList";

const CommentsSection = () => {
  return (
    <div className="px-4 w-full lg:w-2/3 mt-10 pb-5 space-y-10 bg-secondary/20">
      <hr />
      <CommentForm />
      <hr />
      <CommentsList />
    </div>
  );
};

export default CommentsSection;