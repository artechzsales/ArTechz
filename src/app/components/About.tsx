import { Target, Eye, Heart, Users, Award, Lightbulb } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "We're passionate about creating digital solutions that make a difference.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every project, no matter the size or complexity.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We stay ahead of the curve with the latest technologies and best practices.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with our clients to understand and exceed their expectations.",
    },
  ];

  const team = [
    {
      name: "Alex Thompson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      bio: "15 years of experience in web development and digital strategy.",
    },
    {
      name: "Jessica Park",
      role: "Lead Designer",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
      bio: "Award-winning designer specializing in UI/UX and brand identity.",
    },
    {
      name: "David Martinez",
      role: "Technical Director",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
      bio: "Expert in React, WordPress, and Shopify development.",
    },
    {
      name: "Sarah Williams",
      role: "Project Manager",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      bio: "Ensures seamless project delivery with exceptional client communication.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#009FE0] to-[#0088C7] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl mb-6">About ArTechz</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            We're a team of passionate developers and designers dedicated to crafting exceptional digital experiences.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4">
                Founded in 2018, ArTechz began with a simple mission: to help businesses 
                thrive in the digital world. What started as a small team of three passionate developers 
                has grown into a full-service web development agency serving clients worldwide.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Over the years, we've had the privilege of working with startups, small businesses, 
                and established enterprises across various industries. Each project has taught us 
                something new and reinforced our commitment to delivering excellence.
              </p>
              <p className="text-lg text-gray-700">
                Today, we're proud to be recognized as a leading agency in WordPress, Shopify, and 
                React development, with a portfolio of over 250 successful projects and a 98% client 
                satisfaction rate.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc3MTkzNTg0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-100 p-4 rounded-lg">
                  <Target className="w-8 h-8 text-[#009FE0]" />
                </div>
                <h2 className="text-3xl text-gray-900">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-700 mb-4">
                To empower businesses of all sizes with cutting-edge web solutions that drive growth, 
                enhance user experiences, and deliver measurable results.
              </p>
              <p className="text-gray-700">
                We believe in creating digital products that are not only beautiful but also functional, 
                scalable, and aligned with our clients' business objectives. Every line of code we write 
                and every pixel we design is driven by this mission.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-100 p-4 rounded-lg">
                  <Eye className="w-8 h-8 text-[#009FE0]" />
                </div>
                <h2 className="text-3xl text-gray-900">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-700 mb-4">
                To become the leading web development agency known for innovation, reliability, 
                and excellence in digital solutions.
              </p>
              <p className="text-gray-700">
                We envision a future where every business, regardless of size or industry, has access 
                to world-class digital solutions that help them thrive. We're committed to pushing the 
                boundaries of what's possible in web development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-10 h-10 text-[#009FE0]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-700">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600">The talented people behind our success</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-[#009FE0] mb-3">{member.role}</p>
                  <p className="text-gray-700">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">Why Choose ArTechz?</h2>
            <p className="text-lg text-gray-600">What sets us apart from the competition</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Proven Track Record</h3>
              <p className="text-gray-700">
                With over 250 successful projects and 150+ satisfied clients, we have the experience 
                and expertise to deliver results.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Team</h3>
              <p className="text-gray-700">
                Our team consists of certified developers, designers, and strategists with years of 
                experience in their respective fields.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Client-Focused Approach</h3>
              <p className="text-gray-700">
                We prioritize your goals and work collaboratively to ensure your vision is brought 
                to life exactly as you imagined.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-700">
                Every project undergoes rigorous testing to ensure it meets the highest standards of 
                quality, performance, and security.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ongoing Support</h3>
              <p className="text-gray-700">
                We don't just deliver and disappear. We provide ongoing support and maintenance to 
                keep your digital assets running smoothly.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Competitive Pricing</h3>
              <p className="text-gray-700">
                We offer flexible pricing options that provide exceptional value without compromising 
                on quality or service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}