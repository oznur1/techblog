import React from "react";

/* ---------------- TYPES ---------------- */

type Service = {
  title: string;
  description: string;
};

/* ---------------- DATA ---------------- */

const services: Service[] = [
  {
    title: "Refreshing Design",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis unde, aliquid autem ratione doloribus, iste cumque dicta recusandae voluptates quas.",
  },
  {
    title: "Modern Development",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis unde, aliquid autem ratione doloribus, iste cumque dicta recusandae voluptates quas.",
  },
  {
    title: "Clean Code",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis unde, aliquid autem ratione doloribus, iste cumque dicta recusandae voluptates quas.",
  },
  {
    title: "High Performance",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis unde, aliquid autem ratione doloribus, iste cumque dicta recusandae voluptates quas.",
  },
  {
    title: "Scalable Systems",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis unde, aliquid autem ratione doloribus, iste cumque dicta recusandae voluptates quas.",
  },
  {
    title: "User Experience",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis unde, aliquid autem ratione doloribus, iste cumque dicta recusandae voluptates quas.",
  },
];

/* ---------------- COMPONENT ---------------- */

const Services: React.FC = () => {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
       <div className="bg-gradient-to-r from-indigo-50 to-purple-50 py-20 mb-14">
  <div className="text-center max-w-2xl mx-auto px-6">
    <h1 className="text-sm uppercase tracking-widest text-indigo-600 font-semibold">
      Services Page
    </h1>

    <h2 className="text-4xl font-bold text-gray-900 mt-3">
      Our Services
    </h2>

    <p className="text-gray-500 mt-4">
      What We Offer
    </p>

    <p className="text-gray-600 mt-4 leading-relaxed">
      There are many variations of passages of Lorem Ipsum available,
      but the majority have suffered alteration in some form.
    </p>
  </div>
</div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
