import { motion } from 'framer-motion';

interface BirthdayWishProps {
  onGetGift: () => void;
  showGiftButton: boolean;
}

const BirthdayWish = ({ onGetGift, showGiftButton }: BirthdayWishProps) => {
  return (
    <motion.div
      className="text-center max-w-2xl mx-auto px-4"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Birthday Heading */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h1 className="text-5xl md:text-7xl font-display font-bold text-gradient-magic mb-4">
          🎂 Happy Birthday! 🎂
        </h1>
        <motion.div
          className="text-4xl my-4"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5, repeat: 3 }}
        >
          🎉🎊🎈🎁🎊🎉
        </motion.div>
      </motion.div>

      {/* Shayri */}
      <motion.div
        className="mt-8 p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-gold/30 glow-gold"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <p className="text-lg md:text-xl font-display text-cream italic leading-relaxed">
          "Teri muskaan se roshan ho har ek subah,
          <br />
          Teri baaton mein chhupi ho zindagi ki har wajah.
          <br />
          Khushiyan tere kadmon mein khud chal ke aayein,
          <br />
          Har sapna tera poora ho, jo tu dil se chahein.
          <br />
          Ye din laaye tere liye khushiyon ka silsila,
          <br />
          Har pal ho khaas, har lamha ho pyara sa.
          <br />
          <span className="text-gold not-italic">🎂 Happy Birthday to you ✨</span>
          <br />
          Hamesha khush rehna, bas yahi hai meri dua 🤍"
        </p>
      </motion.div>

      {/* Get Gift Button */}
      {showGiftButton && (
        <motion.button
          onClick={onGetGift}
          className="mt-10 px-10 py-5 bg-gradient-to-r from-rose to-secondary text-secondary-foreground font-bold text-xl rounded-full glow-rose relative overflow-hidden group"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 200,
            damping: 10,
            delay: 2
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 flex items-center gap-3">
            <motion.span
              animate={{ rotate: [0, -20, 20, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            >
              🎁
            </motion.span>
            <span>Get Your Gift!</span>
            <motion.span
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            >
              🎁
            </motion.span>
          </span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-cream/20 to-transparent"
            animate={{ x: [-200, 200] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
          />
        </motion.button>
      )}
    </motion.div>
  );
};

export default BirthdayWish;
