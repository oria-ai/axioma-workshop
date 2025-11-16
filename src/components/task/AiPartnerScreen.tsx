import AnimatedButton from "@/components/AnimatedButton";
import { ArrowLeft } from "lucide-react";

interface AiPartnerScreenProps {
  onContinue: () => void;
  nextButtonText: string;
}

export default function AiPartnerScreen({ onContinue, nextButtonText }: AiPartnerScreenProps) {
  return (
    <div className="px-4 max-w-4xl ml-auto mr-6">
      <div className="flex flex-col items-center justify-center space-y-12 max-w-4xl mx-auto pt-2 pb-10">
        {/* Header Text */}
        <div className="text-right">
          <p className="text-sm md:text-base leading-relaxed font-semibold" style={{ color: '#192846' }}>
            שלום לכולם! אנו מתחילים משימה שבה סוכן ה-AI הופך לשותף שלנו: המטרה היא למנף את הניסיון של כולנו כדי לאתר את החיבורים המקצועיים שיקדמו באופן משמעותי את דרכו של כל אחד מאיתנו. בין אם אנחנו מכירים כבר ובין אם לאו – בואו נתמקד במציאת הפוטנציאל הקבוצתי והאישי הטמון כאן.
          </p>
        </div>

        {/* Dual Instructions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch gap-6 w-full">
          {/* First Instruction */}
          <div className="flex flex-col items-center justify-between gap-5 h-full min-h-[300px]">
            <p className="text-xs md:text-sm font-semibold text-right leading-relaxed" style={{ color: '#192846' }}>
              1. סרקו את ה QR, כתבו לסוכן "שלום" בשורת הפתיחה והתחילו לעבוד עימו.
            </p>
            <img 
              src="/qr1.png" 
              alt="קוד QR ליצירת קשר עם הסוכן" 
              className="w-48 md:w-56 max-w-full rounded-2xl"
            />
          </div>

          {/* Second Instruction */}
          <div className="flex flex-col items-center justify-between gap-5 h-full min-h-[300px]">
            <p className="text-xs md:text-sm font-semibold text-right leading-relaxed" style={{ color: '#192846' }}>
              2. קיבלתם כעת מהסוכן את התוצר המצביע על כיוונים קונקרטיים לשיתופי פעולה. כעת, אנו עוברים לשלב המיפוי: העלו את הטבלה שקיבלתם אל לוח הפאדלט השיתופי. איך? סירקו את הQR או{" "}
              <a
                href="https://padlet.com/axiomedu25/mydeskai-wdvtssyf6gtx72ab"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline font-semibold"
              >
                היכנסו לקישור
              </a>
              . העלו לשם את הטבלה שיצרתם.ן. (עשו צילום מסך והעלו את התמונה או שתעתיקו את הטבלה כפי שהיא). זה יאפשר לכולנו לראות את מפת הקשרים המלאה ולזהות ממשקים מרכזיים להמשך שיתופי פעולה ולמידה משותפת.
            </p>
            <img 
              src="/qr2.png" 
              alt="קוד QR להעלאת הטבלה לפאדלט" 
              className="w-32 md:w-36 max-w-full rounded-2xl"
            />
          </div>
        </div>

        {/* Continue Button */}
        <AnimatedButton
          onClick={onContinue}
          variant="primary"
          size="md"
          icon={<ArrowLeft size={20} />}
          iconPosition="right"
          className="w-60 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 mt-2"
        >
          {nextButtonText}
        </AnimatedButton>
      </div>
    </div>
  );
}


