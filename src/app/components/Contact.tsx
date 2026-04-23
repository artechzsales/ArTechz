import { useState, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  MessageCircle,
  Globe,
} from "lucide-react";
import HCaptcha from "@hcaptcha/react-hcaptcha";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<
    string | null
  >(null);
  const captchaRef = useRef<HCaptcha>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaToken) {
      alert("Please complete the captcha");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            access_key: "fffe6d61-9dfd-4388-9d22-2110872b5198", // Replace with actual key from web3forms.com
            subject:
              "New Contact Form Submission - Full Details",
            from_name: formData.name,
            email: formData.email,
            message: `
Contact Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Service Interested: ${formData.service}
Budget Range: ${formData.budget}

Message:
${formData.message}
          `,
            to_email: "artechzsales@gmail.com",
            "h-captcha-response": captchaToken,
          }),
        },
      );

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: "",
            email: "",
            phone: "",
            service: "",
            budget: "",
            message: "",
          });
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

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#20004B] via-[#30005B] to-[#009FE0] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#009FE0] rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20 animate-fade-in">
            <MessageCircle className="w-4 h-4 text-[#009FE0]" />
            <span className="text-sm font-semibold">
              LET'S CONNECT
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            Get In Touch
          </h1>
          <p
            className="text-xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Ready to start your project? Let's discuss how we
            can help bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in-up">
              <div className="bg-gradient-to-br from-[#009FE0] to-[#0088C7] w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">
                Email Us
              </h3>
              <p className="text-gray-700 mb-1">
                artechzsales@gmail.com
              </p>
              <p className="text-sm text-gray-600">
                Response within 24 hours
              </p>
            </div>

            <div
              className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">
                Call Us
              </h3>
              <p className="text-gray-700 mb-1">
                +1 (555) 123-4567
              </p>
              <p className="text-sm text-gray-600">
                Mon-Fri 9am-6pm EST
              </p>
            </div>

            <div
              className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">
                Visit Us
              </h3>
              <p className="text-gray-700 mb-1">
                123 Innovation Street
              </p>
              <p className="text-sm text-gray-600">
                Tech City, TC 12345
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: Contact Information */}
            <div className="space-y-8 animate-slide-in-left">
              <div>
                <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4 font-bold">
                  Let's Start a Conversation
                </h2>
                <p className="text-lg text-gray-700">
                  Have a question or ready to start your
                  project? We'd love to hear from you. Fill out
                  the form and we'll get back to you as soon as
                  possible.
                </p>
              </div>

              {/* Business Hours */}
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-[#009FE0] to-[#0088C7] w-12 h-12 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Business Hours
                  </h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between items-center">
                    <span>Monday - Friday:</span>
                    <span className="font-semibold">
                      9:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className="h-px bg-gray-200"></div>
                  <div className="flex justify-between items-center">
                    <span>Saturday:</span>
                    <span className="font-semibold">
                      10:00 AM - 4:00 PM
                    </span>
                  </div>
                  <div className="h-px bg-gray-200"></div>
                  <div className="flex justify-between items-center">
                    <span>Sunday:</span>
                    <span className="font-semibold">
                      Closed
                    </span>
                  </div>
                </div>
              </div>

              {/* Why Contact Us */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900">
                  Why Choose ArTechz?
                </h3>
                <div className="grid gap-4">
                  {[
                    {
                      icon: CheckCircle,
                      text: "Free consultation & project estimate",
                    },
                    {
                      icon: CheckCircle,
                      text: "Quick response within 24 hours",
                    },
                    {
                      icon: CheckCircle,
                      text: "Expert team with 8+ years experience",
                    },
                    {
                      icon: Globe,
                      text: "Serving clients in 20+ countries",
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3"
                      >
                        <div className="bg-green-100 p-2 rounded-lg">
                          <Icon className="w-5 h-5 text-green-600" />
                        </div>
                        <span className="text-gray-700">
                          {item.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 lg:p-10 rounded-3xl shadow-xl border border-gray-200 animate-slide-in-right">
              {isSubmitted ? (
                <div className="text-center py-12 animate-scale-in">
                  <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-in">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Thank You!
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Your message has been sent successfully.
                  </p>
                  <p className="text-gray-600">
                    We'll get back to you within 24 hours!
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Send Us a Message
                    </h2>
                    <p className="text-gray-600">
                      Fill out the form below and we'll be in
                      touch soon
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="group">
                        <label
                          htmlFor="name"
                          className="block text-sm font-semibold text-gray-900 mb-2 group-focus-within:text-[#009FE0] transition-colors"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent transition-all hover:border-gray-300"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="group">
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-gray-900 mb-2 group-focus-within:text-[#009FE0] transition-colors"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent transition-all hover:border-gray-300"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-gray-900 mb-2 group-focus-within:text-[#009FE0] transition-colors"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent transition-all hover:border-gray-300"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="group">
                        <label
                          htmlFor="service"
                          className="block text-sm font-semibold text-gray-900 mb-2 group-focus-within:text-[#009FE0] transition-colors"
                        >
                          Service Interested In *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent transition-all hover:border-gray-300"
                        >
                          <option value="">
                            Select a service
                          </option>
                          <option value="wordpress">
                            WordPress Development
                          </option>
                          <option value="shopify">
                            Shopify E-commerce
                          </option>
                          <option value="react">
                            React Development
                          </option>
                          <option value="design">
                            UI/UX Design
                          </option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="group">
                        <label
                          htmlFor="budget"
                          className="block text-sm font-semibold text-gray-900 mb-2 group-focus-within:text-[#009FE0] transition-colors"
                        >
                          Estimated Budget
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent transition-all hover:border-gray-300"
                        >
                          <option value="">
                            Select a budget range
                          </option>
                          <option value="0-3000">
                            $0 - $3,000
                          </option>
                          <option value="3000-6000">
                            $3,000 - $6,000
                          </option>
                          <option value="6000-10000">
                            $6,000 - $10,000
                          </option>
                          <option value="10000+">
                            $10,000+
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="group">
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-gray-900 mb-2 group-focus-within:text-[#009FE0] transition-colors"
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#009FE0] focus:border-transparent resize-none transition-all hover:border-gray-300"
                        placeholder="Tell us about your project, goals, and requirements..."
                      />
                    </div>

                    <div className="flex justify-center">
                      <HCaptcha
                        ref={captchaRef}
                        sitekey="10000000-ffff-ffff-ffff-000000000001"
                        onVerify={(token) =>
                          setCaptchaToken(token)
                        }
                        onExpire={() => setCaptchaToken(null)}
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
                          Send Message
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-gray-600 text-center">
                      🔒 Your information is secure and will
                      never be shared with third parties
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white text-[#009FE0] px-4 py-2 rounded-full mb-4 shadow-md">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">FAQ</span>
            </div>
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4 font-bold">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question:
                  "How long does a typical project take?",
                answer:
                  "Project timelines vary based on complexity. A standard website takes 4-6 weeks, while more complex applications can take 8-12 weeks. We'll provide a detailed timeline during the initial consultation.",
              },
              {
                question: "What is your pricing structure?",
                answer:
                  "We offer flexible pricing based on project scope. Our starter packages begin at $2,999, with professional and enterprise options available. Contact us for a custom quote tailored to your specific needs.",
              },
              {
                question: "Do you provide ongoing support?",
                answer:
                  "Yes! All our packages include post-launch support ranging from 30 days to 1 year. We also offer ongoing maintenance plans to keep your site secure, updated, and performing optimally.",
              },
              {
                question:
                  "Can you work with our existing website?",
                answer:
                  "Absolutely! We can redesign, upgrade, or enhance your existing website. Whether it's a complete overhaul or specific improvements, we'll work with what you have.",
              },
              {
                question:
                  "Do you work with clients internationally?",
                answer:
                  "Yes! We've successfully served clients in over 20 countries. We're experienced in working across different time zones and can accommodate your schedule.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#009FE0] transition-colors">
                  {faq.question}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="bg-gradient-to-br from-gray-100 to-blue-100 rounded-3xl overflow-hidden shadow-xl"
            style={{ height: "450px" }}
          >
            <div className="w-full h-full flex items-center justify-center text-gray-600">
              <div className="text-center">
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <MapPin className="w-10 h-10 text-[#009FE0]" />
                </div>
                <p className="text-xl font-bold text-gray-900 mb-2">
                  Our Location
                </p>
                <p className="text-gray-700">
                  123 Innovation Street
                </p>
                <p className="text-gray-700">
                  Tech City, TC 12345, United States
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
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
      `}</style>
    </div>
  );
}