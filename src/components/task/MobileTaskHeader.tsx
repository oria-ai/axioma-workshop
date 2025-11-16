import { useNavigate } from "react-router-dom";

export default function MobileTaskHeader() {
  const navigate = useNavigate();

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 px-4 py-3 h-[5.5rem] md:hidden">
      <div className="flex items-center justify-between h-full">
        {/* Left logo */}
        <img 
          src="/maarach.png" 
          alt="המערך הדיגיטל הלאומי" 
          className="h-10 w-auto cursor-pointer"
          onClick={() => navigate('/')}
        />
        
        {/* Center title */}
        <h1 className="text-xl font-bold text-gray-700">
          MyDeskAI
        </h1>
        
        {/* Right logo */}
        <img 
          src="/isra_ractangle.png" 
          alt="ישראל דיגיטלית" 
          className="h-10 w-auto cursor-pointer"
          onClick={() => navigate('/')}
        />
      </div>
    </header>
  );
}
