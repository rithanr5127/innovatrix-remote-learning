import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AuthPage from "./components/AuthPage";
import TeacherDashboard from "./components/TeacherDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Navigation from "./components/Navigation";
import TeacherProfile from "./components/TeacherProfile";
import AdminProfile from "./components/AdminProfile";
import TeacherSettings from "./components/TeacherSettings";
import AdminSettings from "./components/AdminSettings";
import CodePlayground from "./components/CodePlayground";

const queryClient = new QueryClient();

const App = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState("dashboard");

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    // Listen for navigation events from child components
    const handleNavigate = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) setCurrentPage(custom.detail);
    };
    window.addEventListener('navigate', handleNavigate as EventListener);

    // Listen for user updates (e.g., from settings page)
    const handleUserUpdated = () => {
      const updated = localStorage.getItem('currentUser');
      if (updated) setCurrentUser(JSON.parse(updated));
    };
    window.addEventListener('userUpdated', handleUserUpdated);

    return () => {
      window.removeEventListener('navigate', handleNavigate as EventListener);
      window.removeEventListener('userUpdated', handleUserUpdated);
    };
  }, []);

  const handleLogin = (userType: string, userData: any) => {
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentPage("dashboard");
  };

  const renderDashboard = () => {
    if (!currentUser) return <AuthPage onLogin={handleLogin} />;

    switch (currentUser.type) {
      case "student":
        return (
          <div className="min-h-screen bg-background">
            <Navigation 
              currentPage={currentPage} 
              onPageChange={setCurrentPage}
              userType="student"
              user={currentUser}
              onLogout={handleLogout}
            />
            <main className="lg:ml-64 p-4 md:p-6">
              <Index currentPage={currentPage} />
            </main>
          </div>
        );
      case "teacher":
        return (
          <div className="min-h-screen bg-background">
            <Navigation 
              currentPage={currentPage} 
              onPageChange={setCurrentPage}
              userType="teacher"
              user={currentUser}
              onLogout={handleLogout}
            />
            <main className="lg:ml-64 p-4 md:p-6">
              {currentPage === "profile" && <TeacherProfile />}
              {currentPage === "settings" && <TeacherSettings />}
              {currentPage !== "profile" && currentPage !== "settings" && <TeacherDashboard />}
            </main>
          </div>
        );
      case "admin":
        return (
          <div className="min-h-screen bg-background">
            <Navigation 
              currentPage={currentPage} 
              onPageChange={setCurrentPage}
              userType="admin"
              user={currentUser}
              onLogout={handleLogout}
            />
            <main className="lg:ml-64 p-4 md:p-6">
              {currentPage === "profile" && <AdminProfile />}
              {currentPage === "settings" && <AdminSettings />}
              {currentPage !== "profile" && currentPage !== "settings" && <AdminDashboard />}
            </main>
          </div>
        );
      default:
        return <AuthPage onLogin={handleLogin} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={renderDashboard()} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
