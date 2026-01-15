import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import chocolateImg from '@/assets/chocolate.png';

interface GiftRevealProps {
  onComplete: () => void;
}

const GiftReveal = ({ onComplete }: GiftRevealProps) => {
  const [showFlowers, setShowFlowers] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowFlowers(true), 1000);
    const timer2 = setTimeout(onComplete, 10000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="text-center max-w-3xl mx-auto px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h2
        className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-8"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        Your Special Gift! 🎁
      </motion.h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-8">
        {/* Chocolate */}
        <motion.div
          className="relative"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.3
          }}
        >
          <img 
            src={chocolateImg} 
            alt="Cadbury Dairy Milk Chocolate"
            className="w-48 h-auto rounded-2xl shadow-2xl"
          />
          <motion.span
            className="block mt-4 text-2xl font-display text-cream"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            🍫 Premium Chocolate
          </motion.span>
        </motion.div>

        {/* Flowers */}
        {showFlowers && (
          <motion.div
            className="relative"
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 15
            }}
          >
            <div className="w-48 h-56 relative">
              {/* Flower bouquet */}
              <motion.div
                className="text-8xl"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                💐
              </motion.div>
              {/* Extra flowers around */}
              <motion.div
                className="absolute -top-2 -left-2 text-4xl"
                animate={{ y: [0, -5, 0], rotate: [-10, 0, -10] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🌸
              </motion.div>
              <motion.div
                className="absolute -top-2 -right-2 text-4xl"
                animate={{ y: [0, -5, 0], rotate: [10, 0, 10] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              >
                🌺
              </motion.div>
              <motion.div
                className="absolute top-8 -left-4 text-3xl"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.5 }}
              >
                🌷
              </motion.div>
              <motion.div
                className="absolute top-8 -right-4 text-3xl"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.7 }}
              >
                🌹
              </motion.div>
            </div>
            <motion.span
              className="block mt-4 text-2xl font-display text-cream"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              💐 Beautiful Flowers
            </motion.span>
          </motion.div>
        )}
      </div>

      {/* Enjoy message */}
      <motion.p
        className="mt-12 text-xl text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Enjoy your special treats! 🎉
      </motion.p>

      {/* Loading indicator */}
      <motion.div
        className="mt-8 flex items-center justify-center gap-2 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
      >
        <motion.div
          className="w-2 h-2 rounded-full bg-gold"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        <motion.div
          className="w-2 h-2 rounded-full bg-rose"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, delay: 0.15 }}
        />
        <motion.div
          className="w-2 h-2 rounded-full bg-lavender"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, delay: 0.3 }}
        />
        <span className="ml-2">Something more is coming...</span>
      </motion.div>
    </motion.div>
  );
};

export default GiftReveal;
