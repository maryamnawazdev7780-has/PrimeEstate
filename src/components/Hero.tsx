import { motion } from "motion/react";
import { ChevronRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920"
          className="w-full h-full object-cover scale-105"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-modern-house-with-a-swimming-pool-and-palm-trees-4361-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/70 via-blue-950/40 to-blue-950/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-yellow-500 text-sm font-semibold tracking-wider uppercase"
          >
            Luxury Real Estate
          </motion.span>

          <h1 className="text-5xl md:text-8xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl">
            Find Your <span className="text-yellow-500 italic font-serif">Dream</span> <br />
            Property Today
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-medium drop-shadow-md">
            Discover the most exclusive properties in the world's most desirable locations. 
            Luxury living redefined for the modern connoisseur.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#EAB308" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 bg-yellow-500 text-blue-950 rounded-full font-bold text-lg shadow-2xl flex items-center justify-center gap-2 transition-all"
            >
              Explore Properties <ChevronRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg shadow-2xl flex items-center justify-center gap-2 transition-all"
            >
              Watch Video <Play className="w-5 h-5 fill-white" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs uppercase tracking-widest font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-0.5 h-12 bg-gradient-to-b from-yellow-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
