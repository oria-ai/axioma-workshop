import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

interface CardData {
  icon: string;
  iconAlt?: string;
  title?: string;
  content: string | React.ReactNode;
}

interface TwoCardsLayoutProps {
  headerText?: string;
  headerTitle?: string;
  card1: CardData;
  card2: CardData;
  buttonText: string;
  onButtonClick: () => void;
  showButtonOnMobile?: boolean;
  showButtonOnDesktop?: boolean;
  card1Gradient?: string;
  card2Gradient?: string;
}

export default function TwoCardsLayout({
  headerText,
  headerTitle,
  card1,
  card2,
  buttonText,
  onButtonClick,
  showButtonOnMobile = true,
  showButtonOnDesktop = false,
  card1Gradient = "linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)",
  card2Gradient = "linear-gradient(180deg, #49B78A 0%, #36AEAF 100%)",
}: TwoCardsLayoutProps) {
  const isMobile = useIsMobile();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex-grow flex flex-col items-center justify-center"
    >
      {/* Header Text Section - Optional */}
      {(headerText || headerTitle) && (
        <div className={`flex ${isMobile ? 'flex-col items-center' : 'items-start justify-center gap-10'} mb-10 max-w-5xl mx-auto`}>
          <div className="text-right max-w-xl">
            {headerTitle && (
              <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#192846' }}>
                {headerTitle}
              </h1>
            )}
            {headerText && (
              <p className={`${headerTitle ? 'text-lg' : 'text-xl md:text-2xl'} leading-relaxed font-semibold`} style={{ color: '#192846' }}>
                {headerText}
              </p>
            )}
          </div>

          {/* Call-to-Action Button - Hidden on mobile by default */}
          {!isMobile && showButtonOnDesktop && (
            <button
              onClick={onButtonClick}
              className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all hover:scale-105 flex-shrink-0 mt-28 h-10 w-60"
            >
              {buttonText}
            </button>
          )}
        </div>
      )}

      {/* Two Cards Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-2xl p-6 text-white overflow-hidden"
          style={{
            background: card1Gradient,
            borderRadius: '18px'
          }}
        >
          {/* Icon */}
          <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <img 
              src={card1.icon} 
              alt={card1.iconAlt || "Card icon"} 
              className="w-5 h-5"
            />
          </div>
          
          <div className="relative z-10 pt-12">
            {card1.title ? (
              <div>
                <h2 className="text-xl font-bold mb-3 text-right">
                  {card1.title}
                </h2>
                <div className="text-base leading-relaxed text-right">
                  {typeof card1.content === 'string' ? (
                    <p>{card1.content}</p>
                  ) : (
                    card1.content
                  )}
                </div>
              </div>
            ) : (
              <div className="text-base leading-relaxed text-right">
                {typeof card1.content === 'string' ? (
                  <p>{card1.content}</p>
                ) : (
                  card1.content
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative rounded-2xl p-6 text-white overflow-hidden"
          style={{
            background: card2Gradient,
            borderRadius: '18px'
          }}
        >
          {/* Icon */}
          <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <img 
              src={card2.icon} 
              alt={card2.iconAlt || "Card icon"} 
              className="w-5 h-5"
            />
          </div>
          
          <div className="relative z-10 pt-12">
            {card2.title ? (
              <div>
                <h2 className="text-xl font-bold mb-3 text-right">
                  {card2.title}
                </h2>
                <div className="text-base leading-relaxed text-right">
                  {typeof card2.content === 'string' ? (
                    <p>{card2.content}</p>
                  ) : (
                    card2.content
                  )}
                </div>
              </div>
            ) : (
              <div className="text-base leading-relaxed text-right">
                {typeof card2.content === 'string' ? (
                  <p>{card2.content}</p>
                ) : (
                  card2.content
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Center Button Below Cards */}
      {(showButtonOnMobile || !isMobile) && (
        <div className="flex justify-center mt-10">
          <motion.button
            onClick={onButtonClick}
            className="bg-white text-black hover:bg-gray-100 rounded-xl text-lg font-bold shadow-md transition-all hover:scale-105 h-10 w-60"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {buttonText}
          </motion.button>
        </div>
      )}
    </motion.div>
  );
}

