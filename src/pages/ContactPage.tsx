import { motion } from "motion/react";
import { Mail, Phone, MapPin, MessageSquare, Facebook, Twitter, Instagram, Linkedin, Globe } from "lucide-react";
import Contact from "../components/Contact";

export default function ContactPage() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Section 1: Hero Section */}
      <section className="relative py-24 bg-blue-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-6"
          >
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Let's Start A <br />
              <span className="text-yellow-500 italic font-serif">Conversation</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed">
              Whether you're looking to buy, sell, or just have a question about the market, 
              our team of experts is here to help you every step of the way.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-l from-yellow-500 to-transparent" />
        </div>
      </section>

      {/* Section 2: Contact Form */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <Contact />
            </div>
            <div className="space-y-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-blue-950">Quick Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Call Us</p>
                      <p className="text-blue-950 font-bold">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Us</p>
                      <p className="text-blue-950 font-bold">hello@primeestate.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-blue-950">Customer Support</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our dedicated support team is available 24/7 to assist you with any 
                  urgent inquiries or technical issues.
                </p>
                <button className="flex items-center gap-2 text-blue-900 font-bold hover:text-yellow-500 transition-colors">
                  <MessageSquare className="w-5 h-5" /> Live Chat Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Office Locations / Map */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-blue-950">Our Global Presence</h2>
              <div className="space-y-6">
                {[
                  { city: "Beverly Hills", address: "123 Luxury Way, CA 90210", phone: "+1 (555) 100-2000" },
                  { city: "Manhattan", address: "456 Skyline Ave, NY 10001", phone: "+1 (555) 300-4000" },
                  { city: "Dubai", address: "789 Marina Walk, UAE", phone: "+971 (0) 4 123 4567" }
                ].map((office) => (
                  <div key={office.city} className="flex gap-6 p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-yellow-500 transition-all group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-yellow-500 transition-all">
                      <MapPin className="w-6 h-6 text-blue-900 group-hover:text-blue-950" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-blue-950">{office.city}</h4>
                      <p className="text-gray-500 text-sm">{office.address}</p>
                      <p className="text-blue-900 font-bold text-sm mt-1">{office.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100">
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Globe className="w-16 h-16 text-gray-400 mx-auto animate-pulse" />
                  <p className="text-gray-400 font-bold uppercase tracking-widest">Interactive Map Placeholder</p>
                </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20">
                <p className="text-blue-950 font-bold">Main Office: Beverly Hills</p>
                <p className="text-gray-500 text-sm">Open Today: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Customer Support Info / FAQ CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-3xl font-bold text-blue-950">Frequently Asked Questions</h2>
          <p className="text-gray-600 leading-relaxed">
            Have a quick question? Check out our comprehensive FAQ section for 
            immediate answers to common inquiries about buying, renting, and selling.
          </p>
          <button className="px-10 py-4 bg-white border border-gray-200 text-blue-950 rounded-full font-bold hover:bg-gray-100 transition-all shadow-sm">
            Visit Help Center
          </button>
        </div>
      </section>

      {/* Section 5: Social Media / Footer CTA */}
      <section className="py-24 bg-blue-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">Follow Our Journey</h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Stay updated with the latest luxury listings, market trends, and 
              exclusive events by following us on social media.
            </p>
          </div>
          <div className="flex justify-center gap-8">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 hover:bg-yellow-500 hover:text-blue-950 transition-all"
              >
                <Icon className="w-7 h-7" />
              </motion.a>
            ))}
          </div>
          <div className="pt-12 border-t border-white/10">
            <p className="text-white/40 text-sm">© 2026 PrimeEstate. All rights reserved.</p>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      </section>
    </div>
  );
}
