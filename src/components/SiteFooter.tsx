import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface SiteFooterProps {
  className?: string;
}

export default function SiteFooter({ className }: SiteFooterProps) {
  // Minimized navigation items
  const navigationItems = [
    { label: "עמוד הבית", path: "/" },
    { label: "משימות משולחן העבודה", path: "/task/1" },
    { label: "המסע לפתרון אתגרים", path: "/intro" },
    { label: "סיכום", path: "/summary" }
  ];

  return (
    <footer className={cn("mt-auto py-3 border-t border-primary/10", className)}>
      <div className="container">
        <div className="flex flex-col space-y-2">
          <div className="flex items-center justify-between rtl">
            {/* Logo on the left */}
            <div className="flex items-center">
              <img 
                src="/axio_logo.png" 
                alt="Axioma Logo" 
                className="h-12 w-auto"
              />
            </div>
            
            {/* Navigation links - centered */}
            <div className="flex gap-6 text-sm justify-center flex-1">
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
