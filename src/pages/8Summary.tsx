import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import SiteFooter from "@/components/SiteFooter";
import FileUploadDialog from "@/components/summary/FileUploadDialog";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Summary() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isPitchDialogOpen, setIsPitchDialogOpen] = useState(false);
  const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);
  const [pitchContent, setPitchContent] = useState<string>("");
  const [editedPitchContent, setEditedPitchContent] = useState<string>("");
  
  // Load pitch content from localStorage
  useEffect(() => {
    loadPitchContent();
  }, []);

  const loadPitchContent = () => {
    const refinementConclusion = localStorage.getItem("ideaIncubator_refinement_conclusion");
    let content = "";

    try {
      if (refinementConclusion) {
        const parsed = JSON.parse(refinementConclusion);
        content = parsed.content || "";
      }
    } catch (error) {
      console.error("Error parsing refinement conclusion:", error);
    }

    setPitchContent(content || "טרם הושלם תהליך שיפור וחידוד הרעיון.");
  };

  const handleViewPitch = () => {
    setEditedPitchContent(pitchContent);
    setIsPitchDialogOpen(true);
  };

  const handleSavePitch = () => {
    try {
      localStorage.setItem("ideaIncubator_refinement_conclusion", JSON.stringify({
        content: editedPitchContent
      }));
      setPitchContent(editedPitchContent);
      setIsPitchDialogOpen(false);
      toast.success("הפיץ' נשמר בהצלחה!");
    } catch (error) {
      console.error("Error saving pitch:", error);
      toast.error("אירעה שגיאה בשמירת הפיץ'");
    }
  };

  // Auto-save pitch content
  useEffect(() => {
    if (isPitchDialogOpen && editedPitchContent !== pitchContent) {
      const timeoutId = setTimeout(() => {
        try {
          localStorage.setItem("ideaIncubator_refinement_conclusion", JSON.stringify({
            content: editedPitchContent
          }));
          setPitchContent(editedPitchContent);
        } catch (error) {
          console.error("Error auto-saving pitch:", error);
        }
      }, 1000); // Auto-save after 1 second of no typing

      return () => clearTimeout(timeoutId);
    }
  }, [editedPitchContent, pitchContent, isPitchDialogOpen]);

  const handleGammaClick = () => {
    window.open("https://gamma.app", "_blank");
  };

  const handleFileSubmit = (selectedFile: File | null, groupName: string) => {
    if (selectedFile && groupName.trim()) {
      toast.success(`הקובץ ${selectedFile.name} הועלה בהצלחה עבור קבוצת ${groupName}!`);
    } else {
      toast.error("הפתרון נשלח לשיפוט");
    }
  };
  
  return (
    <div 
      className="min-h-screen relative" 
      dir="rtl"
    >
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg2.png')" }}
      />
      
      <div className="relative z-10">
        {/* Header with responsive logos */}
        <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 px-4 md:px-6 py-3 md:py-4 h-[5.5rem]">
          <div className={`flex items-center ${isMobile ? 'justify-between' : 'justify-center relative'} h-full`}>
            {isMobile && (
              <img 
                src="/maarach.png" 
                alt="המערך הדיגיטל הלאומי" 
                className="h-10 w-auto cursor-pointer order-first"
                onClick={() => navigate('/')}
              />
            )}
            
            <h1 className={`${isMobile ? 'text-xl' : 'text-2xl'} font-bold text-gray-700`}>
              יאלה, מסכמים!
            </h1>
            
            {isMobile ? (
              <img 
                src="/isra_ractangle.png" 
                alt="ישראל דיגיטלית" 
                className="h-10 w-auto cursor-pointer"
                onClick={() => navigate('/')}
              />
            ) : (
              <div className="absolute right-0 flex items-center gap-4 h-full">
                <img 
                  src="/maarach.png" 
                  alt="המערך הדיגיטל הלאומי" 
                  className="h-12 w-auto cursor-pointer"
                  onClick={() => navigate('/')}
                />
                <div className="h-8 w-px bg-gray-300" />
                <img 
                  src="/isra_ractangle.png" 
                  alt="ישראל דיגיטלית" 
                  className="h-12 w-auto cursor-pointer"
                  onClick={() => navigate('/')}
                />
              </div>
            )}
          </div>
        </header>

        <div className="flex overflow-x-hidden min-h-[calc(100vh-5.5rem)]">
          <div className="flex-1 p-6 overflow-x-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-grow flex flex-col items-center justify-center"
            >
              {/* Title and Text Section */}
              <div className="text-right mb-8 max-w-6xl w-full">
                <h1 className="text-3xl md:text-4xl font-bold mb-4 text-[#192846]">
                  יאלה, מסכמים!
                </h1>
                <p className="text-lg leading-relaxed mb-4 text-[#192846]">
                  כל הכבוד, השלמתם את סדנת Design Thinking.
                  <br />
                  ועכשיו נהפוך את הפיץ' למצגת מדהימה!
                </p>
                <p className="text-lg font-bold text-[#192846]">
                  אז מה כעת?
                </p>
              </div>

              {/* 4 Cards Section */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl w-full mb-8">
                {/* Card 1: Peach - Green/Teal gradient */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative rounded-2xl p-6 text-white overflow-hidden flex flex-col"
                  style={{
                    background: 'linear-gradient(180deg, #49B78A 0%, #36AEAF 100%)',
                    borderRadius: '18px'
                  }}
                >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <img 
                      src="/peach.svg" 
                      alt="Peach icon" 
                      className="w-6 h-6"
                    />
                  </div>
                  
                  <div className="relative z-10 pt-12 flex-1 flex flex-col">
                    <p className="text-base leading-relaxed text-right mb-4 flex-1">
                      <span className="font-bold">בלחיצה על הכפתור תוכלו למצוא את הפיץ' שלכם! </span>
                      ערכו אותו והכינו אותו לקראת שלב השיפוט
                    </p>
                    <button
                      onClick={handleViewPitch}
                      className="bg-white text-gray-800 hover:bg-gray-100 rounded-lg px-6 py-2 font-bold transition-all w-full mt-auto"
                    >
                      לצפייה בפיץ'
                    </button>
                  </div>
                </motion.div>

                {/* Card 2: Gamma - Purple gradient */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative rounded-2xl p-6 text-white overflow-hidden flex flex-col"
                  style={{
                    background: 'linear-gradient(180deg, #5857E1 0%, #3E74D4 100%)',
                    borderRadius: '18px'
                  }}
                >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <img 
                      src="/gamma.svg" 
                      alt="Gamma icon" 
                      className="w-6 h-6"
                    />
                  </div>
                  
                  <div className="relative z-10 pt-12 flex-1 flex flex-col">
                    <p className="text-base leading-relaxed text-right mb-4 flex-1">
                      <span className="font-bold">בלחיצה על הכפתור, תועברו לפלטפורמת GAMMA. </span>
                      הדביקו את הטקסט בחלון שייפתח
                    </p>
                    <button
                      onClick={handleGammaClick}
                      className="bg-white text-gray-800 hover:bg-gray-100 rounded-lg px-6 py-2 font-bold transition-all w-full mt-auto"
                    >
                      קח אותי ל-GAMMA
                    </button>
                  </div>
                </motion.div>

                {/* Card 3: Edit - Blue gradient */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative rounded-2xl p-6 text-white overflow-hidden flex flex-col"
                  style={{
                    background: 'linear-gradient(180deg, #27A9E1 0%, #2191C2 100%)',
                    borderRadius: '18px'
                  }}
                >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <img 
                      src="/edit.svg" 
                      alt="Edit icon" 
                      className="w-6 h-6"
                    />
                  </div>
                  
                  <div className="relative z-10 pt-12 flex-1">
                    <p className="text-base leading-relaxed text-right font-bold">
                      כעת, ערכו את המצגת ודייקו אותה.
                    </p>
                  </div>
                </motion.div>

                {/* Card 4: PDF - Light Green/Orange gradient */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="relative rounded-2xl p-6 text-white overflow-hidden flex flex-col"
                  style={{
                    background: 'linear-gradient(180deg, #D3D82F 0%, #90C042 100%)',
                    borderRadius: '18px'
                  }}
                >
                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <img 
                      src="/pdf.svg" 
                      alt="PDF icon" 
                      className="w-6 h-6"
                    />
                  </div>
                  
                  <div className="relative z-10 pt-12 flex-1 flex flex-col">
                    <p className="text-base leading-relaxed text-right mb-4 flex-1">
                      לסיום, שמרו את המצגת <span className="font-bold">כמסמך בפורמט PDF</span> על גבי המחשב
                    </p>
                    <button
                      onClick={() => setIsVideoDialogOpen(true)}
                      className="bg-white text-gray-800 hover:bg-gray-100 rounded-lg px-6 py-2 font-bold transition-all w-full mt-auto"
                    >
                      איך שומרים pdf
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Final Text and Submission Button */}
              <div className="text-right max-w-6xl w-full mb-8">
                <p className="text-lg leading-relaxed mb-4 text-[#192846]">
                  והכי חשוב,
                  <br />
                  <span className="font-bold">ודאו שהפיץ' לשביעות רצונכם והגישו אותו לשלב השיפוט!</span>
                </p>
                <button
                  onClick={() => setIsUploadDialogOpen(true)}
                  className="bg-white text-gray-800 hover:bg-gray-100 rounded-xl px-8 py-3 text-lg font-bold shadow-md transition-all hover:scale-105"
                >
                  זהו, מוכן להגשה!
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <SiteFooter />
      </div>

      {/* Pitch Edit Dialog */}
      <Dialog open={isPitchDialogOpen} onOpenChange={setIsPitchDialogOpen}>
        <DialogContent className="sm:max-w-3xl rtl flex flex-col max-h-[90vh]">
          <DialogTitle className="text-2xl font-bold mb-4">הפיץ' שלכם</DialogTitle>
          <div className="flex-1 overflow-hidden">
            <Textarea
              value={editedPitchContent}
              onChange={(e) => setEditedPitchContent(e.target.value)}
              className="h-[500px] text-lg resize-none"
              placeholder="הזן את הפיץ' כאן..."
            />
          </div>
          <div className="flex justify-end gap-3 mt-4 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setIsPitchDialogOpen(false)}
            >
              סגור
            </Button>
            <Button onClick={handleSavePitch}>
              שמירה
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Guide Dialog */}
      <Dialog open={isVideoDialogOpen} onOpenChange={setIsVideoDialogOpen}>
        <DialogContent className="sm:max-w-4xl rtl">
          <DialogTitle className="text-2xl font-bold mb-4">איך שומרים PDF</DialogTitle>
          <div className="w-full">
            <video 
              controls 
              className="w-full rounded-lg"
              src="/video.mp4"
            >
              הדפדפן שלך אינו תומך בתגית וידאו.
            </video>
          </div>
        </DialogContent>
      </Dialog>

      {/* File Upload Dialog */}
        <FileUploadDialog 
          isOpen={isUploadDialogOpen}
          onOpenChange={setIsUploadDialogOpen}
          onSubmit={handleFileSubmit}
        />
      </div>
  );
}
