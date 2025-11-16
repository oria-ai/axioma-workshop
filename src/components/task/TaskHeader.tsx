import { useNavigate } from "react-router-dom";

interface TaskHeaderProps {
  taskTitle?: string;
}

export default function TaskHeader({ taskTitle }: TaskHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 px-4 md:px-6 py-3 md:py-4 h-[5.5rem]">
      <div className="relative flex items-center justify-center h-full">
        {taskTitle && (
          <h1 className="text-xl md:text-2xl font-bold text-gray-700">
            {taskTitle}
          </h1>
        )}
        <div className="absolute right-0 flex items-center gap-2 md:gap-4 h-full">
          <img 
            src="/maarach.png" 
            alt="המערך הדיגיטל הלאומי" 
            className="h-10 md:h-12 w-auto cursor-pointer"
            onClick={() => navigate('/')}
          />
          <div className="h-8 md:h-8 w-px bg-gray-300" />
          <img 
            src="/isra_ractangle.png" 
            alt="ישראל דיגיטלית" 
            className="h-10 md:h-12 w-auto cursor-pointer"
            onClick={() => navigate('/')}
          />
        </div>
      </div>
    </header>
  );
}

