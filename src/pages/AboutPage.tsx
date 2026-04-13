import { motion } from "motion/react";
import { Target, Eye, Heart, Award, Users, CheckCircle2 } from "lucide-react";

const team = [
  { name: "Alexander Pierce", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
  { name: "Sarah Jenkins", role: "Head of Sales", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
  { name: "Michael Chen", role: "Investment Director", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
  { name: "Elena Rodriguez", role: "Property Manager", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" }
];

export default function AboutPage() {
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
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Redefining <br />
              <span className="text-yellow-500 italic font-serif">Luxury Living</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed">
              We are more than just a real estate agency. We are curators of lifestyle 
              and architects of dreams, dedicated to excellence since 2010.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-l from-yellow-500 to-transparent" />
        </div>
      </section>

      {/* Section 2: Company History */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"
                alt="Our History"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-8 -left-8 bg-yellow-500 p-8 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-blue-950 font-bold text-4xl italic font-serif">Est. 2010</p>
              </div>
            </motion.div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-blue-950">A Legacy of Excellence</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  PrimeEstate was founded with a single vision: to transform the luxury real estate 
                  market by providing a level of service and expertise that was previously unavailable.
                </p>
                <p>
                  Over the past decade, we have grown from a small boutique agency in Beverly Hills 
                  to a global powerhouse with offices in major luxury hubs around the world.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div>
                    <p className="text-3xl font-bold text-blue-950">500+</p>
                    <p className="text-sm text-gray-500">Properties Sold</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-blue-950">$2B+</p>
                    <p className="text-sm text-gray-500">In Transactions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Our Mission", desc: "To provide unparalleled real estate services through innovation, integrity, and a deep commitment to our clients' success." },
              { icon: Eye, title: "Our Vision", desc: "To be the world's most trusted luxury real estate partner, redefining the standard of premium living through innovation and integrity." },
              { icon: Heart, title: "Our Values", desc: "Integrity, excellence, and a passion for creating lasting value for our clients and communities." }
            ].map((item) => (
              <div key={item.title} className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 space-y-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-blue-900" />
                </div>
                <h3 className="text-2xl font-bold text-blue-950">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Team / Experts */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Our Experts</span>
            <h2 className="text-4xl font-bold text-blue-950">Meet The Leadership Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group space-y-4"
              >
                <div className="relative h-96 rounded-3xl overflow-hidden shadow-xl">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-blue-950">{member.name}</h4>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Contact / CTA */}
      <section className="py-24 bg-blue-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">Join Our Global Network</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Whether you're looking to buy, sell, or invest, our team of experts is here 
            to guide you every step of the way.
          </p>
          <div className="flex justify-center gap-6">
            <button className="px-10 py-4 bg-yellow-500 text-blue-950 rounded-full font-bold hover:bg-yellow-400 transition-all shadow-xl">
              Work With Us
            </button>
            <button className="px-10 py-4 bg-white/10 border border-white/20 rounded-full font-bold hover:bg-white/20 transition-all">
              View Openings
            </button>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      </section>
    </div>
  );
}
