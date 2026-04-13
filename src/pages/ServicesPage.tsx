import { motion } from "motion/react";
import { Shield, Key, TrendingUp, FileText, UserCheck, Zap } from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "Property Management",
    description: "Comprehensive management services for residential and commercial properties, ensuring peace of mind for owners.",
    features: ["Tenant Screening", "Rent Collection", "Maintenance", "Financial Reporting"]
  },
  {
    icon: Key,
    title: "Real Estate Sales",
    description: "Expert guidance for buying and selling properties, from luxury villas to modern urban apartments.",
    features: ["Market Analysis", "Professional Staging", "Negotiation", "Closing Support"]
  },
  {
    icon: TrendingUp,
    title: "Investment Consulting",
    description: "Strategic advice for real estate investors looking to maximize returns and build a diverse portfolio.",
    features: ["ROI Analysis", "Risk Assessment", "Portfolio Growth", "Market Trends"]
  },
  {
    icon: FileText,
    title: "Legal & Documentation",
    description: "Full support for all legal aspects of real estate transactions, ensuring compliance and security.",
    features: ["Contract Review", "Title Search", "Permit Assistance", "Notary Services"]
  },
  {
    icon: UserCheck,
    title: "Relocation Services",
    description: "Seamless relocation support for individuals and families moving to new cities or countries.",
    features: ["Area Orientation", "School Search", "Settling-in Support", "Home Finding"]
  },
  {
    icon: Zap,
    title: "Property Valuation",
    description: "Accurate and professional property appraisals based on current market data and property condition.",
    features: ["On-site Inspection", "Comparative Analysis", "Detailed Reports", "Certified Appraisers"]
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Section 1: Hero */}
      <section className="relative py-24 bg-blue-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-6"
          >
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Our Expertise</span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Comprehensive <br />
              <span className="text-yellow-500 italic font-serif">Real Estate</span> Services
            </h1>
            <p className="text-white/60 text-xl leading-relaxed">
              From property management to investment consulting, we provide a full suite of services 
              tailored to meet the unique needs of our discerning clients.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-l from-yellow-500 to-transparent" />
        </div>
      </section>

      {/* Section 2: Service List */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all group"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-950 group-hover:text-white transition-all">
                  <service.icon className="w-7 h-7 text-blue-900 group-hover:text-yellow-500" />
                </div>
                <h3 className="text-2xl font-bold text-blue-950 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm font-bold text-gray-500">
                      <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Detailed Description / Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000"
                alt="Our Process"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-yellow-500 p-8 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-blue-950 font-bold text-lg">Streamlined Process</p>
                <p className="text-blue-950/70 text-sm">Efficiency in every step</p>
              </div>
            </motion.div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-blue-950">How We Work For You</h2>
              <div className="space-y-6">
                {[
                  { step: "01", title: "Initial Consultation", desc: "We start by understanding your goals and requirements in detail." },
                  { step: "02", title: "Market Research", desc: "Our team conducts extensive research to find the best opportunities." },
                  { step: "03", title: "Strategic Planning", desc: "We develop a customized plan to achieve your real estate objectives." },
                  { step: "04", title: "Execution & Support", desc: "We handle all the details and provide ongoing support throughout the process." }
                ].map((item) => (
                  <div key={item.step} className="flex gap-6">
                    <span className="text-4xl font-bold text-yellow-500/20 font-serif">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold text-blue-950">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Benefits Highlight */}
      <section className="py-24 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">Why Partner With Us?</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Experience the advantages of working with a premier real estate agency 
              dedicated to your success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Expertise", desc: "Decades of combined experience in the market." },
              { title: "Transparency", desc: "Clear communication and honest advice." },
              { title: "Network", desc: "Access to exclusive off-market listings." },
              { title: "Results", desc: "A proven track record of successful transactions." }
            ].map((benefit) => (
              <div key={benefit.title} className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h4 className="text-xl font-bold text-yellow-500 mb-2">{benefit.title}</h4>
                <p className="text-white/60 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Get a Quote CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-950 to-blue-900 p-12 md:p-20 rounded-[3rem] shadow-2xl text-center space-y-8 relative overflow-hidden"
          >
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">Ready To Get Started?</h2>
              <p className="text-white/60 text-lg max-w-xl mx-auto">
                Contact us today for a free consultation and let us help you 
                navigate the world of luxury real estate.
              </p>
              <button className="px-12 py-5 bg-yellow-500 text-blue-950 rounded-full font-bold text-xl shadow-xl hover:bg-yellow-400 transition-all">
                Get A Free Quote
              </button>
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
