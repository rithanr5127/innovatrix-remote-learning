import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Video, 
  Users, 
  Clock, 
  Download, 
  Wifi, 
  WifiOff,
  Bell,
  Play,
  FileText,
  Trophy,
  UserCheck,
  UserPlus
} from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const handler = () => setVersion((v) => v + 1);
    window.addEventListener('dataChanged', handler);
    return () => window.removeEventListener('dataChanged', handler);
  }, []);
  // Mock data for demo
  const recentCourses = [
    { id: 1, title: "Artificial Intelligence Basics", progress: 0, instructor: "Dr. Sharma", nextClass: "Today 2:00 PM" },
    { id: 2, title: "VLSI Design Fundamentals", progress: 0, instructor: "Prof. Patel", nextClass: "Tomorrow 10:00 AM" },
    { id: 3, title: "Renewable Energy Systems", progress: 0, instructor: "Dr. Kumar", nextClass: "Wednesday 3:00 PM" }
  ];

  const announcements = [
    { id: 1, title: "New AI course materials available for download", time: "2 hours ago", type: "course" },
    { id: 2, title: "Live session on VLSI starts in 30 minutes", time: "30 min ago", type: "live" },
    { id: 3, title: "Weekly quiz results published", time: "1 day ago", type: "quiz" }
  ];

  const counts = (() => {
    try {
      const approvedRaw = localStorage.getItem('approvedUsers');
      const approved = approvedRaw ? JSON.parse(approvedRaw) : [];
      const admissionsRaw = localStorage.getItem('pendingAdmissions');
      const admissions = admissionsRaw ? JSON.parse(admissionsRaw) : [];
      return {
        students: approved.filter((u: any) => u.type === 'student').length,
        teachers: approved.filter((u: any) => u.type === 'teacher').length,
        pending: admissions.length,
        downloads: 0,
      };
    } catch {
      return { students: 0, teachers: 0, pending: 0, downloads: 0 };
    }
  })();

  const stats = [
    { title: "Students", value: String(counts.students), icon: Users, color: "text-primary" },
    { title: "Teachers", value: String(counts.teachers), icon: UserCheck, color: "text-success" },
    { title: "Downloads", value: String(counts.downloads), icon: Download, color: "text-muted-foreground" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-48 md:h-64 overflow-hidden rounded-lg mb-6">
        <img 
          src={heroImage} 
          alt="Rural students learning online" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-primary opacity-75"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center p-6">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
              Student Dashboard
            </h1>
            <p className="text-lg text-white/90">
              Welcome back! Continue your learning journey
            </p>
          </div>
        </div>
        
        {/* Connection Status */}
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
            <Wifi className="w-3 h-3 mr-1" />
            Low Bandwidth Mode
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Courses */}
        <div className="lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  My Courses
                </span>
                <Button variant="outline" size="sm">View All</Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentCourses.map((course) => (
                <div key={course.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-sm md:text-base">{course.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      {course.progress}%
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Instructor: {course.instructor}</p>
                  <Progress value={course.progress} className="mb-2 h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {course.nextClass}
                    </span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs px-2 py-1">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                      <Button size="sm" className="text-xs px-2 py-1">
                        <Play className="h-3 w-3 mr-1" />
                        Continue
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Live Sessions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center text-base">
                <Video className="h-4 w-4 mr-2" />
                Live Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-accent/10 rounded-lg border-l-4 border-accent">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">VLSI Design</span>
                    <Badge variant="destructive" className="text-xs">LIVE</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">Prof. Patel • 45 mins left</p>
                  <Button size="sm" className="w-full text-xs">
                    <Play className="h-3 w-3 mr-1" />
                    Join Now
                  </Button>
                </div>
                
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">AI Workshop</span>
                    <span className="text-xs text-muted-foreground">in 2 hrs</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">Dr. Sharma • Interactive Session</p>
                  <Button size="sm" variant="outline" className="w-full text-xs">
                    <Bell className="h-3 w-3 mr-1" />
                    Set Reminder
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center text-base">
                <Bell className="h-4 w-4 mr-2" />
                Announcements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="p-3 border rounded-lg">
                    <h4 className="font-medium text-xs mb-1">{announcement.title}</h4>
                    <p className="text-xs text-muted-foreground">{announcement.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start text-sm">
                <Download className="h-4 w-4 mr-2" />
                Download Materials
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm">
                <FileText className="h-4 w-4 mr-2" />
                Submit Assignment
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm">
                <Trophy className="h-4 w-4 mr-2" />
                View Certificates
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;