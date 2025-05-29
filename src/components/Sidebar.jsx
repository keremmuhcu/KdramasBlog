import { Link } from "react-router";

const Sidebar = ({isTypeReview , sideBarDatas}) => {
  return (
    <div className="w-full lg:w-1/3 flex flex-col gap-12 border-t lg:border-t-0 lg:border-l border-secondary pt-8 lg:pt-0 lg:pl-8">
      {isTypeReview && (
        <div>
          <img src={isTypeReview} alt="polaroid-image" />
        </div>
      )}

      {/* Bloglar */}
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

      {/* İncelemeler */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl lg:text-2xl font-medium">Son İncelemeler</h2>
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
              <p className="text-sm text-center lg:text-left lg:text-base pb-2">
                {review.data.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Listeler */}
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
  );
};

export default Sidebar;
