
import { ReactNode } from "react";
import SiteFooter from "./SiteFooter";

interface ImageBackgroundProps {
  children: ReactNode;
  className?: string;
}

export default function ImageBackground({ children, className = "" }: ImageBackgroundProps) {
  return (
    <div className={`min-h-screen flex flex-col relative overflow-hidden ${className}`}>
      {/* Solid background color first */}
      <div
        className="absolute inset-0 z-0 bg-[#b4ffff]"
      ></div>
      
      {/* Background image with solid appearance */}
      <div
        className="absolute inset-0 z-[1] bg-[url('/g.jpg')] bg-cover bg-center bg-no-repeat opacity-70 brightness-[1.2]"
      ></div>
      
      {/* Content - using flex-grow to allow content to expand */}
      <div className="relative z-10 flex-grow flex flex-col">
        {children}
      </div>
      
      {/* Footer - using mt-auto to push to bottom */}
      <div className="relative z-10 mt-auto">
        <SiteFooter />
      </div>
    </div>
  );
} 
