import { motion } from 'framer-motion';

interface GiftBoxProps {
  isOpen: boolean;
  onOpen: () => void;
}

const GiftBox = ({ isOpen, onOpen }: GiftBoxProps) => {
  return (
    <div className="relative w-64 h-64 flex flex-col items-center">
      {/* Gift Box Container */}
      <motion.div
        className="relative w-48 h-48"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.8 }}
      >
        {/* Box Lid */}
        <motion.div
          className="absolute top-0 left-0 w-full h-12 origin-bottom"
          style={{ perspective: 500 }}
          animate={isOpen ? { rotateX: -110, y: -30 } : { rotateX: 0, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="w-full h-full bg-gradient-to-b from-rose to-secondary rounded-t-lg border-4 border-gold shadow-lg relative">
            {/* Ribbon on lid */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-full bg-gold/80" />
            </div>
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <motion.div
                className="relative"
                animate={!isOpen ? { rotate: [0, -5, 5, 0] } : {}}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              >
                {/* Ribbon bow */}
                <div className="w-16 h-8 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-gold border-2 border-gold-light" />
                  <div className="absolute -left-2 w-6 h-4 bg-gold rounded-full -rotate-45" />
                  <div className="absolute -right-2 w-6 h-4 bg-gold rounded-full rotate-45" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Box Body */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-b from-secondary to-rose rounded-b-lg border-4 border-t-0 border-gold shadow-2xl">
          {/* Ribbon on body */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-full bg-gold/80" />
          </div>
          
          {/* Sparkle decorations */}
          <motion.div
            className="absolute top-4 left-4 text-gold text-xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ✨
          </motion.div>
          <motion.div
            className="absolute bottom-4 right-4 text-gold text-xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          >
            ✨
          </motion.div>
        </div>
      </motion.div>

      {/* Open Button */}
      {!isOpen && (
        <motion.button
          onClick={onOpen}
          className="mt-8 px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-primary-foreground font-semibold text-lg rounded-full glow-gold relative overflow-hidden group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            <span>🎁</span>
            <span>Open Me!</span>
            <span>🎁</span>
          </span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-cream/30 to-transparent"
            animate={{ x: [-200, 200] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
          />
        </motion.button>
      )}
    </div>
  );
};

export default GiftBox;
