import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StarBackground from '@/components/StarBackground';
import Confetti from '@/components/Confetti';
import GiftBox from '@/components/GiftBox';
import BirthdayWish from '@/components/BirthdayWish';
import GiftReveal from '@/components/GiftReveal';
import PartyQuestion from '@/components/PartyQuestion';
import SuccessMessage from '@/components/SuccessMessage';
import GoodbyeScreen from '@/components/GoodbyeScreen';

type Stage = 
  | 'giftBox' 
  | 'birthdayWish' 
  | 'giftReveal' 
  | 'partyQuestion' 
  | 'successMessage' 
  | 'goodbye';

const Index = () => {
  const [stage, setStage] = useState<Stage>('giftBox');
  const [isBoxOpen, setIsBoxOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showGiftButton, setShowGiftButton] = useState(false);

  const handleOpenBox = useCallback(() => {
    setIsBoxOpen(true);
    setShowConfetti(true);
    
    // Transition to birthday wish after box opens
    setTimeout(() => {
      setStage('birthdayWish');
      setShowGiftButton(false);
      // Show gift button after shayri appears
      setTimeout(() => setShowGiftButton(true), 2000);
    }, 1000);
  }, []);

  const handleGetGift = useCallback(() => {
    setShowConfetti(true);
    setStage('giftReveal');
  }, []);

  const handleGiftRevealComplete = useCallback(() => {
    setStage('partyQuestion');
  }, []);

  const handleAcceptParty = useCallback(() => {
    setStage('successMessage');
  }, []);

  const handleGoodbye = useCallback(() => {
    setStage('goodbye');
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <StarBackground />
      
      {showConfetti && <Confetti />}
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {stage === 'giftBox' && (
            <motion.div
              key="giftBox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <motion.h2
                className="text-3xl md:text-4xl font-display text-cream mb-8 text-center"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                ✨ A Special Surprise Awaits! ✨
              </motion.h2>
              <GiftBox isOpen={isBoxOpen} onOpen={handleOpenBox} />
            </motion.div>
          )}

          {stage === 'birthdayWish' && (
            <motion.div
              key="birthdayWish"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <BirthdayWish 
                onGetGift={handleGetGift} 
                showGiftButton={showGiftButton}
              />
            </motion.div>
          )}

          {stage === 'giftReveal' && (
            <motion.div
              key="giftReveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GiftReveal onComplete={handleGiftRevealComplete} />
            </motion.div>
          )}

          {stage === 'partyQuestion' && (
            <motion.div
              key="partyQuestion"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PartyQuestion onAccept={handleAcceptParty} />
            </motion.div>
          )}

          {stage === 'successMessage' && (
            <motion.div
              key="successMessage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SuccessMessage onComplete={handleGoodbye} />
            </motion.div>
          )}

          {stage === 'goodbye' && (
            <motion.div
              key="goodbye"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <GoodbyeScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
