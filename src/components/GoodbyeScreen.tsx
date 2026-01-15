import { motion } from 'framer-motion';

const GoodbyeScreen = () => {
  return (
    <motion.div
      className="text-center max-w-2xl mx-auto px-4 min-h-[80vh] flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="text-8xl mb-8"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ✨💖✨
      </motion.div>

      <motion.h1
        className="text-5xl md:text-7xl font-display font-bold text-gradient-magic mb-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Goodbye!
      </motion.h1>

      <motion.p
        className="text-2xl text-cream mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        See you at the party! 🎉
      </motion.p>


      <motion.div
        className="mt-8 text-6xl"
        animate={{ 
          y: [0, -10, 0],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        🎈🎈🎈
      </motion.div>

      {/* Thanks message */}
      <motion.p
        className="mt-12 text-muted-foreground text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Thanks for visiting! Refresh to experience again 💕
      </motion.p>
    </motion.div>
  );
};

export default GoodbyeScreen;
