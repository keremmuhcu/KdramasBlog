// components/CommentsList.jsx
const CommentsList = () => {
  const comments = [
    {
      name: "Ahmet",
      comment: "Çok faydalı bir yazı olmuş, teşekkürler!",
      date: new Date("2025-03-18T13:38:00"),
      replies: [
        {
          name: "kdramalarım",
          comment: "Güzel yorumunuz için biz teşekkür ederiz!",
          date: new Date("2025-03-18T15:00:00"),
        },
      ],
    },
    {
      name: "Zeynep",
      comment: "Bazı yerleri tam anlayamadım ama güzel.",
      date: new Date("2025-03-17T09:15:00"),
      replies: [],
    },
    {
      name: "Mehmet",
      comment: "Devamını bekliyoruz 👏",
      date: new Date("2025-03-16T21:45:00"),
      replies: [
        {
          name: "kdramalarım",
          comment: "Yeni içerikler yolda, takipte kalın!",
          date: new Date("2025-03-17T10:10:00"),
        }
      ],
    },
  ];

  const formatDate = (date) => {
    return date.toLocaleString("tr-TR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="">
      <h2 className="text-xl font-semibold mb-4">Yorumlar</h2>
      <div className="space-y-6">
        {comments.map((item, index) => (
          <div
            key={index}
            className="bg-secondary/20 p-4 rounded-md border border-darky"
          >
            <p className="font-bold text-darky">{item.name}</p>
            <p className="text-sm text-gray-500 mb-2">{formatDate(item.date)}</p>
            <p className="text-gray-800 mb-4">{item.comment}</p>

            {/* Yanıtlar */}
            {item.replies.length > 0 && (
              <div className="ml-4 mt-2 space-y-3 border-l-2 border-gray-300 pl-4">
                {item.replies.map((reply, i) => (
                  <div key={i} className="bg-white/70 p-3 rounded-md shadow-sm">
                    <p className="font-semibold text-sm text-darky">{reply.name}</p>
                    <p className="text-xs text-gray-500 mb-1">
                      {formatDate(reply.date)}
                    </p>
                    <p className="text-gray-700 text-sm">{reply.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentsList;
