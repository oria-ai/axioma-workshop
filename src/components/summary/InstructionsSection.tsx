import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

// Add SealQuestionIcon component
const SealQuestionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="m23.158,9.879h0l-2.158-2.158v-1.721c0-1.654-1.346-3-3-3h-1.721l-2.157-2.157c-1.134-1.133-3.11-1.133-4.243,0l-2.158,2.157h-1.721c-1.654,0-3,1.346-3,3v1.721l-2.158,2.158c-1.168,1.17-1.168,3.072,0,4.242l2.158,2.158v1.721c0,1.654,1.346,3,3,3h1.721l2.157,2.157c.567.566,1.32.879,2.122.879s1.555-.312,2.121-.879l2.158-2.157h1.721c1.654,0,3-1.346,3-3v-1.721l2.158-2.158c1.168-1.17,1.168-3.072,0-4.242Zm-1.415,2.828l-2.451,2.451c-.188.188-.293.441-.293.707v2.135c0,.552-.449,1-1,1h-2.135c-.265,0-.52.105-.707.293l-2.451,2.45c-.377.379-1.036.379-1.414,0l-2.451-2.45c-.188-.188-.442-.293-.707-.293h-2.135c-.551,0-1-.448-1-1v-2.135c0-.266-.105-.52-.293-.707l-2.45-2.451c-.39-.39-.39-1.024,0-1.414l2.451-2.451c.188-.188.293-.441.293-.707v-2.135c0-.552.449-1,1-1h2.135c.265,0,.52-.105.707-.293l2.451-2.45c.377-.379,1.036-.379,1.414,0l2.451,2.45c.188.188.442.293.707.293h2.135c.551,0,1,.448,1,1v2.135c0,.266.105.52.293.707l2.45,2.451c.39.39.39,1.024,0,1.414Zm-6.791-3.242c.223,1.272-.382,2.543-1.506,3.164-.188.103-.447.563-.447.876v.495c0,.553-.448,1-1,1s-1-.447-1-1v-.495c0-1.033.637-2.163,1.481-2.628.29-.159.595-.535.502-1.066-.069-.392-.402-.725-.793-.793-.306-.057-.602.021-.832.216-.228.19-.358.47-.358.767,0,.553-.448,1-1,1s-1-.447-1-1c0-.889.391-1.727,1.072-2.299.68-.572,1.578-.814,2.463-.653,1.209.211,2.204,1.205,2.417,2.417Zm-1.453,8.035c0,.828-.672,1.5-1.5,1.5s-1.5-.672-1.5-1.5.672-1.5,1.5-1.5,1.5.672,1.5,1.5Z"/>
  </svg>
);

const InstructionItem = ({ 
  number, 
  color, 
  content, 
  onClick,
  icon
}: { 
  number: number, 
  color: string, 
  content: React.ReactNode,
  onClick?: () => void,
  icon?: React.ReactNode
}) => (
  <div 
    className={`flex items-start gap-3 ${onClick ? 'cursor-pointer transition-colors' : ''}`}
    onClick={onClick}
  >
    <div className={`${color} w-6 h-6 rounded-full mt-1 flex-shrink-0 flex items-center justify-center font-bold text-white`}>
      {number}
    </div>
    <div className="flex items-center">
      <p>{content}</p>
      {icon && icon}
    </div>
  </div>
);

export default function InstructionsSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [showGammaDialog, setShowGammaDialog] = useState(false);
  
  return (
    <div className="glass-card bg-accent/5 p-6 mb-6 text-lg">
      <h3 className="text-xl font-bold mb-4 text-center">הנחיות להמשך</h3>
      <div className="space-y-4">
        <InstructionItem 
          number={1}
          color="bg-yellow-500" 
          content={<>
            <span className="font-bold">למטה תמצאו את הפיץ' שלכם.</span> ערכו אותו והכינו אותו לשיפוט.
          </>}
        />
        
        <InstructionItem 
          number={2}
          color="bg-amber-500" 
          content={<> 
            <span className="font-bold">בלחיצת כפתור, תועברו ל</span>
            <span className="font-bold bg-gradient-to-r from-incubator-purple to-incubator-blue text-transparent bg-clip-text">
              GAMMA
            </span>
            <span className="font-bold">,</span> הדביקו את הטקסט בחלון שייפתח.
          </>}
          onClick={() => setShowGammaDialog(true)}
          icon={
            <span
              className="inline-flex items-center align-middle mx-2 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={(e) => {
                e.stopPropagation();
                setShowGammaDialog(true);
              }}
            >
              <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold leading-none">!</span>
            </span>
          }
        />
        
        <InstructionItem 
          number={3}
          color="bg-orange-500" 
          content={<>
            <span className="font-bold">ערכו את המצגת</span> ודייקו אותה.
          </>}
        />
        
        <InstructionItem 
          number={4}
          color="bg-red-500" 
          content={<>
            <span className="font-bold">שמרו את המצגת כPDF</span> על המחשב.
          </>}
          onClick={() => setVideoOpen(true)}
          icon={
            <span
              className="inline-flex items-center align-middle mx-2 bg-primary/10 rounded-full p-1 border border-primary/30 cursor-pointer hover:bg-primary/20 transition-colors transform -translate-y-px"
              onClick={(e) => {
                e.stopPropagation();
                setVideoOpen(true);
              }}
            >
              <SealQuestionIcon />
            </span>
          }
        />
        
        <InstructionItem 
          number={5}
          color="bg-purple-500" 
          content={<>
            <span className="font-bold">ודאו שהפיץ' לשביעות רצונכם</span> והגישו אותו לשופט, שיבחר את המנצחים.
          </>}
        />
      </div>
      
      {/* Video Dialog */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="max-w-3xl w-full p-2">
          <div className="aspect-video w-full">
            <video
              src="/video.mp4"
              controls
              autoPlay
              className="w-full h-full object-cover rounded-md"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </DialogContent>
      </Dialog>

      {/* GAMMA Dialog */}
      <Dialog open={showGammaDialog} onOpenChange={setShowGammaDialog}>
        <DialogContent className="w-auto max-w-2xl h-auto p-6 rtl bg-background/95 backdrop-blur-sm border-primary/20 shadow-xl mx-auto">
          <div className="flex flex-col items-center w-full">
            <h3 className="text-3xl font-bold my-4 text-center bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text">
              GAMMA
            </h3>
            <div className="glass-card p-6 bg-white/80 backdrop-blur-md border border-primary/10 shadow-lg rounded-xl w-full">
              <p className="text-xl leading-relaxed mb-6 text-right">
                <span className="bg-gradient-to-r from-incubator-blue via-incubator-purple to-incubator-pink inline-block text-transparent bg-clip-text font-bold">GAMMA</span> הוא כלי AI מתקדם ליצירת מצגות מקצועיות. פשוט הדביקו את הטקסט שלכם והכלי ייצור עבורכם מצגת מוכנה עם עיצוב מקצועי, גרפיקה מתאימה ופריסה אופטימלית.
              </p>
              <p className="font-bold text-xl mb-4 text-right">היתרונות של GAMMA:</p>
              <ul className="list-disc pr-6 space-y-3 mb-2">
                <li>יצירת מצגות מקצועיות תוך דקות</li>
                <li>עיצוב אוטומטי ומותאם לתוכן</li>
                <li>גרפיקה ואייקונים רלוונטיים</li>
                <li>פורמטים שונים לייצוא (PDF, PowerPoint)</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
