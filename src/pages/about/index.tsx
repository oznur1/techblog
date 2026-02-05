import React from "react";

/* ---------------- TYPES ---------------- */

interface AboutAuthor {
  name: string;
  title: string;
  description: string;
  image: string; // ✅ avatar path
}

/* ---------------- DATA ---------------- */

const authors: AboutAuthor[] = [
  {
    name: "Adrio Devid",
    title: "Director of Operation",
    image: "/user-01.png", // ✅ public/user-01.png -> /user-01.png
    description: "12 Articles Published",
  },
  {
    name: "Rayna Mario",
    title: "Content Writer",
    image: "/user-02.png",
    description: "8 Articles Published",
  },
  {
    name: "Devid Tac",
    title: "Head of Marketing",
    image: "/user-03.png",
    description: "5 Articles Published",
  },
  {
    name: "Mark Jacob",
    title: "Head of Marketing",
    image: "/user-01.png",
    description: "6 Articles Published",
  },
];

/* ---------------- COMPONENT ---------------- */

const About: React.FC = () => {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* IMAGE */}
        <div>
          <img
            src="/about (3).png"
            alt="About us"
            className="rounded-2xl w-full object-cover"
          />
        </div>

        {/* TEXT CONTENT */}
        <div>
          <h1 className="text-sm uppercase tracking-widest text-indigo-600 font-semibold">
            Who we are
          </h1>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            We provide high quality Articles & Blogs
          </h2>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
            incidunt impedit quae ducimus sapiente fuga architecto recusandae
            possimus suscipit magni beatae temporibus doloribus sit
            necessitatibus enim odit dignissimos, vel aliquid?
          </p>
        </div>
      </div>

      {/* AUTHORS */}
      <div className="max-w-7xl mx-auto mt-20">
        <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">
          Top Authors
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {authors.map((author) => (
            <div
              key={author.name}
              className="border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition"
            >
              {/* ✅ AVATAR IMAGE */}
              <img
                src={author.image}
                alt={author.name}
                className="w-20 h-20 mx-auto rounded-full object-cover mb-4 ring-2 ring-indigo-100"
              />

              <h4 className="text-lg font-semibold text-gray-900">
                {author.name}
              </h4>

              <p className="text-sm text-gray-500 mt-1">{author.title}</p>

              <p className="text-xs text-gray-400 mt-3">{author.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
