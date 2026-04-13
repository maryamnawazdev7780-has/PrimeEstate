import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../constants";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled || !isHome
          ? "bg-blue-950/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl"
          : "bg-blue-950/30 backdrop-blur-sm border-b border-white/5"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-10 h-10 bg-blue-900 flex items-center justify-center rounded-lg shadow-lg">
            <Home className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white drop-shadow-md">
            Prime<span className="text-yellow-500">Estate</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setActiveLink(link.label)}
              className={cn(
                "relative text-sm font-medium transition-colors hover:text-yellow-500",
                location.pathname === link.href ? "text-yellow-500" : "text-white"
              )}
            >
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {link.label}
              </motion.span>
              {location.pathname === link.href && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-1 bg-yellow-500 rounded-full shadow-[0_0_10px_rgba(234,179,8,0.5)]"
                />
              )}
            </Link>
          ))}
          <Link to="/admin">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-900 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg hover:bg-blue-800 transition-colors"
            >
              Admin Dashboard
            </motion.button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-blue-950/95 backdrop-blur-xl mt-4 rounded-2xl overflow-hidden border border-white/10"
          >
            <div className="flex flex-col p-6 gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white text-lg font-medium hover:text-yellow-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full bg-yellow-500 text-blue-950 px-6 py-3 rounded-xl font-bold mt-2">
                  Admin Login
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
