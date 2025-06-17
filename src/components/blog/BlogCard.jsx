import { Link } from "react-router"; // react-router-dom kullandığınızı varsayıyorum
import { formatDate } from "../../utils/formatDate";
("../../utils/formatDate");
import { ChevronRight } from "lucide-react";
import Image from "../Image";

const BlogCard = ({ blog, index }) => {
  return (
    <Link to={`/blog/${blog.slug}`} className="group">
      <article className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 flex flex-col h-full">
        {blog.data.cover && (
          <div className="relative overflow-hidden bg-gray-100">
            <div className="aspect-[16/10] relative">
              <Image
                src={blog.data.cover}
                alt={`${blog.data.title} kapak görseli`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading={index < 4 ? "eager" : "lazy"} // İlk 4 kart için eager loading
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            {blog.data.readTime && (
              <div className="absolute top-3 right-3">
                <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
                  {blog.data.readTime} dk okuma
                </span>
              </div>
            )}
          </div>
        )}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex-1 space-y-3">
            <h2 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-darky transition-colors duration-200">
              {blog.data.title}
            </h2>
            {blog.data.description && (
              <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                {blog.data.description}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
            <time className="hidden md:block text-xs text-gray-500 font-medium">
              {formatDate(blog.data.date, false)}
            </time>

            <time className="md:hidden text-xs text-gray-500 font-medium">
              {formatDate(blog.data.date)}
            </time>
            <div className="flex items-center text-darky text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <span>Devamını oku</span>
              <ChevronRight className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
