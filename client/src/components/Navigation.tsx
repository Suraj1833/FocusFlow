import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { Home, List, User, BookOpen } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface NavigationProps {
  streak?: number;
}

export default function Navigation({ streak = 0 }: NavigationProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/dashboard", icon: Home, label: "Dashboard" },
    { path: "/tickets", icon: List, label: "All Tickets" },
  ];

  return (
    <nav className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/dashboard">
            <div className="flex items-center gap-2 hover-elevate rounded-lg px-3 py-2 cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="font-bold text-primary-foreground text-sm">
                  F
                </span>
              </div>
              <span className="font-bold text-lg">FocusFlow</span>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;

              return (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className="gap-2"
                    data-testid={`nav-${item.label.toLowerCase().replace(" ", "-")}`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {streak > 0 && (
            <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1">
              {streak} day streak
            </Badge>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
