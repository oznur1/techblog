import React from "react";

/* ---------------- TYPES ---------------- */

type FooterSection = {
  title: string;
  links: string[];
};

/* ---------------- DATA ---------------- */

const footerSections: FooterSection[] = [
  {
    title: "Category",
    links: ["News", "Word", "Games", "References"],
  },
  {
    title: "Apples",
    links: ["Web", "eCommerce", "Business", "Entertainment", "Portfolio"],
  },
  {
    title: "Cherry",
    links: ["Media", "Brochure", "Nonprofit", "Educational", "Projects"],
  },
  {
    title: "Business",
    links: ["Infopreneur", "Personal", "Wiki", "Forum"],
  },
];

/* ---------------- COMPONENT ---------------- */

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-12">
      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* FOOTER LINKS */}
        {footerSections.map((section) => (
          <div key={section.title}>
            <h3 className="text-white font-semibold mb-4">
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li
                  key={link}
                  className="text-sm hover:text-white cursor-pointer transition"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* SUBSCRIBE */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Subscribe for updates
          </h3>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-3"
          >
            <input
              type="email"
              placeholder="Email"
              required
              className="px-4 py-2 rounded bg-gray-800 border border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded text-sm transition"
            >
              Subscribe
            </button>
          </form>

          <p className="text-xs mt-4 text-gray-400 leading-relaxed">
            Bacon ipsum dolor amet short ribs pig sausage prosciutto
            chicken spare ribs salami.
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <hr className="my-10 border-gray-700" />

      {/* BOTTOM */}
      <div className="text-center text-xs text-gray-500">
        © 2020 Oren Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
