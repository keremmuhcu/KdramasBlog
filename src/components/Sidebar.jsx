import { Link } from "react-router";
import {
  Calendar,
  Clock,
  ArrowRight,
  Star,
  Newspaper,
  Film,
  ListOrdered,
} from "lucide-react";
import Image from "./Image";

const Sidebar = ({ isTypeReview, sideBarDatas }) => {
  return (
    <div className="w-full lg:w-1/3 flex flex-col gap-8 border-t lg:border-t-0 lg:border-l border-secondary pt-8 lg:pt-0 lg:pl-8">
      {/* Polaroid Image Section */}
      {isTypeReview && (
        <div className="relative group">
          <div className="bg-white p-4 rounded-xl shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-300">
            <Image
              src={isTypeReview}
              alt="polaroid-image"
              className="w-full rounded-lg"
            />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-200"></div>
          </div>
        </div>
      )}

      {/* Son Bloglar */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 mb-6">
          {/* <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div> */}
          <Newspaper />
          <h2 className="text-xl lg:text-2xl font-semibold text-gray-900">
            Son Bloglar
          </h2>
        </div>

        <div className="space-y-3">
          {sideBarDatas.blogs.map((blog, index) => (
            <Link
              to={`/blog/${blog.data.slug}`}
              key={index}
              className="group block p-4 bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-100  hover:shadow-lg hover:border-darky transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm sm:text-base font-medium text-gray-800 group-hover:text-darky transition-colors duration-200 line-clamp-2">
                    {blog.data.title}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>
                        {new Date(blog.data.date).toLocaleDateString("tr-TR")}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{blog.data.readTime} dk</span>
                    </div>
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className="text-gray-400 group-hover:text-darky group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 ml-2"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Son İncelemeler */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 mb-6">
          {/* <div className="w-1 h-6 bg-gradient-to-b from-pink-500 to-rose-600 rounded-full"></div> */}
          <Film />
          <h2 className="text-xl lg:text-2xl font-semibold text-gray-900">
            Son İncelemeler
          </h2>
        </div>

        <div className="grid gap-4 grid-flow-col auto-cols-[minmax(120px,1fr)] lg:grid-flow-row lg:auto-cols-auto overflow-x-auto">
          {sideBarDatas.reviews.map((review, index) => (
            <Link
              to={`/incelemeler/${review.data.slug}`}
              key={index}
              className="group flex flex-col lg:flex-row gap-3 items-center bg-gradient-to-br from-white to-gray-50 rounded-xl border hover:border-darky border-gray-100  hover:shadow-xl transition-all duration-300 p-3 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden rounded-lg lg:w-20 lg:h-20 w-full h-24 flex-shrink-0">
                <Image
                  src={review.data.cover}
                  alt={`kapak görseli : ${review.data.dramaTitle}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* <div className="absolute top-1 right-1">
                  <Star size={12} className="text-yellow-400 fill-current" />
                </div> */}
              </div>

              <div className="flex-1 text-center lg:text-left">
                <p className="text-sm font-medium text-gray-800 group-hover:text-darky transition-colors duration-200 line-clamp-2">
                  {review.data.title}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                  <Calendar size={12} />
                  <span>
                    {new Date(review.data.date).toLocaleDateString("tr-TR")}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Son Listeler */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 mb-6">
          {/* <div className="w-1 h-6 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full"></div> */}
          <ListOrdered />
          <h2 className="text-xl lg:text-2xl font-semibold text-gray-900">
            Son Listeler
          </h2>
        </div>

        <div className="space-y-3">
          {sideBarDatas.lists.map((list, index) => (
            <Link
              to={`/listeler/${list.data.slug}`}
              key={index}
              className="group block relative p-4 bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-100  hover:shadow-lg hover:border-darky transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Decorative number */}
              {/* <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold opacity-20 group-hover:opacity-100 transition-opacity duration-300">
                {index + 1}
              </div> */}

              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm sm:text-base font-medium text-gray-800 group-hover:text-darky transition-colors duration-200 line-clamp-2">
                    {list.data.title}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>
                        {new Date(list.data.date).toLocaleDateString("tr-TR")}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{list.data.readTime} dk</span>
                    </div>
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className="text-gray-400 group-hover:text-darky group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 ml-2"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Sidebar;
