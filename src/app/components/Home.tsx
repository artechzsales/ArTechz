import { useState, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight, CheckCircle, Users, Award, Zap, Sparkles, Code, Palette, TrendingUp, Send, Star, Quote, Rocket, Globe, Shield, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import HCaptcha from "@hcaptcha/react-hcaptcha";

export function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptcha>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!captchaToken) {
      alert("Please complete the captcha");
      return;
    }

    setIsSubmitting(true);

    try {
      // Using Web3Forms API to send emails
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "fffe6d61-9dfd-4388-9d22-2110872b5198", // User needs to get this from web3forms.com
          subject: "New Contact Form Submission from ArTechz Website",
          from_name: formData.name,
          email: formData.email,
          message: `Service Interested: ${formData.service}\n\nContact Information:\nName: ${formData.name}\nEmail: ${formData.email}`,
          to_email: "artechzsales@gmail.com",
          "h-captcha-response": captchaToken,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({ name: "", email: "", service: "" });
          setCaptchaToken(null);
          captchaRef.current?.resetCaptcha();
        }, 5000);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const stats = [
    { icon: Users, value: "150+", label: "Happy Clients" },
    { icon: Award, value: "250+", label: "Projects Completed" },
    { icon: Zap, value: "98%", label: "Client Satisfaction" },
  ];

  const services = [
    {
      icon: Code,
      title: "Custom Development",
      description: "Tailored solutions built with cutting-edge technologies",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Palette,
      title: "Creative Design",
      description: "Beautiful, user-centric interfaces that convert",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: TrendingUp,
      title: "Business Growth",
      description: "Strategic digital solutions that drive results",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  const features = [
    { icon: Rocket, title: "Fast Delivery", description: "Quick turnaround times" },
    { icon: Shield, title: "Secure & Reliable", description: "Top-notch security" },
    { icon: Globe, title: "Global Reach", description: "Serving 20+ countries" },
    { icon: Clock, title: "24/7 Support", description: "Always here to help" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      content: "ArTechz transformed our vision into a stunning WordPress site. Their attention to detail and professionalism is unmatched!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Founder, ShopEase",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      content: "Our Shopify store exceeded all expectations. The team delivered a seamless e-commerce experience that boosted our sales by 40%.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "CTO, InnovateLab",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      content: "The React application they built is fast, scalable, and exactly what we needed. Highly recommend their development expertise!",
      rating: 5,
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Contact Form */}
      <section className="relative bg-gradient-to-br from-[#20004B] via-[#30005B] to-[#009FE0] text-white py-20 lg:py-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#009FE0] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-[#009FE0] rounded-full animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-white rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-purple-400 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-[#009FE0] rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-slide-in-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 animate-fade-in">
                <Sparkles className="w-4 h-4 text-[#009FE0] animate-spin-slow" />
                <span className="text-sm font-semibold">Award-Winning Development Agency</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Crafting
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#009FE0] via-cyan-300 to-[#009FE0] animate-gradient">
                  Digital Excellence
                </span>
              </h1>
              
              <p className="text-xl text-blue-100 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                Transform your vision into powerful digital solutions with our expert team of developers and designers.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center group">
                      <div className="flex items-center justify-center mb-2">
                        <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5 text-[#009FE0]" />
                        </div>
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold group-hover:scale-110 transition-transform">{stat.value}</div>
                      <div className="text-xs lg:text-sm text-blue-200">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <Link
                  to="/portfolio"
                  className="group bg-[#009FE0] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#0088C7] transition-all shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2 hover:gap-3"
                >
                  View Our Work
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20 inline-flex items-center justify-center gap-2"
                >
                  Our Services
                </Link>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="bg-white/10 backdrop-blur-xl p-8 lg:p-10 rounded-3xl border border-white/20 shadow-2xl animate-slide-in-right hover:shadow-[#009FE0]/20 transition-shadow">
              {isSubmitted ? (
                <div className="text-center py-12 animate-scale-in">
                  <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm animate-bounce-in">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                  <p className="text-blue-100">
                    We'll get back to you within 24 hours!
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <h3 className="text-2xl lg:text-3xl font-bold mb-2">Get In Touch</h3>
                    <p className="text-blue-100">Start your project today</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="group">
                      <label htmlFor="hero-name" className="block text-sm font-semibold mb-2 group-focus-within:text-[#009FE0] transition-colors">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="hero-name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent text-white placeholder-blue-200 backdrop-blur-sm transition-all hover:bg-white/15"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="hero-email" className="block text-sm font-semibold mb-2 group-focus-within:text-[#009FE0] transition-colors">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="hero-email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent text-white placeholder-blue-200 backdrop-blur-sm transition-all hover:bg-white/15"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="hero-service" className="block text-sm font-semibold mb-2 group-focus-within:text-[#009FE0] transition-colors">
                        Service Needed *
                      </label>
                      <select
                        id="hero-service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent text-white backdrop-blur-sm transition-all hover:bg-white/15"
                      >
                        <option value="" className="text-gray-900">Select a service</option>
                        <option value="wordpress" className="text-gray-900">WordPress Development</option>
                        <option value="shopify" className="text-gray-900">Shopify E-commerce</option>
                        <option value="react" className="text-gray-900">React Development</option>
                        <option value="design" className="text-gray-900">UI/UX Design</option>
                        <option value="other" className="text-gray-900">Other</option>
                      </select>
                    </div>

                    <div className="flex justify-center">
                      <HCaptcha
                        ref={captchaRef}
                        sitekey="10000000-ffff-ffff-ffff-000000000001" // This is hCaptcha's test key
                        onVerify={(token) => setCaptchaToken(token)}
                        onExpire={() => setCaptchaToken(null)}
                        theme="dark"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting || !captchaToken}
                      className="w-full bg-gradient-to-r from-[#009FE0] to-[#0088C7] text-white px-6 py-4 rounded-lg font-semibold hover:from-[#0088C7] hover:to-[#006FA0] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          Request Consultation
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-blue-200 text-center">
                      🔒 Get a free consultation and project estimate
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-8 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-center gap-3 group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="bg-gradient-to-br from-[#009FE0] to-[#0088C7] p-2 rounded-lg group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{feature.title}</div>
                    <div className="text-xs text-gray-600">{feature.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-[#009FE0] px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">WHAT WE DO</span>
            </div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4 font-bold">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#009FE0] relative overflow-hidden animate-fade-in-up hover:-translate-y-2"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity`}></div>
                  
                  <div className={`bg-gradient-to-br ${service.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-[#009FE0] font-semibold group-hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white text-[#009FE0] px-4 py-2 rounded-full mb-4 shadow-md">
              <Award className="w-4 h-4" />
              <span className="text-sm font-semibold">OUR JOURNEY</span>
            </div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4 font-bold">
              Milestones & Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A timeline of growth, innovation, and success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Sparkles, year: "Year 1", title: "The Beginning", description: "ArTechz was born from a passion for creating exceptional digital experiences. Started with a small team of 3 dedicated developers.", gradient: "from-blue-500 to-cyan-500" },
              { icon: Users, year: "Year 3", title: "Rapid Growth", description: "Expanded to a team of 15+ professionals and completed over 100 projects across multiple industries.", gradient: "from-purple-500 to-pink-500" },
              { icon: Award, year: "Year 6", title: "Recognition", description: "Received multiple industry awards for excellence in web development and client satisfaction.", gradient: "from-orange-500 to-red-500" },
              { icon: TrendingUp, year: "Present", title: "Global Reach", description: "Serving clients in 20+ countries with a portfolio of 250+ successful projects and growing.", gradient: "from-green-500 to-emerald-500" },
            ].map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <div
                  key={index}
                  className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${milestone.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${milestone.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-[#009FE0] font-bold text-lg">{milestone.year}</div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-700">{milestone.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-[#009FE0] px-4 py-2 rounded-full mb-4">
              <Quote className="w-4 h-4" />
              <span className="text-sm font-semibold">TESTIMONIALS</span>
            </div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4 font-bold">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#009FE0] animate-fade-in-up hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#009FE0] text-[#009FE0] animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
                
                <Quote className="w-10 h-10 text-[#009FE0] opacity-20 mb-4 group-hover:scale-110 transition-transform" />
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#009FE0] to-[#0088C7] rounded-full blur-sm opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#009FE0] relative z-10"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#20004B] via-[#30005B] to-[#009FE0] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="animate-bounce-slow mb-6">
            <Sparkles className="w-12 h-12 mx-auto text-[#009FE0]" />
          </div>
          <h2 className="text-4xl lg:text-6xl mb-6 font-bold animate-fade-in-up">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Let's work together to create something amazing. Get in touch today and receive a free consultation!
          </p>
          <Link
            to="/contact"
            className="group bg-[#009FE0] text-white px-10 py-4 rounded-lg font-semibold hover:bg-[#0088C7] transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2 text-lg animate-fade-in-up hover:gap-3"
            style={{ animationDelay: '0.4s' }}
          >
            Get Started Now
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes bounce-in {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
        
        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
