import React from "react";
import BlogCard from "../../components/blogCard";
import { articles } from "../../utils/index";

const BlogListPage: React.FC = () => {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-sm uppercase tracking-widest text-indigo-600 font-semibold">
            Blog
          </h1>
          <h2 className="text-4xl font-bold text-gray-900 mt-3">Our Blog</h2>
          <p className="text-gray-600 mt-4">Articles with images and details.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <BlogCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogListPage;
