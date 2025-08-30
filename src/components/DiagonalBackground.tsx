import { ReactNode, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import SiteFooter from "./SiteFooter";

interface DiagonalBackgroundProps {
  children: ReactNode;
  primaryColor?: string;
  secondaryColor?: string;
  animate?: boolean;
  backgroundImage?: string;
  useBlobStyle?: boolean;
}

export default function DiagonalBackground({
  children,
  primaryColor = "#FCBF49", // Default yellow color similar to the image
  secondaryColor = "#ffffff",
  animate = true,
  backgroundImage,
  useBlobStyle = false,
}: DiagonalBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      
      // Calculate relative position
      const x = (clientX - left) / width;
      const y = (clientY - top) / height;
      
      // Update CSS variables
      containerRef.current.style.setProperty('--mouse-x', `${x}`);
      containerRef.current.style.setProperty('--mouse-y', `${y}`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [animate]);

  // If we want to use the blob style, we render with the blob background
  if (useBlobStyle) {
    return (
      <div className="relative min-h-screen bg-background">
        {/* Blob 1 - Top Left */}
        <div className="fixed top-0 left-0 w-3/4 h-3/4 bg-gradient-to-r from-incubator-blue to-incubator-purple opacity-30 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-2000 z-0"></div>
        
        {/* Blob 2 - Top Right */}
        <div className="fixed top-0 right-0 w-3/4 h-3/4 bg-gradient-to-l from-incubator-purple to-incubator-pink opacity-30 rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-4000 z-0"></div>
        
        {/* Blob 3 - Bottom */}
        <div className="fixed bottom-0 left-1/2 w-3/4 h-3/4 bg-gradient-to-t from-incubator-purple to-incubator-blue opacity-30 rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2 animate-blob animation-delay-6000 z-0"></div>
        
        {/* Content - Ensure the content is positioned above the blobs with z-10 */}
        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
          <SiteFooter />
        </div>
      </div>
    );
  }

  // Otherwise, use the original diagonal background
  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-background"
      style={{ 
        '--primary-color': primaryColor,
        '--secondary-color': secondaryColor,
      } as React.CSSProperties}
    >
      {/* Diagonal Split Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: secondaryColor,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
        }}
      />
      
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: backgroundImage ? `url(${backgroundImage})` : primaryColor,
          backgroundSize: backgroundImage ? 'cover' : 'auto',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          clipPath: "polygon(0 0, 100% 0, 50% 100%, 0 100%)",
          ...(backgroundImage && { opacity: 0.15 })
        }}
      />

      {/* If background image exists, add a colored overlay */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: primaryColor,
            clipPath: "polygon(0 0, 100% 0, 50% 100%, 0 100%)",
            opacity: 0.85
          }}
        />
      )}

      {/* Decorative Elements */}
      <motion.div
        className="absolute left-[10%] top-[20%] w-16 h-16 rotate-12 opacity-70 z-0"
        style={{
          background: `${primaryColor}80`,
          borderRadius: "28% 72% 50% 50% / 44% 46% 54% 56%",
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          rotate: [12, 20, 12],
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity,
          repeatType: "reverse" 
        }}
      />

      <motion.div
        className="absolute left-[20%] top-[30%] w-12 h-12 rotate-45 opacity-70 z-0"
        style={{
          background: `${primaryColor}60`,
          borderRadius: "65% 35% 50% 50% / 57% 30% 70% 43%",
        }}
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
          rotate: [45, 30, 45],
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1
        }}
      />

      <motion.div
        className="absolute left-[30%] top-[10%] w-10 h-10 -rotate-12 opacity-70 z-0"
        style={{
          background: `${primaryColor}70`,
          borderRadius: "42% 58% 50% 50% / 30% 43% 57% 70%",
        }}
        animate={{
          x: [0, 15, 0],
          y: [0, 15, 0],
          rotate: [-12, -20, -12],
        }}
        transition={{ 
          duration: 18, 
          repeat: Infinity,
          repeatType: "reverse",
          delay: 2
        }}
      />
      
      {/* Content container */}
      <div className="relative z-10 min-h-screen">
        {children}
      </div>
    </div>
  );
}
