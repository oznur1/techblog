import React from "react";
import { Link } from "react-router-dom";
import type { Article } from "../../utils/index";

type Props = { article: Article };

const BlogCard: React.FC<Props> = ({ article }) => {
  return (
    <article className="border border-gray-200 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition">
      <div className="aspect-[16/9] bg-gray-100">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6">
        <span className="inline-block mb-3 text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full">
          {article.category}
        </span>

        <h3 className="text-xl font-semibold text-gray-900">{article.title}</h3>

        <p className="text-gray-600 text-sm mt-3 line-clamp-3">
          {article.content}
        </p>

        <div className="flex items-center justify-between mt-5 text-xs text-gray-500">
          <span>{article.published_date}</span>
          <span>{article.reading_time}</span>
        </div>

        <Link
          to={`/blogs/${article.id}`}
          className="inline-flex items-center gap-2 mt-5 text-indigo-600 font-medium hover:text-indigo-700"
        >
          Read more <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
