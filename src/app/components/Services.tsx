import { Link } from "react-router";
import { 
  Code2, 
  ShoppingCart, 
  Layers, 
  Palette, 
  Smartphone, 
  Search,
  Lock,
  Zap,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Services() {
  const mainServices = [
    {
      icon: Code2,
      title: "WordPress Development",
      description: "Custom WordPress websites tailored to your business needs. From blogs to complex corporate sites, we build scalable and maintainable solutions.",
      image: "https://images.unsplash.com/photo-1616469832301-ffaeadc68cf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JkcHJlc3MlMjBibG9nJTIwd2Vic2l0ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NzIwMDI0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Custom theme development",
        "Plugin development & integration",
        "E-commerce with WooCommerce",
        "Performance optimization",
        "SEO-friendly architecture",
      ],
    },
    {
      icon: ShoppingCart,
      title: "Shopify E-commerce",
      description: "Launch your online store with Shopify. We create stunning, conversion-optimized e-commerce experiences that drive sales and customer loyalty.",
      image: "https://images.unsplash.com/photo-1674027392842-29f8354e236c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlY29tbWVyY2UlMjBzaG9waWZ5JTIwc3RvcmV8ZW58MXx8fHwxNzcyMDAyNDMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Custom Shopify theme design",
        "Store setup & configuration",
        "Payment gateway integration",
        "Inventory management",
        "Marketing & analytics setup",
      ],
    },
    {
      icon: Layers,
      title: "React Development",
      description: "Modern, fast, and scalable React applications. We build dynamic web applications that provide exceptional user experiences.",
      image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFjdCUyMGFwcGxpY2F0aW9uJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MjAwMjQzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Single Page Applications (SPA)",
        "Progressive Web Apps (PWA)",
        "API integration",
        "State management",
        "Real-time features",
      ],
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful, intuitive designs that engage users. Our design team creates visually stunning interfaces that enhance user experience.",
      image: "https://images.unsplash.com/photo-1742678531208-7513a486fe9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbmVyJTIwd29ya3NwYWNlJTIwbGFwdG9wfGVufDF8fHx8MTc3MTkyMDYxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "User research & personas",
        "Wireframing & prototyping",
        "Visual design",
        "Responsive design",
        "Usability testing",
      ],
    },
  ];

  const additionalServices = [
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Mobile-first designs that work seamlessly across all devices.",
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Improve your visibility with SEO best practices built into every project.",
    },
    {
      icon: Lock,
      title: "Security & Maintenance",
      description: "Keep your site secure and up-to-date with regular maintenance.",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Lightning-fast load times for better user experience and SEO.",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We start by understanding your business, goals, and target audience.",
    },
    {
      step: "02",
      title: "Planning",
      description: "We create a detailed project roadmap and define clear milestones.",
    },
    {
      step: "03",
      title: "Design",
      description: "Our designers create beautiful mockups that align with your brand.",
    },
    {
      step: "04",
      title: "Development",
      description: "Our developers bring the design to life with clean, efficient code.",
    },
    {
      step: "05",
      title: "Testing",
      description: "Rigorous testing ensures everything works perfectly across all devices.",
    },
    {
      step: "06",
      title: "Launch",
      description: "We deploy your project and provide ongoing support and maintenance.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#009FE0] to-[#0088C7] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive web development solutions to help your business thrive in the digital world.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    !isEven ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  <div className={!isEven ? "lg:col-start-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-blue-100 p-4 rounded-lg">
                        <Icon className="w-8 h-8 text-[#009FE0]" />
                      </div>
                      <h2 className="text-3xl lg:text-4xl text-gray-900">{service.title}</h2>
                    </div>
                    <p className="text-lg text-gray-700 mb-6">{service.description}</p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 bg-[#009FE0] text-white px-6 py-3 rounded-lg hover:bg-[#0088C7] transition-colors"
                    >
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                  <div className={!isEven ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="rounded-lg shadow-xl"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">Additional Services</h2>
            <p className="text-lg text-gray-600">Everything you need for a successful online presence</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-[#009FE0]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-700">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">Our Process</h2>
            <p className="text-lg text-gray-600">From concept to launch, we've got you covered</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="text-5xl font-bold text-blue-100 mb-4">{item.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">Flexible Pricing</h2>
            <p className="text-lg text-gray-600">Choose the package that fits your needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
              <p className="text-gray-600 mb-6">Perfect for small businesses</p>
              <div className="text-4xl font-bold text-gray-900 mb-6">
                $2,999<span className="text-lg text-gray-600">/project</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">5-page website</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Responsive design</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Basic SEO</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">30 days support</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block text-center bg-gray-100 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Get Started
              </Link>
            </div>

            <div className="bg-[#009FE0] text-white p-8 rounded-lg shadow-xl transform lg:scale-105">
              <div className="bg-white text-[#009FE0] text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <p className="text-blue-100 mb-6">Most popular choice</p>
              <div className="text-4xl font-bold mb-6">
                $5,999<span className="text-lg text-blue-100">/project</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>15-page website</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>Custom design</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>Advanced SEO</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>E-commerce ready</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span>90 days support</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block text-center bg-white text-[#009FE0] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Get Started
              </Link>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
              <p className="text-gray-600 mb-6">For large-scale projects</p>
              <div className="text-4xl font-bold text-gray-900 mb-6">Custom</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Unlimited pages</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Advanced features</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">API integrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Dedicated support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">1 year support</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block text-center bg-gray-100 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#009FE0] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss your project and find the perfect solution for your needs.
          </p>
          <Link
            to="/contact"
            className="bg-white text-[#009FE0] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
          >
            Contact Us Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}