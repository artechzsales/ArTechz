import { useState } from "react";
import { ExternalLink, Code2, ShoppingCart, Layers } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Portfolio() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "TechStart Blog",
      category: "wordpress",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop",
      description: "A modern blog platform built with WordPress, featuring custom post types and advanced SEO.",
      tech: ["WordPress", "PHP", "Custom Theme"],
      link: "#",
    },
    {
      id: 2,
      title: "FashionHub Store",
      category: "shopify",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
      description: "E-commerce fashion store with custom Shopify theme and seamless checkout experience.",
      tech: ["Shopify", "Liquid", "JavaScript"],
      link: "#",
    },
    {
      id: 3,
      title: "FinanceTracker App",
      category: "react",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      description: "Real-time financial tracking application built with React and modern APIs.",
      tech: ["React", "TypeScript", "Chart.js"],
      link: "#",
    },
    {
      id: 4,
      title: "Restaurant Portal",
      category: "wordpress",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      description: "Restaurant website with online ordering system and reservation management.",
      tech: ["WordPress", "WooCommerce", "Custom Plugin"],
      link: "#",
    },
    {
      id: 5,
      title: "Jewelry Boutique",
      category: "shopify",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop",
      description: "Luxury jewelry e-commerce store with high-end design and product customization.",
      tech: ["Shopify Plus", "Custom Sections", "AR Preview"],
      link: "#",
    },
    {
      id: 6,
      title: "Project Dashboard",
      category: "react",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      description: "Comprehensive project management dashboard with real-time collaboration features.",
      tech: ["React", "Redux", "WebSocket"],
      link: "#",
    },
    {
      id: 7,
      title: "Corporate Website",
      category: "wordpress",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      description: "Professional corporate website with multilingual support and advanced analytics.",
      tech: ["WordPress", "WPML", "Custom Gutenberg Blocks"],
      link: "#",
    },
    {
      id: 8,
      title: "Organic Market",
      category: "shopify",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop",
      description: "Organic food marketplace with subscription service and local delivery integration.",
      tech: ["Shopify", "Subscription App", "API Integration"],
      link: "#",
    },
    {
      id: 9,
      title: "Social Analytics",
      category: "react",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
      description: "Social media analytics platform with advanced data visualization.",
      tech: ["React", "D3.js", "REST API"],
      link: "#",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "wordpress", label: "WordPress", icon: Code2 },
    { id: "shopify", label: "Shopify", icon: ShoppingCart },
    { id: "react", label: "React", icon: Layers },
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#009FE0] to-[#0088C7] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl mb-6">Our Portfolio</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Explore our latest projects and see how we've helped businesses succeed online.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#009FE0] mb-2">250+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#009FE0] mb-2">150+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#009FE0] mb-2">20</div>
              <div className="text-gray-600">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#009FE0] mb-2">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Portfolio Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setFilter(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                    filter === category.id
                      ? "bg-[#009FE0] text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                  }`}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#009FE0] bg-opacity-0 group-hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center">
                    <a
                      href={project.link}
                      className="text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-lg font-semibold"
                    >
                      View Project
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-700 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-sm bg-blue-50 text-[#009FE0] px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">Client Success Stories</h2>
            <p className="text-lg text-gray-600">Hear what our clients have to say about their projects</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop"
                  alt="John Smith"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">John Smith</div>
                  <div className="text-sm text-gray-600">CEO, TechStart</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Our WordPress site has transformed how we connect with our audience. The team's expertise is unmatched!"
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop"
                  alt="Lisa Anderson"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">Lisa Anderson</div>
                  <div className="text-sm text-gray-600">Founder, FashionHub</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Our Shopify store exceeded all expectations. Sales increased by 60% in the first quarter!"
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop"
                  alt="Mark Johnson"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">Mark Johnson</div>
                  <div className="text-sm text-gray-600">CTO, FinanceTracker</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The React application they built is fast, scalable, and exactly what we envisioned. Highly recommend!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#009FE0] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">Want to Be Our Next Success Story?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's collaborate to create something amazing for your business.
          </p>
          <a
            href="/contact"
            className="bg-white text-[#009FE0] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  );
}