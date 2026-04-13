import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "motion/react";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Main cursor spring
  const mainSpringConfig = { damping: 30, stiffness: 300 };
  const x = useSpring(cursorX, mainSpringConfig);
  const y = useSpring(cursorY, mainSpringConfig);

  // Trailing effect springs (slower)
  const trailSpringConfig = { damping: 40, stiffness: 150 };
  const trailX = useSpring(cursorX, trailSpringConfig);
  const trailY = useSpring(cursorY, trailSpringConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer');
      
      setIsHovering(!!isInteractive);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isVisible, cursorX, cursorY]);

  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <div className="hidden md:block">
      {/* Main Cursor Dot */}
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x,
          y,
          pointerEvents: "none",
          zIndex: 10000,
        }}
        animate={{
          scale: isClicked ? 0.5 : isHovering ? 2 : 1,
        }}
      >
        <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-yellow-500 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.8)]" />
        </div>
      </motion.div>

      {/* Trailing Ring */}
      <motion.div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: trailX,
          y: trailY,
          pointerEvents: "none",
          zIndex: 9999,
        }}
        animate={{
          scale: isClicked ? 1.2 : isHovering ? 2.5 : 1,
          opacity: isHovering ? 0.8 : 0.4,
        }}
      >
        <div className="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
          <div className={cn(
            "rounded-full border transition-all duration-300",
            isHovering ? "w-12 h-12 border-yellow-500 border-2" : "w-10 h-10 border-yellow-500/50 border"
          )} />
          
          {/* Subtle Glow */}
          <div className="absolute inset-0 bg-yellow-500/5 blur-xl rounded-full" />
        </div>
      </motion.div>

      {/* Interactive Label (Optional, only on hover) */}
      {isHovering && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            x,
            y,
            pointerEvents: "none",
            zIndex: 10001,
          }}
          className="ml-8 mt-8"
        >
          <span className="bg-blue-950/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border border-white/10">
            Explore
          </span>
        </motion.div>
      )}
    </div>
  );
}

// Helper import for cn if needed, but we can just use template literals
function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
