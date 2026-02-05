import React from "react";
import { Link, useParams } from "react-router-dom";
import { articles } from "../../utils/index";

const BlogDetailPage: React.FC = () => {
  const { id } = useParams();
  const article = articles.find((a) => String(a.id) === String(id));

  if (!article) {
    return (
      <div className="p-10">
        <p className="text-red-500">Blog not found.</p>
        <Link className="text-indigo-600" to="/blogs">
          ← Back to blogs
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/blogs" className="text-indigo-600 hover:text-indigo-700 font-medium">
          ← Back to blogs
        </Link>

        <div className="mt-6 rounded-2xl overflow-hidden bg-gray-100">
          <img src={article.image} alt={article.title} className="w-full h-[360px] object-cover" />
        </div>

        <div className="mt-8">
          <span className="inline-block mb-4 text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full">
            {article.category}
          </span>

          <h1 className="text-4xl font-bold text-gray-900">{article.title}</h1>

          <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
            <span>By {article.author}</span>
            <span>{article.published_date}</span>
            <span>{article.reading_time}</span>
          </div>

          <p className="text-gray-700 leading-relaxed mt-8">{article.content}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {article.tags.map((t) => (
              <span key={t} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailPage;
