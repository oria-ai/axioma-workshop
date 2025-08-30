
import { ReactNode } from "react";
import SiteFooter from "./SiteFooter";

interface WelcomeBackgroundProps {
  children: ReactNode;
  className?: string;
  backgroundColor?: string;
  imageOpacity?: number;
  imageBrightness?: number;
  patternOpacity?: number;
}

export default function WelcomeBackground({ 
  children, 
  className = "", 
  backgroundColor = "#b4fffd",
  imageOpacity = 0.5,
  imageBrightness = 140,
  patternOpacity = 0.1
}: WelcomeBackgroundProps) {
  return (
    <div className={`min-h-screen flex flex-col relative overflow-hidden ${className}`}>
      {/* Solid background color first */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundColor, // Using the prop
        }}
      ></div>

      {/* Background image with half_light.jpg - brighter */}
      <div 
        className="absolute inset-0 z-1"
        style={{
          backgroundImage: "url('/half_light.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: imageOpacity, // Using the prop
          filter: `brightness(${imageBrightness}%)`, // Using the prop
        }}
      ></div>
      
      {/* Subtle pattern overlay */}
      <div 
        className="absolute inset-0 z-2"
        style={{
          backgroundImage: "radial-gradient(circle at 25px 25px, rgba(255,255,255,0.2) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(255,255,255,0.2) 2%, transparent 0%)",
          backgroundSize: "100px 100px",
          opacity: patternOpacity, // Using the prop
        }}
      ></div>
      
      {/* Content - using flex-grow to allow content to expand */}
      <div className="relative z-10 flex-grow flex flex-col">
        {children}
      </div>
      
      {/* Footer */}
      <div className="relative z-10 mt-auto">
        <SiteFooter />
      </div>
    </div>
  );
} 
