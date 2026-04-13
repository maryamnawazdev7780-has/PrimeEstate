import { motion } from "motion/react";
import { CheckCircle, Users, Award, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Users, label: "Happy Clients", value: "1,200+" },
  { icon: Award, label: "Awards Won", value: "45" },
  { icon: ShieldCheck, label: "Properties Sold", value: "850+" },
  { icon: CheckCircle, label: "Years Experience", value: "15" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
                alt="Luxury Interior"
                className="rounded-3xl shadow-2xl h-64 w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <motion.img
                whileHover={{ scale: 1.05 }}
                src="https://images.unsplash.com/photo-1600607687940-4e524cb35a5a?auto=format&fit=crop&q=80&w=800"
                alt="Modern Architecture"
                className="rounded-3xl shadow-2xl h-80 w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4 pt-8">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800"
                alt="Luxury Living Room"
                className="rounded-3xl shadow-2xl h-80 w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <motion.img
                whileHover={{ scale: 1.05 }}
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800"
                alt="Modern Pool"
                className="rounded-3xl shadow-2xl h-64 w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-950 text-white p-8 rounded-3xl shadow-2xl border-4 border-white text-center">
              <span className="text-4xl font-bold block">15+</span>
              <span className="text-xs font-bold uppercase tracking-widest opacity-70">Years Experience</span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">About PrimeEstate</span>
              <h2 className="text-4xl md:text-5xl font-bold text-blue-950 leading-tight">
                Redefining The Standard Of <br />
                <span className="text-blue-900 italic font-serif">Luxury Living</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                At PrimeEstate, we believe that luxury is not just a price point—it's an experience. 
                Our mission is to connect discerning clients with the world's most exceptional properties, 
                providing unparalleled service and expertise at every step of the journey.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <stat.icon className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-blue-950">{stat.value}</h4>
                    <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-blue-950 text-white rounded-full font-bold text-lg shadow-xl hover:bg-blue-900 transition-all"
            >
              Learn More About Us
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
