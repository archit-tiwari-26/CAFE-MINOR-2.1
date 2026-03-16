import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { MenuProvider } from "./contexts/MenuContext";
import { OrderProvider } from "./contexts/OrderContext";
import { PredictionProvider } from "./contexts/PredictionContext";

import { AppRoutes } from "./routes/AppRoutes";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TooltipProvider>

          <Sonner />

          <AuthProvider>
            <MenuProvider>
              <OrderProvider>
                <PredictionProvider>
                  <AppRoutes />
                </PredictionProvider>
              </OrderProvider>
            </MenuProvider>
          </AuthProvider>

        </TooltipProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;