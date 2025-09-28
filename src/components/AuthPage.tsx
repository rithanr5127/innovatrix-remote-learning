import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, UserCheck, Shield } from "lucide-react";
import { toast } from "sonner";

interface AuthPageProps {
  onLogin: (userType: string, userData: any) => void;
}

const ADMIN_EMAIL = "admin@ruraled.edu";
const ADMIN_PASSWORD = "Admin@12345";

const AuthPage = ({ onLogin }: AuthPageProps) => {
  const [activeTab, setActiveTab] = useState("login");
  const [userType, setUserType] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
    phone: "",
    department: "",
    designation: "",
    joinDate: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Prefill admin credentials on login when Admin is selected
  useEffect(() => {
    if (activeTab === "login" && userType === "admin") {
      setFormData(prev => ({
        ...prev,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
      }));
    }
  }, [activeTab, userType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userType) {
      toast.error("Please select a user type");
      return;
    }

    // Enforce default admin credentials on login
    if (activeTab === "login" && userType === "admin") {
      if (formData.email !== ADMIN_EMAIL || formData.password !== ADMIN_PASSWORD) {
        toast.error("Invalid admin credentials. Please use the default admin login.");
        return;
      }
    }

    // Prevent registering as admin (UI is hidden but guard for safety)
    if (activeTab === "register" && userType === "admin") {
      toast.error("Admin registration is disabled. Please contact the system administrator.");
      return;
    }

    // Mock user data based on type
    const userData: any = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || formData.email.split('@')[0],
      email: formData.email,
      type: userType,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`
    };

    // Add teacher-specific fields on registration
    if (userType === "teacher" && activeTab === "register") {
      userData.phone = formData.phone;
      userData.department = formData.department;
      userData.designation = formData.designation;
      userData.joinDate = formData.joinDate;
    }

    // If this is a registration for student/teacher, queue an admission request for admin
    if (activeTab === "register" && (userType === "student" || userType === "teacher")) {
      try {
        const raw = localStorage.getItem('pendingAdmissions');
        const list = raw ? JSON.parse(raw) : [];
        const admission = {
          id: Date.now(),
          type: userType,
          name: userData.name,
          email: userData.email,
          // For demo purposes only: include plain password so admin can email it back
          // Do NOT do this in production.
          password: formData.password,
          createdAt: new Date().toISOString(),
          status: 'pending',
          details: userType === 'teacher' ? {
            phone: formData.phone,
            department: formData.department,
            designation: formData.designation,
            joinDate: formData.joinDate,
          } : {
            phone: (formData as any).phone,
            department: (formData as any).department,
            semester: (formData as any).semester,
            enrollmentDate: (formData as any).enrollmentDate,
          },
        };
        list.push(admission);
        localStorage.setItem('pendingAdmissions', JSON.stringify(list));
      } catch (err) {
        console.error('Failed to save pending admission', err);
      }

      try {
        // Store a lightweight account registry for demo (email/password/type)
        const raw = localStorage.getItem('userAccounts');
        const registry = raw ? JSON.parse(raw) : {};
        registry[userData.email] = { type: userType, password: formData.password };
        localStorage.setItem('userAccounts', JSON.stringify(registry));
      } catch (err) {
        console.error('Failed to save account registry', err);
      }
      // Notify other views to refresh counts
      window.dispatchEvent(new Event('dataChanged'));
      // Do not auto-login; wait for admin approval
      toast.info('Registration submitted. Please wait for admin approval. You will receive an email upon approval.');
      return;
    }

    // LOGIN FLOW
    if (activeTab === 'login' && (userType === 'student' || userType === 'teacher')) {
      try {
        // Check approval
        const rawApproved = localStorage.getItem('approvedUsers');
        const approved = rawApproved ? JSON.parse(rawApproved) : [];
        const isApproved = approved.some((u: any) => u.email === formData.email && u.type === userType);
        if (!isApproved) {
          toast.error('Your account has not been approved yet. Please wait for admin approval.');
          return;
        }
        // Check password
        const rawRegistry = localStorage.getItem('userAccounts');
        const registry = rawRegistry ? JSON.parse(rawRegistry) : {};
        const rec = registry[formData.email];
        if (!rec || rec.password !== formData.password || rec.type !== userType) {
          toast.error('Invalid email or password.');
          return;
        }
      } catch (err) {
        console.error('Login validation failed', err);
      }
    }

    // Store in localStorage for frontend simulation and login
    localStorage.setItem('currentUser', JSON.stringify(userData));
    onLogin(userType, userData);
    toast.success(`Logged in as ${userType}`);
  };

  const getUserTypeIcon = (type: string) => {
    switch (type) {
      case "student": return <GraduationCap className="h-5 w-5" />;
      case "teacher": return <UserCheck className="h-5 w-5" />;
      case "admin": return <Shield className="h-5 w-5" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Remote Classroom</CardTitle>
          <CardDescription>
            Access your personalized learning dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="userType">User Type</Label>
                  <Select value={userType} onValueChange={setUserType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4" />
                          Student
                        </div>
                      </SelectItem>
                      <SelectItem value="teacher">
                        <div className="flex items-center gap-2">
                          <UserCheck className="h-4 w-4" />
                          Teacher
                        </div>
                      </SelectItem>
                      <SelectItem value="admin">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Admin
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                  />
                </div>
                
                <Button type="submit" className="w-full">
                  {getUserTypeIcon(userType)}
                  Login as {userType || "User"}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="register" className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="userType">User Type</Label>
                  <Select value={userType} onValueChange={setUserType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4" />
                          Student
                        </div>
                      </SelectItem>
                      <SelectItem value="teacher">
                        <div className="flex items-center gap-2">
                          <UserCheck className="h-4 w-4" />
                          Teacher
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </div>
                
                {/* Teacher-only extra fields */}
                {userType === "teacher" && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                        <Input
                          id="department"
                          type="text"
                          placeholder="e.g., Computer Science"
                          value={formData.department}
                          onChange={(e) => handleInputChange("department", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="designation">Designation</Label>
                        <Input
                          id="designation"
                          type="text"
                          placeholder="e.g., Assistant Professor"
                          value={formData.designation}
                          onChange={(e) => handleInputChange("designation", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="joinDate">Join Date</Label>
                        <Input
                          id="joinDate"
                          type="date"
                          value={formData.joinDate}
                          onChange={(e) => handleInputChange("joinDate", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    required
                  />
                </div>
                
                <Button type="submit" className="w-full">
                  {getUserTypeIcon(userType)}
                  Register as {userType || "User"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthPage;