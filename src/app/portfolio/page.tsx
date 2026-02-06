import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Portfolio | AOM Digital - Brisbane IT Projects',
  description: 'Explore our portfolio of successful web development, app development, and digital marketing projects delivered for clients across Australia.',
};

const projects = [
  {
    title: 'Local Retail E-commerce',
    category: 'Web Development',
    description: 'Modern e-commerce platform with inventory management and secure payment integration for a Brisbane retailer.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    results: 'Increased online sales',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Fitness Booking App',
    category: 'App Development',
    description: 'Cross-platform mobile app for gym class bookings and membership management.',
    tags: ['React Native', 'Firebase', 'Node.js'],
    results: 'Streamlined bookings',
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Professional Services Website',
    category: 'Web Development',
    description: 'Clean, professional website with lead generation forms and service showcase.',
    tags: ['React', 'Tailwind', 'Netlify'],
    results: 'Improved online presence',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Restaurant Ordering System',
    category: 'App Development',
    description: 'Mobile ordering app with menu management and real-time order tracking.',
    tags: ['Flutter', 'Firebase', 'Stripe'],
    results: 'Simplified ordering process',
    color: 'from-amber-500 to-orange-500',
  },
];

const industries = [
  'Retail & E-commerce',
  'Hospitality',
  'Fitness & Wellness',
  'Professional Services',
  'Small Business',
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-600">
              Explore our successful projects and see how we&apos;ve helped businesses across Australia achieve their digital goals.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
              >
                <div className={`h-48 bg-gradient-to-br ${project.color} p-6 flex items-end`}>
                  <span className="text-white/80 text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-[#0066CC] font-medium">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    {project.results}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600">
              We have experience working with businesses across various industries
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white px-6 py-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:bg-[#0066CC] hover:text-white cursor-default"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Commitment
            </h2>
            <p className="text-xl text-blue-100">
              What you can expect when working with us
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '100%', label: 'Dedication' },
              { number: '24/7', label: 'Support' },
              { number: 'On-Time', label: 'Delivery' },
              { number: 'Quality', label: 'Guaranteed' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                How We Deliver Success
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Every project follows our proven methodology to ensure exceptional results.
              </p>
              <div className="space-y-6">
                {[
                  { step: '1', title: 'Understand', desc: 'We dive deep into your business to understand your unique challenges and goals.' },
                  { step: '2', title: 'Plan', desc: 'We create a detailed roadmap with clear milestones and deliverables.' },
                  { step: '3', title: 'Build', desc: 'Our expert team brings your vision to life using the latest technologies.' },
                  { step: '4', title: 'Launch & Optimize', desc: 'We ensure a smooth launch and continuously optimize for better results.' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 gradient-primary rounded-lg flex items-center justify-center text-white font-bold">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#0066CC]/5 to-[#00A3E0]/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Start Your Project</h3>
                <p className="text-gray-600 mb-6">
                  Ready to create something amazing? Let&apos;s discuss your project and see how we can help.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center w-full justify-center bg-[#0066CC] hover:bg-[#004C99] text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
                >
                  Get a Free Quote
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Let&apos;s Create Something Great Together
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join our growing list of successful clients. Contact us today to discuss your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#0066CC] hover:bg-[#004C99] text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 hover:shadow-lg"
            >
              Start Your Project
            </Link>
            <Link
              href="/services"
              className="border-2 border-[#0066CC] text-[#0066CC] hover:bg-[#0066CC] hover:text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
