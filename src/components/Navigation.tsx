import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Home, 
  BookOpen, 
  User, 
  Video, 
  Download, 
  Settings, 
  LogOut,
  Menu,
  X,
  Wifi,
  WifiOff,
  Bell,
  Code2
} from "lucide-react";

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  userType: string;
  user: any;
  onLogout: () => void;
}

const Navigation = ({ currentPage, onPageChange, userType, user, onLogout }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const getNavItems = () => {
    switch (userType) {
      case "student":
        return [
          { id: 'dashboard', label: 'Student Dashboard', icon: Home },
          { id: 'courses', label: 'My Courses', icon: BookOpen },
          { id: 'live', label: 'Live Classes', icon: Video },
          { id: 'playground', label: 'Playground', icon: Code2 },
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'downloads', label: 'Downloads', icon: Download },
        ];
      case "teacher":
        return [
          { id: 'dashboard', label: 'Teacher Dashboard', icon: Home },
          { id: 'students', label: 'My Students', icon: User },
          { id: 'classes', label: 'Live Classes', icon: Video },
          { id: 'materials', label: 'Materials', icon: BookOpen },
          { id: 'profile', label: 'Profile', icon: User },
        ];
      case "admin":
        return [
          { id: 'dashboard', label: 'Admin Dashboard', icon: Home },
          { id: 'users', label: 'Users', icon: User },
          { id: 'analytics', label: 'Analytics', icon: BookOpen },
          { id: 'profile', label: 'Profile', icon: User },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  const getDashboardTitle = () => {
    switch (userType) {
      case "student": return "Student Portal";
      case "teacher": return "Teacher Portal";
      case "admin": return "Admin Portal";
      default: return "Portal";
    }
  };

  return (
    <>
      {/* Mobile Navigation */}
      <div className="lg:hidden bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <h1 className="text-lg font-bold text-primary">{getDashboardTitle()}</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Connection Status */}
            <Badge variant={isOnline ? "secondary" : "destructive"} className="text-xs">
              {isOnline ? <Wifi className="h-3 w-3 mr-1" /> : <WifiOff className="h-3 w-3 mr-1" />}
              {isOnline ? "Online" : "Offline"}
            </Badge>
            
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs">3</Badge>
            </Button>

            {/* Profile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem onClick={() => onPageChange('profile')}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t bg-white">
            <div className="grid gap-1 p-2">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={currentPage === item.id ? "secondary" : "ghost"}
                  className="justify-start"
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMenuOpen(false);
                  }}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:block fixed left-0 top-0 h-full w-64 bg-white border-r shadow-sm z-40">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold text-primary">{getDashboardTitle()}</h1>
            <p className="text-sm text-muted-foreground">Remote Learning Platform</p>
          </div>

          {/* Connection Status */}
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Connection Status</span>
              <Badge variant={isOnline ? "secondary" : "destructive"} className="text-xs">
                {isOnline ? <Wifi className="h-3 w-3 mr-1" /> : <WifiOff className="h-3 w-3 mr-1" />}
                {isOnline ? "Online" : "Offline"}
              </Badge>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 p-4">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={currentPage === item.id ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => onPageChange(item.id)}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.label}
                </Button>
              ))}
            </nav>
          </div>

          {/* Bottom Section */}
          <div className="p-4 border-t">
            <div
              className="flex items-center space-x-3 mb-4 cursor-pointer rounded-md hover:bg-muted/60 p-2 transition"
              onClick={() => onPageChange('profile')}
              role="button"
              aria-label="Open profile"
            >
              <Avatar className="h-10 w-10">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{user?.name || 'User'}</p>
                <p className="text-xs text-muted-foreground truncate">{userType}</p>
              </div>
            </div>
            
            <div className="space-y-1">
              {userType !== 'admin' && (
                <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => onPageChange('settings')}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              )}
              <Button variant="ghost" size="sm" className="w-full justify-start" onClick={onLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;