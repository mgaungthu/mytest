import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-red-600 cursor-pointer">
            MyBrand
          </div>
          <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <a href="#" className="hover:text-red-600 transition">
              Home
            </a>
            <a href="#" className="hover:text-red-600 transition">
              Trending
            </a>
            <a href="#" className="hover:text-red-600 transition">
              News
            </a>
            <a href="#" className="hover:text-red-600 transition">
              Contact
            </a>
          </nav>
          <div className="md:hidden">
            {/* Mobile menu button */}
            <button
              aria-label="Open menu"
              className="text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="">
        <div className="grid grid-cols-1 lg:grid-cols-12 h-[60vh] md:h-[75vh]">
          
          {/* Left side with background image and overlay */}
          <div
            className="relative lg:col-span-8 overflow-hidden pl-28"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative h-full flex flex-col justify-center px-6 max-w-4xl text-center md:text-left">
              <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
                Discover the Future of Design
              </h1>
              <p className="mt-4 text-red-200 text-lg md:text-xl max-w-lg drop-shadow-md">
                Explore the latest trends, news, and inspiration in the design world.
              </p>
              <button className="mt-8 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded shadow-lg transition">
                Get Started
              </button>
            </div>
          </div>

          {/* Right side white card for More News */}
          <div className="lg:col-span-4 bg-white shadow-lg p-8 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">More News</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="border-b border-gray-200 pb-2">
                <a href="#" className="hover:text-red-600 transition font-medium">
                  Breaking: New Design Trends Emerging
                </a>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <a href="#" className="hover:text-red-600 transition font-medium">
                  Interview with Top Designers 2024
                </a>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <a href="#" className="hover:text-red-600 transition font-medium">
                  How Sustainability Shapes Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition font-medium">
                  Upcoming Design Conferences
                </a>
              </li>
            </ul>
          </div>


        </div>
      </section>

      {/* Trending Section */}
      <section className="container mx-auto px-6 py-12 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Trending Now</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Minimalist Interior Design",
              img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
              desc: "Clean lines and simple shapes for modern living spaces.",
            },
            {
              title: "Bold Typography Trends",
              img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
              desc: "Make a statement with large, eye-catching fonts.",
            },
            {
              title: "Sustainable Materials",
              img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
              desc: "Eco-friendly choices shaping the future of design.",
            },
          ].map(({ title, img, desc }, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={img}
                alt={title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
                <p className="text-gray-600">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Happening Now Section */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Happening Now</h2>
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Large Image */}
            <div className="md:w-2/3 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=900&q=80"
                alt="Happening Now Large"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
              <div className="bg-white p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                  Live Design Conference 2024
                </h3>
                <p className="text-gray-600">
                  Join industry leaders and innovators for a day of inspiring talks and workshops.
                </p>
              </div>
            </div>

            {/* Right Articles */}
            <div className="md:w-1/3 flex flex-col gap-6">
              {[
                {
                  title: "New Color Palettes",
                  img: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=400&q=80",
                  desc: "Discover trending colors for 2024.",
                },
                {
                  title: "UX/UI Best Practices",
                  img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=400&q=80",
                  desc: "Enhance user experience with modern techniques.",
                },
                {
                  title: "3D Design Tools",
                  img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
                  desc: "Explore the latest software for 3D modeling.",
                },
              ].map(({ title, img, desc }, idx) => (
                <article
                  key={idx}
                  className="bg-white rounded-lg shadow-md flex overflow-hidden hover:shadow-lg transition cursor-pointer"
                >
                  <img
                    src={img}
                    alt={title}
                    className="w-24 h-24 object-cover flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="p-4 flex flex-col justify-center">
                    <h4 className="text-lg font-semibold text-gray-800">{title}</h4>
                    <p className="text-gray-600 text-sm">{desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
          <p>© 2024 MyBrand. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-red-600 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-red-600 transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-red-600 transition">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}