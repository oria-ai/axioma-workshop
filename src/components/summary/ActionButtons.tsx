import React, { useState } from "react";
import { Download, Copy, Check, Upload } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import { toast } from "sonner";

interface ActionButtonsProps {
  onDownload: () => void;
  onUploadClick: () => void;
  getSummaryText: () => string;
}

export default function ActionButtons({ onDownload, onUploadClick, getSummaryText }: ActionButtonsProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyClick = () => {
    navigator.clipboard.writeText(getSummaryText())
      .then(() => {
        setIsCopied(true);
        toast.success("הטקסט הועתק ללוח!");
        setTimeout(() => {
          setIsCopied(false);
        }, 1500);
      })
      .catch(() => toast.error("אירעה שגיאה בהעתקה"));
  };

  const handleGammaClick = () => {
    // Open Gamma link in a new tab
    window.open("https://gamma.app/create/paste", "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <AnimatedButton
          variant="primary"
          onClick={onDownload}
          icon={<Download size={18} />}
          className="w-full"
        >
          הורד סיכום
        </AnimatedButton>
        
        <AnimatedButton
          variant="accent"
          onClick={handleCopyClick}
          icon={isCopied ? <Check size={18} /> : <Copy size={18} />}
          className="w-full"
        >
          {isCopied ? "הועתק!" : "העתק"}
        </AnimatedButton>
      </div>

      <AnimatedButton
        variant="primary"
        onClick={handleGammaClick}
        className="w-full bg-purple-600 hover:bg-purple-700"
      >
        קח אותי לגאמה
      </AnimatedButton>

      <AnimatedButton
        variant="primary"
        onClick={onUploadClick}
        className="w-full"
      >
        להגשת הפתרון
      </AnimatedButton>
    </div>
  );
}
