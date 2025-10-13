import { Switch, Route, useLocation, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { BottomNav } from "@/components/bottom-nav";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Home from "@/pages/home";
import Products from "@/pages/products";
import ProductDetail from "@/pages/product-detail";
import Cart from "@/pages/cart";
import Checkout from "@/pages/checkout";
import Orders from "@/pages/orders";
import Subscriptions from "@/pages/subscriptions";
import Profile from "@/pages/profile";
import Addresses from "@/pages/addresses";

function ProtectedRoute({ component: Component }: { component: () => JSX.Element }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Redirect to="/login" />;
  }
  
  return <Component />;
}

function Router() {
  const [location] = useLocation();
  const showBottomNav = location !== "/login";

  return (
    <>
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/">
          {() => <ProtectedRoute component={Home} />}
        </Route>
        <Route path="/products">
          {() => <ProtectedRoute component={Products} />}
        </Route>
        <Route path="/product/:id">
          {() => <ProtectedRoute component={ProductDetail} />}
        </Route>
        <Route path="/cart">
          {() => <ProtectedRoute component={Cart} />}
        </Route>
        <Route path="/checkout">
          {() => <ProtectedRoute component={Checkout} />}
        </Route>
        <Route path="/orders">
          {() => <ProtectedRoute component={Orders} />}
        </Route>
        <Route path="/subscriptions">
          {() => <ProtectedRoute component={Subscriptions} />}
        </Route>
        <Route path="/profile">
          {() => <ProtectedRoute component={Profile} />}
        </Route>
        <Route path="/addresses">
          {() => <ProtectedRoute component={Addresses} />}
        </Route>
        <Route component={NotFound} />
      </Switch>
      {showBottomNav && <BottomNav />}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
