
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import BlobBackground from "@/components/BlobBackground";
import AnimatedButton from "@/components/AnimatedButton";

export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <BlobBackground>
      <div className="min-h-screen flex items-center justify-center rtl px-4">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <h1 className="text-6xl font-bold mb-4 text-primary">404</h1>
          <p className="text-xl text-muted-foreground mb-8">אופס! העמוד לא נמצא</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <AnimatedButton
              onClick={() => navigate(-1)}
              icon={<ArrowLeft size={18} />}
              iconPosition="right"
            >
              חזרה לעמוד הקודם
            </AnimatedButton>
            
            <AnimatedButton
              variant="secondary"
              onClick={() => navigate("/")}
              icon={<Home size={18} />}
            >
              חזרה לדף הבית
            </AnimatedButton>
          </div>
        </div>
      </div>
    </BlobBackground>
  );
}
