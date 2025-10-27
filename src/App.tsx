import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { FraudProvider } from "@/contexts/FraudContext";
import Home from "./pages/Home";
import ApplicationChoice from "./pages/ApplicationChoice";
import LoanApplication from "./pages/LoanApplication";
import TransactionApplication from "./pages/TransactionApplication";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminFraudDetail from "./pages/AdminFraudDetail";
import AnalystDashboard from "./pages/AnalystDashboard";
import AnalystFraudDetail from "./pages/AnalystFraudDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <FraudProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/apply-choice" element={<ApplicationChoice />} />
              <Route path="/apply/loan" element={<LoanApplication />} />
              <Route path="/apply/transaction" element={<TransactionApplication />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/fraud/:id" element={<AdminFraudDetail />} />
              <Route path="/analyst/dashboard" element={<AnalystDashboard />} />
              <Route path="/analyst/fraud/:id" element={<AnalystFraudDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </FraudProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
