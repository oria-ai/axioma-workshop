import AnimatedButton from "@/components/AnimatedButton";
import { ArrowLeft } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Card, CardContent } from "@/components/ui/card";

interface AiPartnerScreenProps {
  onContinue: () => void;
  nextButtonText: string;
}

export default function AiPartnerScreen({ onContinue, nextButtonText }: AiPartnerScreenProps) {
  const isMobile = useIsMobile();
  
  return (
    <div className="px-4 max-w-4xl ml-auto mr-auto md:mr-6">
      <div className="flex flex-col items-center justify-center space-y-8 md:space-y-12 max-w-4xl mx-auto pt-2 pb-10">
        {/* Header Text */}
        <div className="text-right">
          <p className="text-xs sm:text-sm md:text-base leading-relaxed font-semibold text-[#192846]">
            שלום לכולם! אנו מתחילים משימה שבה סוכן ה-AI הופך לשותף שלנו: המטרה היא למנף את הניסיון של כולנו כדי לאתר את החיבורים המקצועיים שיקדמו באופן משמעותי את דרכו של כל אחד מאיתנו. בין אם אנחנו מכירים כבר ובין אם לאו – בואו נתמקד במציאת הפוטנציאל הקבוצתי והאישי הטמון כאן.
          </p>
        </div>

        {/* Dual Instructions - Mobile: stacked cards, Desktop: 2 cards side by side */}
        {isMobile ? (
          <div className="grid grid-cols-1 gap-8 w-full">
            {/* Mobile First Card */}
            <Card className="bg-white/95 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col gap-5">
                  <p className="text-xs font-semibold text-right leading-relaxed text-[#192846]">
                   1.	{' '}
                   <a
                     href="https://gemini.google.com/gem/e14c3940a116?usp=sharing"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="text-blue-600 underline font-semibold"
                   >
                     היכנסו לקישור
                   </a>
                   {' '}(אין צורך לעבוד במקביל אלא יחד באותו מכשיר), כתבו לסוכן "שלום" בשורת הפתיחה והתחילו לעבוד עימו.
                  </p>
                  <p className="text-xs font-semibold text-right leading-relaxed text-[#192846]">
                    קיבלתם מהסוכן פסקה שמציגה כיוונים לשיתופי פעולה. עכשיו עוברים למיפוי:
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Mobile Second Card */}
            <Card className="bg-white/95 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col gap-5">
                  <p className="text-xs font-semibold text-right leading-relaxed whitespace-pre-wrap text-[#192846]">
                    {`2.\tשתפו את החיבור ביניכם בפאדלט.\nאיך עושים את זה?\nא.\tצלמו מסך של הפסקה.\nב.\tהיכנסו לפאדלט דרך הקישור `}
                    <a
                      href="https://padlet.com/axiomedu25/mydeskai-wdvtssyf6gtx72ab"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline font-semibold"
                    >
                      הקישור
                    </a>
                    {`.\nג.\tלחצו על ה`}
                    <span
                      className="inline-block align-middle rounded-full bg-yellow-400 w-2.5 h-2.5 mx-1 relative -top-0.5"
                      aria-hidden="true"
                    />
                    {`צהוב בתחתית והעלו את התמונה.\nכך ניצור לוח משותף שיציג את מפת הקשרים המלאה ויאפשר לזהות ממשקים מרכזיים להמשך עבודה משותפת.`}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Desktop: 2 cards side by side */
          <div className="grid grid-cols-2 gap-12 w-full">
            {/* Left Card */}
            <Card className="bg-white/95 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col gap-5">
                  <p className="text-xs md:text-sm font-semibold text-right leading-relaxed text-[#192846]">
                    1.{' '}
                    <a
                      href="https://gemini.google.com/gem/e14c3940a116?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline font-semibold"
                    >
                      היכנסו לקישור
                    </a>
                    {' '}(אין צורך לעבוד במקביל אלא יחד באותו מכשיר), כתבו לסוכן "שלום" בשורת הפתיחה והתחילו לעבוד עימו.
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-right leading-relaxed text-[#192846]">
                    קיבלתם מהסוכן פסקה שמציגה כיוונים לשיתופי פעולה. עכשיו עוברים למיפוי:
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Right Card */}
            <Card className="bg-white/95 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col gap-5">
                  <p className="text-xs md:text-sm font-semibold text-right leading-relaxed whitespace-pre-wrap text-[#192846]">
                    {`2.\tשתפו את החיבור ביניכם בפאדלט.\nאיך עושים את זה?\nא.\tצלמו מסך של הפסקה.\nב.\tהיכנסו לפאדלט דרך `}
                    <a
                      href="https://padlet.com/axiomedu25/mydeskai-wdvtssyf6gtx72ab"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline font-semibold"
                    >
                      הקישור
                    </a>
                    {`.\nג.\tלחצו על ה`}
                    <span
                      className="inline-block align-middle rounded-full bg-yellow-400 w-2.5 h-2.5 mx-1 relative -top-0.5"
                      aria-hidden="true"
                    />
                    {`צהוב בתחתית והעלו את התמונה.`}
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-right leading-relaxed text-[#192846]">
                    כך ניצור לוח משותף שיציג את מפת הקשרים המלאה ויאפשר לזהות ממשקים מרכזיים להמשך עבודה משותפת.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Continue Button */}
        <AnimatedButton
          onClick={onContinue}
          variant="primary"
          size="md"
          icon={<ArrowLeft size={20} />}
          iconPosition="right"
          className="w-48 md:w-60 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 mt-2"
        >
          {nextButtonText}
        </AnimatedButton>
      </div>
    </div>
  );
}


