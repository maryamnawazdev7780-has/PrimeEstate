import PropertyListings from "../components/PropertyListings";
import { motion } from "motion/react";
import { Search, Home, Building2, Landmark, Trees } from "lucide-react";

const neighborhoods = [
  { name: "Beverly Hills", count: 12, icon: Home, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" },
  { name: "Manhattan", count: 24, icon: Building2, image: "https://images.unsplash.com/photo-1496871328941-181999329bc0?auto=format&fit=crop&q=80&w=800" },
  { name: "The Hamptons", count: 8, icon: Trees, image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800" },
  { name: "Dubai Marina", count: 15, icon: Landmark, image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800" }
];

export default function PropertiesPage() {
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
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Exclusive Listings</span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Discover Your <br />
              <span className="text-yellow-500 italic font-serif">Perfect Space</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed">
              Browse our curated collection of the world's most prestigious properties, 
              from modern penthouses to historic estates.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
      </section>

      {/* Section 2 & 3: Filter/Search Bar & Property Grid (Combined in PropertyListings) */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-blue-950">Available Properties</h2>
              <p className="text-gray-500">Showing our latest premium listings</p>
            </div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search by location..." 
                className="pl-12 pr-6 py-3 bg-white border border-gray-200 rounded-full w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all shadow-sm"
              />
            </div>
          </div>
          <PropertyListings />
        </div>
      </section>

      {/* Section 4: Featured Neighborhoods */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Explore Areas</span>
            <h2 className="text-4xl font-bold text-blue-950">Featured Neighborhoods</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {neighborhoods.map((area, index) => (
              <motion.div
                key={area.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-xl"
              >
                <img 
                  src={area.image} 
                  alt={area.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="flex items-center gap-2 text-yellow-500 mb-1">
                    <area.icon className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">{area.count} Properties</span>
                  </div>
                  <h4 className="text-2xl font-bold">{area.name}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Contact Agent / Inquiry Form CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-blue-950">Can't Find What You're Looking For?</h2>
                <p className="text-gray-600 leading-relaxed">
                  Our dedicated agents are ready to help you find the perfect property 
                  that matches your specific needs and lifestyle.
                </p>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                  <input type="email" placeholder="Your Email" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                </div>
                <textarea placeholder="Tell us what you're looking for..." rows={4} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-500"></textarea>
                <button className="w-full py-5 bg-blue-950 text-white rounded-2xl font-bold text-lg hover:bg-blue-900 transition-all shadow-xl">
                  Send Inquiry
                </button>
              </form>
            </div>
            <div className="relative hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Agent" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-950/20" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
