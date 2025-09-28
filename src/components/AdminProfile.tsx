import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, Shield, Pencil, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminProfile = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("currentUser");
      if (saved) setCurrentUser(JSON.parse(saved));
    } catch (e) {
      console.error("Failed to parse currentUser", e);
    }
  }, []);

  const name = currentUser?.name || "Admin";
  const email = currentUser?.email || "admin@ruraled.edu";
  const phone = currentUser?.phone || "";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Admin Profile</h1>
          <p className="text-muted-foreground">Manage your administrator profile and overview</p>
        </div>
        <Button
          variant="outline"
          className="self-start"
          onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: "settings" }))}
        >
          <Pencil className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={currentUser?.avatar} alt={name} />
                  <AvatarFallback className="text-lg">
                    {name.split(" ").map((n: string) => n[0]).join("") || "AD"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-bold">{name}</h2>
                  <Badge variant="secondary" className="mt-2 flex items-center gap-1">
                    <Shield className="h-3 w-3" /> Admin
                  </Badge>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{email}</span>
                </div>
                {phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{phone}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Profile completion</span>
                  <span className="text-sm text-muted-foreground">0%</span>
                </div>
                <Progress value={0} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  Keep your admin profile updated for better collaboration.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overview area */}
        <div className="lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                This section can include administrative activity, system notices, or audit logs. Let me
                know if you want tabs like Users, Admissions, Analytics similar to your dashboard.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
