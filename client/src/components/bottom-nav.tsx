import { Link, useLocation } from "wouter";
import { Home, Grid3x3, Calendar, ShoppingCart, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";

const navItems = [
  {
    icon: Home,
    label: "Home",
    href: "/",
    testId: "nav-home",
  },
  {
    icon: Grid3x3,
    label: "Products",
    href: "/products",
    testId: "nav-products",
  },
  {
    icon: Calendar,
    label: "Subscriptions",
    href: "/subscriptions",
    testId: "nav-subscriptions",
  },
  {
    icon: ShoppingCart,
    label: "Cart",
    href: "/cart",
    testId: "nav-cart",
    showBadge: true,
  },
  {
    icon: User,
    label: "Profile",
    href: "/profile",
    testId: "nav-profile",
  },
];

export function BottomNav() {
  const [location] = useLocation();
  const { user } = useAuth();
  const { data: cart } = useCart(user?.id || null);

  const cartCount = cart?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-secondary border-t border-secondary/30 z-20">
      <div className="flex items-center justify-around h-16 max-w-screen-xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <button
                className={`flex flex-col items-center justify-center gap-1 px-4 py-2 min-w-[64px] hover-elevate active-elevate-2 rounded-lg transition-colors ${
                  isActive 
                    ? "text-white" 
                    : "text-white/70"
                }`}
                data-testid={item.testId}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.showBadge && cartCount > 0 && (
                    <Badge 
                      className="absolute -top-2 -right-2 h-4 min-w-4 flex items-center justify-center p-0 px-1 bg-accent text-accent-foreground text-xs"
                      data-testid={`badge-${item.testId}`}
                    >
                      {cartCount}
                    </Badge>
                  )}
                </div>
                <span className={`text-xs ${isActive ? "font-semibold" : "font-medium"}`}>
                  {item.label}
                </span>
              </button>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
