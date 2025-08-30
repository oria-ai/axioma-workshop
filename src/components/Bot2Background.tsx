
import { ReactNode } from "react";
import SiteFooter from "./SiteFooter";

interface Bot2BackgroundProps {
  children: ReactNode;
  className?: string;
}

export default function Bot2Background({ children, className = "" }: Bot2BackgroundProps) {
  return (
    <div className={`min-h-screen flex flex-col relative overflow-hidden ${className}`}>
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/g.jpg" 
          alt="Background" 
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      
      {/* Blob 1 - Top Left */}
      <div className="absolute top-0 left-0 w-3/4 h-3/4 bg-gradient-to-r from-incubator-blue to-incubator-purple opacity-30 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-2000 z-10"></div>
      
      {/* Blob 2 - Top Right */}
      <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-gradient-to-l from-incubator-purple to-incubator-pink opacity-30 rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-4000 z-10"></div>
      
      {/* Blob 3 - Bottom */}
      <div className="absolute bottom-0 left-1/2 w-3/4 h-3/4 bg-gradient-to-t from-incubator-purple to-incubator-blue opacity-30 rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2 animate-blob animation-delay-6000 z-10"></div>
      
      {/* Content - using flex-grow to allow content to expand */}
      <div className="relative flex-grow flex flex-col z-20 w-full">
        {children}
      </div>
      
      {/* Footer */}
      <div className="relative z-20 mt-auto">
        <SiteFooter />
      </div>
    </div>
  );
} 
