import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import ServiceIntro from "@/pages/service-intro";
import FindFranchise from "@/pages/find-franchise";
import CustomerService from "@/pages/customer-service";
import FranchiseDetail from "@/pages/franchise-detail";
import Admin from "@/pages/admin";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/service-intro" component={ServiceIntro} />
      <Route path="/find-franchise" component={FindFranchise} />
      <Route path="/customer-service" component={CustomerService} />
      <Route path="/franchise/:id" component={FranchiseDetail} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
