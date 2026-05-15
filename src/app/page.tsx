"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, Heart, Sparkles, Stars } from "lucide-react";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setMounted(true);
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);

    // Initial pop
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#f6d365", "#fda085", "#ff416c", "#ff4b2b", "#ffffff", "#ffd700"],
      });
    }, 1500);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fireConfetti = () => {
    setIsOpened(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Fire from left
      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ["#f6d365", "#fda085", "#ff416c", "#ff4b2b", "#ffffff", "#ffd700"],
        })
      );
      // Fire from right
      confetti(
        Object.assign({}, defaults, {
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ["#f6d365", "#fda085", "#ff416c", "#ff4b2b", "#ffffff", "#ffd700"],
        })
      );
    }, 250);
  };

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] font-sans">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/[0.03] backdrop-blur-3xl border border-white/5"
            initial={{
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
              rotate: 360,
            }}
            transition={{
              duration: Math.random() * 25 + 15,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              width: Math.random() * 400 + 100,
              height: Math.random() * 400 + 100,
            }}
          />
        ))}
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
        className="relative z-10 mx-4 w-full max-w-2xl"
      >
        <div className="relative overflow-hidden rounded-[2.5rem] bg-white/10 p-8 sm:p-14 backdrop-blur-xl border border-white/20 shadow-[0_15px_40px_0_rgba(0,0,0,0.5)]">
          {/* Glass shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.07] to-white/0 transform -translate-x-full animate-[shimmer_3s_infinite]" />

          <div className="relative z-20 flex flex-col items-center text-center">
            {/* Date Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="mb-6 flex items-center justify-center space-x-2 rounded-full bg-white/5 px-6 py-2.5 text-sm font-semibold tracking-widest text-white/90 uppercase border border-white/10 shadow-inner"
            >
              <Stars className="w-4 h-4 mr-2 text-yellow-400" />
              16 Mei 2006
              <Stars className="w-4 h-4 ml-2 text-yellow-400" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl sm:text-2xl font-medium text-gray-300 mb-2 uppercase tracking-[0.25em]"
            >
              Selamat Ulang Tahun Ke-20
            </motion.h1>

            <motion.div
              animate={{ 
                textShadow: [
                  "0px 0px 10px rgba(253,160,133,0.3)", 
                  "0px 0px 30px rgba(253,160,133,0.8)", 
                  "0px 0px 10px rgba(253,160,133,0.3)"
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-5xl sm:text-7xl font-black mb-6 bg-gradient-to-r from-[#f6d365] to-[#fda085] text-transparent bg-clip-text tracking-tighter"
            >
              Happy Birthday!
            </motion.div>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-3xl sm:text-4xl font-bold text-white mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] tracking-wide"
            >
              RA. NUR AFIFAH
              <br className="hidden sm:block" /> WIDYADHARMA
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-lg sm:text-xl text-gray-200/90 leading-relaxed max-w-lg mx-auto mb-12 font-light"
            >
              Semoga di usiamu yang baru ini, segala harapan dan mimpimu dapat terwujud. Teruslah bersinar, selalu diberikan kesehatan, kebahagiaan, dan menjadi kebanggaan bagi orang-orang di sekitarmu! ✨
            </motion.p>

            <AnimatePresence mode="wait">
              {!isOpened ? (
                <motion.button
                  key="open"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{ delay: 1.4, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={fireConfetti}
                  className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white bg-gradient-to-r from-[#ff416c] to-[#ff4b2b] rounded-full overflow-hidden shadow-[0_10px_30px_rgba(255,75,43,0.4)] transition-all hover:shadow-[0_15px_40px_rgba(255,75,43,0.6)]"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative flex items-center text-xl">
                    <Gift className="w-6 h-6 mr-3 animate-bounce" />
                    Buka Kado Spesial 🎁
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  key="opened"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="inline-flex items-center justify-center px-10 py-5 font-bold text-[#24243e] bg-gradient-to-r from-[#f6d365] to-[#fda085] rounded-full shadow-[0_10px_40px_rgba(246,211,101,0.6)]"
                >
                  <Heart className="w-7 h-7 mr-3 text-red-500 animate-pulse fill-red-500" />
                  <span className="text-2xl">We Love You! 💖</span>
                  <Sparkles className="w-7 h-7 ml-3 text-white animate-spin" style={{ animationDuration: '3s' }} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Tailwind arbitrary value animation for the shine effect */}
      <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </main>
  );
}
