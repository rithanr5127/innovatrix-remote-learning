import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Award,
  BookOpen,
  Clock,
  Download,
  Star,
  Trophy,
  Target,
  TrendingUp,
  Edit
} from "lucide-react";

const StudentProfile = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [studentData, setStudentData] = useState({
    name: "Student",
    email: "student@example.com",
    phone: "+91 00000 00000",
    location: "",
    college: "",
    department: "",
    semester: "",
    enrollmentDate: "",
    studentId: ""
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("currentUser");
      if (saved) {
        const parsed = JSON.parse(saved);
        setCurrentUser(parsed);
        // Update profile fields from registration
        setStudentData((prev) => ({
          ...prev,
          name: parsed.name || prev.name,
          email: parsed.email || prev.email,
          phone: parsed.phone || prev.phone,
          location: parsed.location || prev.location,
          college: parsed.college || prev.college,
          department: parsed.department || prev.department,
          semester: parsed.semester || prev.semester,
          enrollmentDate: parsed.enrollmentDate || prev.enrollmentDate,
          studentId: parsed.studentId || prev.studentId,
        }));
      }
    } catch (e) {
      console.error("Failed to load currentUser from localStorage", e);
    }
  }, []);

  const achievements = [
    { title: "AI Course Completion", date: "NIL", icon: Award, color: "text-primary" },
    { title: "Top Performer", date: "NIL", icon: Trophy, color: "text-accent" },
    { title: "100% Attendance", date: "NIL", icon: Target, color: "text-success" },
    { title: "Quick Learner", date: "NIL", icon: TrendingUp, color: "text-primary" }
  ];

  const courseProgress = [
    { course: "Artificial Intelligence", progress: 0, totalHours: 0, completedHours: 0 },
    { course: "VLSI Design", progress: 0, totalHours: 0, completedHours: 0 },
    { course: "Renewable Energy", progress: 0, totalHours: 0, completedHours: 0 },
    { course: "Digital Signal Processing", progress: 0, totalHours: 0, completedHours: 0 }
  ];

  const recentActivity = [
    { type: "completed", title: "NIL", time: "NIL" },
    { type: "downloaded", title: "NIL", time: "NIL" },
    { type: "attended", title: "NIL", time: "NIL" },
    { type: "submitted", title: "NIL", time: "NIL" }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "completed": return <BookOpen className="h-4 w-4 text-success" />;
      case "downloaded": return <Download className="h-4 w-4 text-primary" />;
      case "attended": return <Clock className="h-4 w-4 text-accent" />;
      case "submitted": return <Award className="h-4 w-4 text-muted-foreground" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const stats = [
    { label: "Courses Enrolled", value: "4", icon: BookOpen },
    { label: "Hours Completed", value: "0", icon: Clock },
    { label: "Certificates", value: "0", icon: Award },
    { label: "Average Score", value: "0%", icon: Star }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Student Profile</h1>
          <p className="text-muted-foreground">Manage your profile and track your progress</p>
        </div>
        <Button variant="outline" onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: "settings" }))}>
          <Edit className="h-4 w-4 mr-2" />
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
                  <AvatarImage src={currentUser?.avatar} alt={studentData.name} />
                  <AvatarFallback className="text-lg">{studentData.name.split(' ').map(n => n[0]).join('') || 'ST'}</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-bold">{studentData.name}</h2>
                  <p className="text-muted-foreground">{studentData.department}</p>
                  <Badge variant="secondary" className="mt-2">
                    {studentData.semester}
                  </Badge>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{studentData.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{studentData.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{studentData.location}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Enrolled: {studentData.enrollmentDate}</span>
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
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-3 bg-muted/50 rounded-lg">
                    <stat.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <div className="text-xl font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="progress" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="progress" className="space-y-4">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Course Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {courseProgress.map((course, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium">{course.course}</h3>
                        <div className="text-sm text-muted-foreground">
                          {course.completedHours}/{course.totalHours} hours
                        </div>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{course.progress}% complete</span>
                        <span className="font-medium">{course.progress >= 80 ? "Excellent" : course.progress >= 60 ? "Good" : "In Progress"}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Learning Goals */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Learning Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm">Complete AI Course</span>
                      <Badge variant="outline">85% Done</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm">Maintain 90% Attendance</span>
                      <Badge variant="secondary">Achieved</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm">Earn 5 Certificates</span>
                      <Badge variant="outline">60% Done</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-4">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="h-5 w-5 mr-2" />
                    Recent Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center space-x-3 p-4 bg-gradient-primary/10 rounded-lg">
                        <achievement.icon className={`h-8 w-8 ${achievement.color}`} />
                        <div>
                          <h3 className="font-medium">{achievement.title}</h3>
                          <p className="text-sm text-muted-foreground">{achievement.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Certificates */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Certificates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">AI Fundamentals Certificate</h4>
                        <p className="text-sm text-muted-foreground">Issued Dec 2024</p>
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">Renewable Energy Certificate</h4>
                        <p className="text-sm text-muted-foreground">Issued Nov 2024</p>
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="space-y-4">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                        {getActivityIcon(activity.type)}
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{activity.title}</h4>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;