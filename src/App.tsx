import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AdminDashboard from "./pages/AdminDashboard";
import FarmerPortal from "./pages/FarmerPortal";
import AdminKYC from "./pages/AdminKYC";
import AdminCollections from "./pages/AdminCollections";
import AdminPayments from "./pages/AdminPayments";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminAIPage from "./pages/AdminAI";
import FarmerKYC from "./pages/FarmerKYC";
import StaffCollections from "./pages/StaffCollections";
import NotFound from "./pages/NotFound";
import { logger } from './lib/logger';
import { useEffect } from 'react';

const queryClient = new QueryClient();

function App() {
  useEffect(() => {
    logger.debug('App component mounted');
    return () => {
      logger.debug('App component unmounted');
    };
  }, []);

  logger.time('App Render');
  const result = (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/kyc" element={<AdminKYC />} />
            <Route path="/admin/collections" element={<AdminCollections />} />
            <Route path="/admin/payments" element={<AdminPayments />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/ai" element={<AdminAIPage />} />
            <Route path="/farmer" element={<FarmerPortal />} />
            <Route path="/farmer/kyc" element={<FarmerKYC />} />
            <Route path="/staff/collections" element={<StaffCollections />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
  logger.timeEnd('App Render');
  return result;
}

export default App;
