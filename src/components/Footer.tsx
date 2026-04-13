import { motion } from "motion/react";
import { Home, Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { NAV_LINKS } from "../constants";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-lg shadow-lg">
                  <Home className="text-yellow-500 w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tight">
                  Prime<span className="text-yellow-500">Estate</span>
                </span>
              </Link>
            </div>
            <p className="text-white/60 leading-relaxed">
              Leading the way in luxury real estate. Discover exclusive properties 
              and unparalleled service with PrimeEstate.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: "#EAB308" }}
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold">Quick Links</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="hover:text-yellow-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold">Our Services</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              {["Property Buying", "Property Selling", "Property Renting", "Mortgage Advice", "Legal Services"].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-yellow-500 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold">Newsletter</h4>
            <p className="text-white/60 leading-relaxed">
              Subscribe to our newsletter for the latest property updates and market trends.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-6 py-4 bg-white/5 rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-yellow-500 text-blue-950 rounded-xl font-bold hover:bg-yellow-400 transition-all">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-white/40 text-sm font-bold uppercase tracking-widest">
          <p>© 2026 PrimeEstate. All Rights Reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
