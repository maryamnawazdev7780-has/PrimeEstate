import Hero from "../components/Hero";
import PropertyListings from "../components/PropertyListings";
import Testimonials from "../components/Testimonials";
import { PROPERTIES } from "../constants";
import { motion } from "motion/react";
import { Shield, TrendingUp, Users, Award, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: Featured Properties */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-yellow-500 font-bold uppercase tracking-widest text-sm"
            >
              Featured Portfolio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-blue-950 leading-tight"
            >
              Our Best <span className="text-blue-900 italic font-serif">Properties</span>
            </motion.h2>
          </div>
          <PropertyListings limit={3} />
          <div className="text-center mt-12">
            <Link to="/properties">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-blue-950 text-white rounded-full font-bold text-lg shadow-xl hover:bg-blue-900 transition-all flex items-center gap-2 mx-auto"
              >
                View All Properties <ChevronRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose Us / Trust Factors */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Why Choose Us</span>
                <h2 className="text-4xl md:text-5xl font-bold text-blue-950 leading-tight">
                  The Most Trusted Name In <br />
                  <span className="text-blue-900 italic font-serif">Luxury Real Estate</span>
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  With over 15 years of experience and a global network of exclusive listings, 
                  we provide unparalleled service and expertise to our discerning clients.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: Shield, title: "Secure Transactions", desc: "Your safety and security are our top priorities." },
                  { icon: TrendingUp, title: "Market Expertise", desc: "Deep insights into global luxury market trends." },
                  { icon: Users, title: "Personalized Service", desc: "Tailored solutions for your unique requirements." },
                  { icon: Award, title: "Award Winning", desc: "Recognized for excellence in luxury real estate." }
                ].map((item, index) => (
                  <div key={item.title} className="space-y-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-blue-900" />
                    </div>
                    <h4 className="text-xl font-bold text-blue-950">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1000"
                alt="Luxury Interior"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-blue-950 text-white p-8 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-4xl font-bold text-yellow-500">15+</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-70">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4: Testimonials */}
      <Testimonials />

      {/* Section 5: Call-to-Action / Contact Prompt */}
      <section className="py-24 bg-blue-950 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Ready To Find Your <br />
                <span className="text-yellow-500 italic font-serif">Dream Home?</span>
              </h2>
              <p className="text-white/60 text-xl leading-relaxed max-w-xl">
                Contact our expert team today for a personalized consultation 
                and discover the most exclusive properties in the world.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 bg-yellow-500 text-blue-950 rounded-full font-bold text-lg shadow-xl hover:bg-yellow-400 transition-all"
                  >
                    Contact Us Now
                  </motion.button>
                </Link>
                <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg shadow-xl hover:bg-white/20 transition-all"
                  >
                    Learn More
                  </motion.button>
                </Link>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative hidden lg:block"
            >
              <div className="w-[500px] h-[500px] bg-gradient-to-br from-yellow-500/20 to-transparent rounded-full blur-[100px] absolute -top-20 -right-20" />
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
                alt="Modern Office"
                className="rounded-3xl shadow-2xl relative z-10 border border-white/10"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      </section>
    </div>
  );
}
