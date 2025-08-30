
import { useState, useEffect } from "react";
import { X, Play, ChevronRight, ChevronLeft } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface GuidedTour {
  id: number;
  title: string;
  description: string;
  videoSrc: string;
}

export function VideoGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);
  
  // Check if it's the first visit
  useEffect(() => {
    const hasSeenGuide = localStorage.getItem("hasSeenVideoGuide");
    if (!hasSeenGuide) {
      setIsOpen(true);
      localStorage.setItem("hasSeenVideoGuide", "true");
    }
  }, []);

  // Tour videos data
  const guidedTours: GuidedTour[] = [
    {
      id: 1,
      title: "ברוך הבא לחממת הרעיונות",
      description: "מדריך קצר שיעזור לך להכיר את המערכת ולהתחיל להשתמש בה.",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with your actual video URL
    },
    {
      id: 2,
      title: "הגדרת האתגר",
      description: "איך להגדיר את האתגר שלך בצורה אפקטיבית.",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with your actual video URL
    },
    {
      id: 3,
      title: "עבודה עם הסוכנים",
      description: "כיצד לעבוד עם הסוכנים השונים כדי לפתח את הרעיון שלך.",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with your actual video URL
    },
    {
      id: 4,
      title: "סיכום וייצוא",
      description: "כיצד לסכם את התהליך ולייצא את התוצרים.",
      videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with your actual video URL
    },
  ];

  const handleNext = () => {
    if (currentVideo < guidedTours.length - 1) {
      setCurrentVideo(currentVideo + 1);
    } else {
      setIsOpen(false);
    }
  };

  const handlePrevious = () => {
    if (currentVideo > 0) {
      setCurrentVideo(currentVideo - 1);
    }
  };

  const resetGuide = () => {
    localStorage.removeItem("hasSeenVideoGuide");
    window.location.reload();
  };

  return (
    <>
      {/* Button to open the video guide manually */}
      <Button
        variant="outline"
        size="sm"
        className="fixed left-4 bottom-4 z-50 gap-1 rtl"
        onClick={() => setIsOpen(true)}
      >
        <Play size={16} />
        מדריך וידאו
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[900px] rtl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{guidedTours[currentVideo].title}</DialogTitle>
            <DialogDescription>
              {guidedTours[currentVideo].description}
            </DialogDescription>
          </DialogHeader>

          <div className="relative aspect-video overflow-hidden rounded-md">
            <iframe
              src={guidedTours[currentVideo].videoSrc}
              className="w-full h-full"
              title="Video Guide"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <DialogFooter className="flex justify-between items-center flex-row-reverse">
            <div className="flex gap-2">
              {currentVideo > 0 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  className="gap-1"
                >
                  <ChevronRight size={16} />
                  הקודם
                </Button>
              )}
              
              <Button onClick={handleNext} className="gap-1">
                {currentVideo < guidedTours.length - 1 ? "הבא" : "סיום"}
                {currentVideo < guidedTours.length - 1 && <ChevronLeft size={16} />}
              </Button>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={resetGuide}
              className="text-xs text-muted-foreground"
            >
              הפעל מדריך בכניסה הבאה
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default VideoGuide;
