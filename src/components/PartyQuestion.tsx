import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';

interface PartyQuestionProps {
  onAccept: () => void;
}

const PartyQuestion = ({ onAccept }: PartyQuestionProps) => {
  const [neverButtonPos, setNeverButtonPos] = useState({ x: 0, y: 0 });
  const [escapeCount, setEscapeCount] = useState(0);
  const [showLaugh, setShowLaugh] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const neverButtonRef = useRef<HTMLButtonElement>(null);

  const getRandomPosition = useCallback(() => {
    if (!containerRef.current) return { x: 0, y: 0 };
    
    const container = containerRef.current.getBoundingClientRect();
    const buttonWidth = 120;
    const buttonHeight = 50;
    const padding = 20;
    
    const maxX = container.width - buttonWidth - padding * 2;
    const maxY = container.height - buttonHeight - padding * 2;
    
    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;
    
    return { x: newX, y: newY };
  }, []);

  const handleNeverHover = useCallback(() => {
    setEscapeCount(prev => {
      const newCount = prev + 1;
      if (newCount > 2) {
        setShowLaugh(true);
        setTimeout(() => setShowLaugh(false), 1000);
      }
      return newCount;
    });
    setNeverButtonPos(getRandomPosition());
  }, [getRandomPosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!neverButtonRef.current || !containerRef.current) return;
    
    const button = neverButtonRef.current.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    const buttonCenterX = button.left + button.width / 2;
    const buttonCenterY = button.top + button.height / 2;
    
    const distance = Math.sqrt(
      Math.pow(mouseX - buttonCenterX, 2) + 
      Math.pow(mouseY - buttonCenterY, 2)
    );
    
    // If mouse is within 80px of the button, run away!
    if (distance < 80) {
      handleNeverHover();
    }
  }, [handleNeverHover]);

  return (
    <motion.div
      ref={containerRef}
      className="text-center max-w-2xl mx-auto px-4 min-h-[60vh] flex flex-col items-center justify-center relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      onMouseMove={handleMouseMove}
    >
      <motion.h2
        className="text-4xl md:text-6xl font-display font-bold text-gradient-magic mb-4"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        When will you be giving me a party? 🎉
      </motion.h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 relative w-full min-h-[200px] mt-8">
        {/* Tomorrow Button - stays in place */}
        <motion.button
          onClick={onAccept}
          className="px-10 py-5 bg-gradient-to-r from-gold to-gold-light text-primary-foreground font-bold text-xl rounded-full glow-gold relative z-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Tomorrow! 🎊
        </motion.button>

        {/* Never Button - runs away */}
        <motion.button
          ref={neverButtonRef}
          className="px-10 py-5 bg-muted text-muted-foreground font-bold text-xl rounded-full border-2 border-border relative z-10"
          initial={{ opacity: 0, x: 50 }}
          animate={{ 
            opacity: 1, 
            x: neverButtonPos.x,
            y: neverButtonPos.y,
          }}
          transition={{ 
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          onMouseEnter={handleNeverHover}
          style={{
            cursor: 'not-allowed'
          }}
        >
          Never 😈
        </motion.button>

        {/* Laughing emoji that appears after 2+ escape attempts */}
        <AnimatePresence>
          {showLaugh && (
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 top-[70%] pointer-events-none z-20"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className="text-5xl">😂</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default PartyQuestion;
