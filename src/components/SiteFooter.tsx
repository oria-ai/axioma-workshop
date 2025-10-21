import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface SiteFooterProps {
  className?: string;
}

export default function SiteFooter({ className }: SiteFooterProps) {
  // Task-related timeline items
  const taskItems = [
    { label: "ראשי", path: "/" },
    { label: "1 - עיבוד טקסט", path: "/task/1" },
    { label: "2 - תמונה קבוצתית", path: "/task/2" },
    { label: "3 - ברכה לחג", path: "/task/3" },
    { label: "4 - יצירת משחק", path: "/task/4" },
    { label: "5 - חשיבה ביקורתית", path: "/task/5" }
  ];

  // Workshop-related timeline items
  const workshopItems = [
    { label: "המסע - פתיחה", path: "/intro" },
    { label: "המסע - שלבים", path: "/workshop" },
    { label: "אתגרים", path: "/challenge" },
    { label: "ניתוח הבעיה", path: "/process" },
    { label: "פריצת גבולות", path: "/process?bot=creativity" },
    { label: "ניסויים וקסמים", path: "/process?bot=decision" },
    { label: "סיפורים קצרים", path: "/process?bot=refinement" },
    { label: "סיכום", path: "/summary" }
  ];

  return (
    <footer className={cn("mt-auto py-6 border-t border-primary/10", className)}>
      <div className="container">
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between rtl">
            {/* Logo on the left */}
            <div className="flex items-center">
              <img 
                src="/axio_logo.png" 
                alt="Axioma Logo" 
                className="h-16 w-auto"
              />
            </div>
            
            {/* Timeline container - centered */}
            <div className="flex flex-col gap-3 z-10 flex-1">
              {/* Tasks timeline - centered */}
              <div className="flex gap-4 text-sm justify-center">
                {taskItems.map((item, index) => (
                  <Link 
                    key={`task-${index}`}
                    to={item.path}
                    className="text-muted-foreground cursor-pointer hover:text-primary hover:underline transition-colors active:text-primary-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              {/* Workshop timeline - centered */}
              <div className="flex gap-4 text-sm justify-center">
                {workshopItems.map((item, index) => (
                  <Link 
                    key={`workshop-${index}`}
                    to={item.path}
                    className="text-muted-foreground cursor-pointer hover:text-primary hover:underline transition-colors active:text-primary-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
