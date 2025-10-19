import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import ScrollToTop from "./components/ScrollToTop";

// Pages
import OldWorkshop from "./pages/5stages"; // Import OldWorkshop
import NewOpening from "./pages/4NewOpening"; // Import NewOpening
import Challenge from "./pages/6Challenge";
import Process from "./pages/7Process";
import Summary from "./pages/8Summary";
import NotFound from "./pages/NotFound";
import Welcome from "./pages/1Welcome";
import Task from "./pages/3Task";
import MissionOverview from "./pages/2Overview"; // Import the new page
import WelcomeOverview from "./pages/WelcomeOverview"; // Import the new combined page

// Create a client
const queryClient = new QueryClient();

// Add framer-motion for route transitions
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AnimatePresence mode="wait">
          <Routes>
            {/* Task/Mission Flow */}
            <Route path="/" element={<WelcomeOverview />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/mission-overview" element={<MissionOverview />} />
            <Route path="/task/:taskId" element={<Task />} />
            
            {/* Workshop Flow */}
            <Route path="/workshop" element={<OldWorkshop />} /> {/* Changed to OldWorkshop */}
            <Route path="/intro" element={<NewOpening />} />
            <Route path="/challenge" element={<Challenge />} />
            <Route path="/process" element={<Process />} />
            <Route path="/summary" element={<Summary />} />
                        
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
