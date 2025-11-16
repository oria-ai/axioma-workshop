import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetOverlay,
  SheetPortal,
} from "@/components/ui/sheet";
import TaskSidebar from "./TaskSidebar";

interface MobileTaskSidebarProps {
  validTaskId: string;
  expandedTask: string;
  completedTasks: Set<string>;
  onTaskHeaderClick: (taskId: string, event: React.MouseEvent) => void;
  onTaskSelect: (taskId: string) => void;
  onNavigateToIntro: () => void;
}

export default function MobileTaskSidebar(props: MobileTaskSidebarProps) {
  const [open, setOpen] = useState(false);

  const handleTaskSelect = (taskId: string) => {
    props.onTaskSelect(taskId);
    setOpen(false); // Close the sheet when a task is selected
  };

  const handleNavigateToIntro = () => {
    props.onNavigateToIntro();
    setOpen(false); // Close the sheet when navigating to intro
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="fixed right-1 top-24 z-40 h-10 w-10 rounded-full bg-white shadow-md hover:bg-gray-50 md:hidden"
          aria-label="תפריט משימות"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetPortal>
        <SheetOverlay className="bg-transparent" />
        <SheetContent side="right" className="w-auto p-0">
          <TaskSidebar
            {...props}
            onTaskSelect={handleTaskSelect}
            onNavigateToIntro={handleNavigateToIntro}
          />
        </SheetContent>
      </SheetPortal>
    </Sheet>
  );
}
