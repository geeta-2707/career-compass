import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CareerDiscovery from "./pages/CareerDiscovery";
import Roadmap from "./pages/Roadmap";
import SkillBridge from "./pages/SkillBridge";
import Internships from "./pages/Internships";
import SoftSkills from "./pages/SoftSkills";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/career-discovery" element={<CareerDiscovery />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/skill-bridge" element={<SkillBridge />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/soft-skills" element={<SoftSkills />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
