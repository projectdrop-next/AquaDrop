import { Link } from "wouter";
import { User, MapPin, Bell, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/lib/auth-context";

const menuItems = [
  {
    icon: MapPin,
    label: "Saved Addresses",
    href: "/addresses",
    testId: "link-addresses",
  },
  {
    icon: Bell,
    label: "Notifications",
    href: "/notifications",
    testId: "link-notifications",
  },
  {
    icon: HelpCircle,
    label: "Help & Support",
    href: "/support",
    testId: "link-support",
  },
];

export default function Profile() {
  const { user, logout } = useAuth();

  const getInitials = () => {
    if (user?.name) {
      return user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    }
    return user?.phone?.slice(-2) || "U";
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="p-4">
          <h1 className="text-xl font-semibold">Profile</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* User Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-lg font-semibold" data-testid="text-user-name">
                  {user?.name || "User"}
                </h2>
                <p className="text-sm text-muted-foreground" data-testid="text-user-phone">
                  {user?.phone}
                </p>
                {user?.email && (
                  <p className="text-sm text-muted-foreground" data-testid="text-user-email">
                    {user.email}
                  </p>
                )}
              </div>
              <Button variant="ghost" size="sm" data-testid="button-edit-profile">
                Edit
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <div>
          <h3 className="font-semibold mb-3">Account</h3>
          <Card>
            <CardContent className="p-0">
              {menuItems.map((item, index) => (
                <div key={item.href}>
                  <Link href={item.href}>
                    <div 
                      className="flex items-center gap-3 p-4 hover-elevate active-elevate-2 cursor-pointer"
                      data-testid={item.testId}
                    >
                      <item.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="flex-1">{item.label}</span>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </Link>
                  {index < menuItems.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* App Info */}
        <div>
          <h3 className="font-semibold mb-3">App</h3>
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Version</span>
                  <span className="font-medium">1.0.0</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Build</span>
                  <span className="font-medium">2024.10.13</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Logout */}
        <Link href="/login">
          <Button 
            variant="outline" 
            className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
            onClick={logout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </Link>
      </div>
    </div>
  );
}
