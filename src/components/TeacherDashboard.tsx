import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  BookOpen, 
  MessageSquare, 
  Video, 
  Upload, 
  Calendar,
  Clock,
  TrendingUp,
  FileText,
  Bell
} from "lucide-react";

const TeacherDashboard = () => {
  const [selectedClass, setSelectedClass] = useState("class-1");
  const [currentUser, setCurrentUser] = useState<any>(null);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('currentUser');
      if (saved) setCurrentUser(JSON.parse(saved));
    } catch (e) {
      console.error('Failed to parse currentUser');
    }
  }, []);
  // Live refresh when data changes elsewhere (e.g., approvals)
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const handler = () => setVersion((v) => v + 1);
    window.addEventListener('dataChanged', handler);
    return () => window.removeEventListener('dataChanged', handler);
  }, []);
  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [newNote, setNewNote] = useState("");

  // Mock data
  const classes = [
    { id: "class-1", name: "Mathematics Grade 10", students: 0, active: false },
    { id: "class-2", name: "Physics Grade 11", students: 0, active: false },
    { id: "class-3", name: "Chemistry Grade 12", students: 0, active: false }
  ];

  const students = (() => {
    try {
      const raw = localStorage.getItem('approvedUsers');
      const list = raw ? JSON.parse(raw) : [];
      return list
        .filter((u: any) => u.type === 'student')
        .map((u: any) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          progress: 0,
          lastSeen: '',
          status: 'online',
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.email)}`,
        }));
    } catch {
      return [] as any[];
    }
  })();

  const announcements = [
    {
      id: 1,
      title: "Class Test on Friday",
      content: "Mathematics test covering chapters 1-3. Please prepare well.",
      date: "2024-01-15",
      priority: "high"
    },
    {
      id: 2,
      title: "New Study Materials Uploaded",
      content: "Check the downloads section for new practice problems.",
      date: "2024-01-14",
      priority: "medium"
    }
  ];

  const handleCreateAnnouncement = () => {
    if (newAnnouncement.trim()) {
      // In a real app, this would save to backend
      console.log("New announcement:", newAnnouncement);
      setNewAnnouncement("");
    }
  };

  const handleAddNote = (studentId: number) => {
    if (newNote.trim()) {
      // In a real app, this would save to backend
      console.log(`Note for student ${studentId}:`, newNote);
      setNewNote("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Teacher Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Manage your classes and monitor student progress
            </p>
            {currentUser && (
              <p className="text-sm text-muted-foreground mt-1">
                {currentUser.name} • {currentUser.email}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="px-3 py-1">
              <Video className="h-4 w-4 mr-1" />
              Connected
            </Badge>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{
                  (() => {
                    try {
                      const raw = localStorage.getItem('approvedUsers');
                      const list = raw ? JSON.parse(raw) : [];
                      return list.filter((u: any) => u.type === 'student').length;
                    } catch { return 0; }
                  })()
                }</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Classes</p>
                <p className="text-2xl font-bold">0</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Hours This Week</p>
                <p className="text-2xl font-bold">0</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Progress</p>
                <p className="text-2xl font-bold">0%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="students" className="space-y-4">
        <TabsList>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="classes">Live Classes</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Student Progress & Notes</CardTitle>
              <CardDescription>
                Monitor student learning history and add personal notes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{student.name}</h4>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={student.status === 'online' ? 'default' : 'secondary'}>
                          {student.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{student.lastSeen}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Course Progress</span>
                        <span className="text-sm text-muted-foreground">{student.progress}%</span>
                      </div>
                      <Progress value={student.progress} className="h-2" />
                    </div>
                    
                    <div className="mt-3 flex items-center space-x-2">
                      <Input
                        placeholder="Add a note for this student..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={() => handleAddNote(student.id)}>
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {students.length === 0 && (
                  <p className="text-sm text-muted-foreground">No approved students yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="classes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Live Class Management</CardTitle>
              <CardDescription>
                Start classes, share screens, and manage live sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {classes.map((classItem) => (
                  <div key={classItem.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{classItem.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {classItem.students} students enrolled
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {classItem.active && (
                          <Badge variant="default">
                            <Video className="h-3 w-3 mr-1" />
                            Live
                          </Badge>
                        )}
                        <Button variant={classItem.active ? "destructive" : "default"}>
                          {classItem.active ? "End Class" : "Start Class"}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create Announcement</CardTitle>
              <CardDescription>
                Send important updates to your students
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  placeholder="Write your announcement here..."
                  value={newAnnouncement}
                  onChange={(e) => setNewAnnouncement(e.target.value)}
                  rows={3}
                />
                <Button onClick={handleCreateAnnouncement}>
                  <Bell className="h-4 w-4 mr-2" />
                  Send Announcement
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Announcements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{announcement.title}</h4>
                      <Badge variant={announcement.priority === 'high' ? 'destructive' : 'secondary'}>
                        {announcement.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{announcement.content}</p>
                    <p className="text-xs text-muted-foreground">{announcement.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="materials" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upload Materials</CardTitle>
              <CardDescription>
                Share lecture materials, assignments, and resources
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">Drop files here or click to upload</p>
                <p className="text-sm text-muted-foreground">
                  Support for PDFs, videos, presentations, and more
                </p>
                <Button className="mt-4">
                  Choose Files
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherDashboard;