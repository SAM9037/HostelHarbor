import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, User, LogOut, Settings, Home } from "lucide-react";

export default function Navigation() {
  const { user, isAuthenticated } = useAuth();

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary" data-testid="text-logo">
                StayEasy
              </h1>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a 
                href="#" 
                className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                data-testid="link-become-host"
              >
                Become a Host
              </a>
              <a 
                href="#" 
                className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                data-testid="link-help"
              >
                Help
              </a>
              
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className="flex items-center space-x-2 bg-background border border-border rounded-full p-1 hover:shadow-md transition-all"
                      data-testid="button-user-menu"
                    >
                      <Menu className="text-muted-foreground px-3" size={16} />
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                        {(user as any)?.profileImageUrl ? (
                          <img 
                            src={(user as any).profileImageUrl} 
                            alt="Profile" 
                            className="w-8 h-8 rounded-full object-cover"
                            data-testid="img-user-avatar"
                          />
                        ) : (
                          <User className="text-muted-foreground" size={16} />
                        )}
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem data-testid="button-dashboard">
                      <Home className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem data-testid="button-profile">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => window.location.href = "/api/logout"}
                      data-testid="button-logout"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center space-x-2 bg-background border border-border rounded-full p-1 hover:shadow-md transition-all">
                  <Button
                    variant="ghost"
                    onClick={() => window.location.href = "/api/login"}
                    className="flex items-center space-x-2"
                    data-testid="button-login"
                  >
                    <Menu className="text-muted-foreground" size={16} />
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                      <User className="text-muted-foreground" size={16} />
                    </div>
                  </Button>
                </div>
              )}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" data-testid="button-mobile-menu">
              <Menu className="text-muted-foreground" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
