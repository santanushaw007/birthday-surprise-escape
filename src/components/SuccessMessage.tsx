import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SuccessMessageProps {
  onComplete: () => void;
}

const SuccessMessage = ({ onComplete }: SuccessMessageProps) => {
  const [showGoodbye, setShowGoodbye] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowGoodbye(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="text-center max-w-2xl mx-auto px-4 min-h-[60vh] flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {!showGoodbye ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <motion.h2
            className="text-4xl md:text-6xl font-display font-bold text-gradient-gold mb-6"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 0.5, repeat: 2 }}
          >
            I knew it! 🎉
          </motion.h2>
          <motion.p
            className="text-2xl md:text-3xl text-cream font-display"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            You will never say no! 😏❤️
          </motion.p>
          <motion.div
            className="mt-8 text-5xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            🤗
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-display font-bold text-cream mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Ok then, see you Tomorrow! 👋
          </motion.h2>
          
          <motion.p
            className="text-2xl text-muted-foreground mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Bye... Take care! 💖
          </motion.p>

          <motion.div
            className="text-6xl mb-8"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            👋😊
          </motion.div>

          <motion.button
            onClick={onComplete}
            className="px-12 py-5 bg-gradient-to-r from-rose to-lavender text-secondary-foreground font-bold text-xl rounded-full glow-rose"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: 0.5,
              type: "spring",
              stiffness: 200,
              damping: 15
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Bye! 👋💕
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default SuccessMessage;
