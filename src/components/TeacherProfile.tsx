import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Mail,
  Phone,
  Calendar,
  BookOpen,
  Clock,
  Award,
  User,
} from "lucide-react";

const TeacherProfile = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [profile, setProfile] = useState({
    name: "Teacher",
    email: "teacher@example.com",
    phone: "+91 00000 00000",
    department: "",
    joinDate: "",
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("currentUser");
      if (saved) {
        const parsed = JSON.parse(saved);
        setCurrentUser(parsed);
        setProfile((prev) => ({
          ...prev,
          name: parsed.name || prev.name,
          email: parsed.email || prev.email,
          phone: parsed.phone || prev.phone,
          department: parsed.department || prev.department,
          joinDate: parsed.joinDate || prev.joinDate,
        }));
      }
    } catch (e) {
      console.error("Failed to parse currentUser", e);
    }
  }, []);

  const stats = [
    { label: "Active Classes", value: "0", icon: BookOpen },
    { label: "Hours This Week", value: "0", icon: Clock },
    { label: "Certificates", value: "0", icon: Award },
    { label: "Avg Progress", value: "0%", icon: User },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Teacher Profile</h1>
          <p className="text-muted-foreground">Manage your profile and overview</p>
        </div>
        <Button variant="outline" onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: "settings" }))}>Edit Profile</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={currentUser?.avatar} alt={profile.name} />
                  <AvatarFallback className="text-lg">
                    {profile.name.split(" ").map((n) => n[0]).join("") || "TC"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-bold">{profile.name}</h2>
                  <p className="text-muted-foreground">
                    {currentUser?.designation || profile.department}
                  </p>
                  {profile.department && (
                    <p className="text-xs text-muted-foreground">{profile.department}</p>
                  )}
                  <Badge variant="secondary" className="mt-2">
                    Teacher
                  </Badge>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{profile.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Joined: {profile.joinDate}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center p-3 bg-muted/50 rounded-lg">
                    <stat.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <div className="text-xl font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Placeholder right column */}
        <div className="lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Profile completion</span>
                  <span className="text-sm text-muted-foreground">0%</span>
                </div>
                <Progress value={0} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  Complete your profile details to help administrators and students know you better.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;
