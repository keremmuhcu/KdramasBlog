import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router";

const fetchComments = async (contentID) => {
  const { data } = await axios.get(
    `http://localhost/projects/comments-api/api/get_comments.php?contentID=${contentID}`
  );
  return data;
};

const CommentsList = () => {
  const { slug } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["comments", slug],
    queryFn: () => fetchComments(slug),
  });

  if (isLoading) return <p>Yorumlar yükleniyor...</p>;
  if (error) return <p>Yorumlar yüklenirken bir hata oluştu.</p>;
  if (!data || data.length === 0) return <p>Henüz yorum yapılmamış.</p>;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Yorumlar</h2>
      {data.map((comment, idx) => (
        <div key={idx} className="bg-white p-4 rounded shadow">
          <div className="flex justify-between items-center">
            <span className="font-semibold">{comment.name}</span>
            <span className="text-sm text-gray-500">
              {new Date(comment.date).toLocaleString("tr-TR")}
            </span>
          </div>
          <p className="mt-2">{comment.comment}</p>
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4 pl-4 border-l-2 border-gray-300 space-y-2">
              {comment.replies.map((reply, rIdx) => (
                <div key={rIdx} className="text-sm bg-gray-50 p-2 rounded">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">
                      {reply.name}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(reply.date).toLocaleString("tr-TR")}
                    </span>
                  </div>
                  <p className="mt-1">{reply.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CommentsList;
