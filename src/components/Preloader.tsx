import { motion, AnimatePresence } from "motion/react";
import { Home } from "lucide-react";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-blue-950"
        >
          <div className="relative flex flex-col items-center gap-8">
            {/* Logo Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-4"
            >
              <div className="w-16 h-16 bg-white/10 flex items-center justify-center rounded-2xl shadow-2xl border border-white/20">
                <Home className="text-yellow-500 w-10 h-10" />
              </div>
              <span className="text-4xl font-bold tracking-tight text-white">
                Prime<span className="text-yellow-500">Estate</span>
              </span>
            </motion.div>

            {/* Progress Bar Container */}
            <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="absolute top-0 left-0 h-full bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.6)]"
              />
            </div>

            {/* Loading Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-white/40 text-xs font-bold uppercase tracking-[0.3em]"
            >
              Loading Luxury
            </motion.p>

            {/* Background Accents */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -z-10 w-[400px] h-[400px] bg-blue-900/30 rounded-full blur-[100px]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
