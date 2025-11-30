import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface SiteFooterProps {
  className?: string;
}

export default function SiteFooter({ className }: SiteFooterProps) {
  // Navigation items - always show all items
  const navigationItems = [
    { label: "עמוד הבית", path: "/" },
    { label: "הכנות אחרונות", path: "/?screen=2" },
    { label: "משימות משולחן העבודה", path: "/task/0" },
    { label: "המסע לפתרון אתגרים", path: "/intro" },
    { label: "סיכום", path: "/summary" }
    ];

  return (
    <footer className={cn("mt-auto py-4 border-t border-primary/10", className)}>
      <div className="container">
        <div className="flex flex-col space-y-2">
          <div className="relative flex items-center justify-center rtl">
            {/* Logo on the right - absolutely positioned */}
            <div className="absolute right-0 flex items-center">
              <img 
                src="/axio_logo.png" 
                alt="Axioma Logo" 
                className="h-14 w-auto"
              />
            </div>
            
            {/* Navigation links - centered */}
            <div className="flex gap-6 text-sm">
              {navigationItems.map((item, index) => (
                <Link 
                  key={`nav-${index}`}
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
    </footer>
  );
}
