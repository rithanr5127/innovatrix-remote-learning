import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Users,
  UserCheck,
  GraduationCap,
  School,
  TrendingUp,
  Calendar,
  Settings,
  UserPlus,
  FileText,
  BarChart3,
  Shield
} from "lucide-react";
import AddUserForm from "./AddUserForm";

const AdminDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [approvedUsers, setApprovedUsers] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [studentDialogOpen, setStudentDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<any | null>(null);
  const [teacherDialogOpen, setTeacherDialogOpen] = useState(false);
  const [teacherEditMode, setTeacherEditMode] = useState(false);
  const [teacherEdit, setTeacherEdit] = useState<any>({});

  const beginTeacherEdit = () => {
    if (!selectedTeacher) return;
    setTeacherEdit({
      phone: selectedTeacher.phone || "",
      department: selectedTeacher.department || "",
      designation: selectedTeacher.designation || "",
      joinDate: selectedTeacher.joinDate || "",
    });
    setTeacherEditMode(true);
  };

  const saveTeacherEdit = () => {
    if (!selectedTeacher) return;
    const updated = approvedUsers.map((u:any)=>{
      if (u.id === selectedTeacher.id) {
        return {
          ...u,
          details: {
            ...(u.details || {}),
            phone: teacherEdit.phone,
            department: teacherEdit.department,
            designation: teacherEdit.designation,
            joinDate: teacherEdit.joinDate,
          }
        };
      }
      return u;
    });
    setApprovedUsers(updated);
    localStorage.setItem('approvedUsers', JSON.stringify(updated));
    // Also update selectedTeacher snapshot for dialog
    setSelectedTeacher({
      ...selectedTeacher,
      phone: teacherEdit.phone,
      department: teacherEdit.department,
      designation: teacherEdit.designation,
      joinDate: teacherEdit.joinDate,
    });
    setTeacherEditMode(false);
  };

  const deactivateTeacher = () => {
    if (!selectedTeacher) return;
    const next = approvedUsers.filter((u:any)=> u.id !== selectedTeacher.id);
    setApprovedUsers(next);
    localStorage.setItem('approvedUsers', JSON.stringify(next));
    setTeacherDialogOpen(false);
    alert(`Teacher ${selectedTeacher.name} has been deactivated.`);
    window.dispatchEvent(new Event('dataChanged'));
  };

  const loadAdmissions = () => {
    try {
      const raw = localStorage.getItem('pendingAdmissions');
      const list = raw ? JSON.parse(raw) : [];
      setAdmissions(list);
    } catch (e) {
      console.error('Failed to load pendingAdmissions');
      setAdmissions([]);
    }
  };

  // Admin-created teacher (skip admissions)
  const handleAddTeacher = (userData: any) => {
    try {
      const avatar =
        userData.avatar ||
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userData.email)}`;

      const nextApproved = [
        ...approvedUsers,
        { ...userData, type: "teacher", avatar, approvedAt: new Date().toISOString() },
      ];
      setApprovedUsers(nextApproved);
      localStorage.setItem("approvedUsers", JSON.stringify(nextApproved));

      const rawRegistry = localStorage.getItem("userAccounts");
      const registry = rawRegistry ? JSON.parse(rawRegistry) : {};
      registry[userData.email] = { type: "teacher", password: userData.password };
      localStorage.setItem("userAccounts", JSON.stringify(registry));

      const subject = encodeURIComponent("Welcome to INNOVATRIX Classroom - Your Teacher Account");
      const body = encodeURIComponent(
        `Hello ${userData.name},\n\n` +
          `Welcome to the INNOVATRIX classroom! Your teacher account has been created by the administrator.\n\n` +
          `Login details:\n` +
          `Email: ${userData.email}\n` +
          `Password: ${userData.password}\n\n` +
          `Please keep this information safe.\n\n` +
          `Best regards,\nINNOVATRIX Admin`
      );
      window.open(`mailto:${userData.email}?subject=${subject}&body=${body}`, "_blank");

      window.dispatchEvent(new Event("dataChanged"));
      alert(`Teacher ${userData.name} has been added and a welcome email was prepared.`);
    } catch (err) {
      console.error("Failed to add teacher:", err);
      alert("Failed to add teacher. Please try again.");
    }
  };

  // Admin-created student (skip admissions)
  const handleAddStudent = (userData: any) => {
    try {
      // Ensure avatar
      const avatar =
        userData.avatar ||
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userData.email)}`;

      // 1) Add to approved users
      const nextApproved = [
        ...approvedUsers,
        { ...userData, type: "student", avatar, approvedAt: new Date().toISOString() },
      ];
      setApprovedUsers(nextApproved);
      localStorage.setItem("approvedUsers", JSON.stringify(nextApproved));

      // 2) Store login credentials in demo registry for AuthPage to validate
      const rawRegistry = localStorage.getItem("userAccounts");
      const registry = rawRegistry ? JSON.parse(rawRegistry) : {};
      registry[userData.email] = { type: "student", password: userData.password };
      localStorage.setItem("userAccounts", JSON.stringify(registry));

      // 3) Send greeting email (opens default email client)
      const subject = encodeURIComponent("Welcome to INNOVATRIX Classroom - Your Account Details");
      const body = encodeURIComponent(
        `Hello ${userData.name},\n\n` +
          `Welcome to the INNOVATRIX classroom! Your student account has been created by the administrator.\n\n` +
          `Login details:\n` +
          `Email: ${userData.email}\n` +
          `Password: ${userData.password}\n\n` +
          `Please keep this information safe.\n\n` +
          `Best wishes,\nINNOVATRIX Admin`
      );
      window.open(`mailto:${userData.email}?subject=${subject}&body=${body}`, "_blank");

      // 4) Notify dashboard to refresh counters
      window.dispatchEvent(new Event("dataChanged"));
      alert(`Student ${userData.name} has been added and a welcome email was prepared.`);
    } catch (err) {
      console.error("Failed to add student:", err);
      alert("Failed to add student. Please try again.");
    }
  };

  const loadApproved = () => {
    try {
      const raw = localStorage.getItem('approvedUsers');
      const list = raw ? JSON.parse(raw) : [];
      setApprovedUsers(list);
    } catch (e) {
      console.error('Failed to load approvedUsers');
      setApprovedUsers([]);
    }
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('currentUser');
      if (saved) setCurrentUser(JSON.parse(saved));
    } catch (e) {
      console.error('Failed to parse currentUser');
    }
    loadAdmissions();
    loadApproved();
  }, []);

  // Live refresh when data changes (registrations, approvals)
  useEffect(() => {
    const handler = () => {
      loadAdmissions();
      loadApproved();
    };
    window.addEventListener('dataChanged', handler);
    return () => window.removeEventListener('dataChanged', handler);
  }, []);

  // Mock data
  const stats = {
    totalStudents: approvedUsers.filter(u => u.type === 'student').length,
    totalTeachers: approvedUsers.filter(u => u.type === 'teacher').length,
    activeClasses: 0,
    pendingAdmissions: admissions.length
  };

  // Derived lists from approved users
  const approvedStudents = approvedUsers
    .filter((u) => u.type === 'student')
    .map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.details?.phone,
      department: u.details?.department,
      semester: u.details?.semester,
      enrollmentDate: u.details?.enrollmentDate,
      approvedAt: u.approvedAt,
      avatar: u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.email)}`,
    }));

  const approvedTeachers = approvedUsers
    .filter((u) => u.type === 'teacher')
    .map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      department: u.details?.department,
      designation: u.details?.designation,
      phone: u.details?.phone,
      joinDate: u.details?.joinDate,
      approvedAt: u.approvedAt,
      avatar: u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.email)}`,
    }));

  const handleApproveAdmission = (id: number) => {
    const item = admissions.find(a => a.id === id);
    if (!item) return;
    // Remove from pending and persist
    const next = admissions.filter(a => a.id !== id);
    setAdmissions(next);
    localStorage.setItem('pendingAdmissions', JSON.stringify(next));

    // Send an email using mailto (simulated)
    const subject = encodeURIComponent(`Your ${item.type} account has been approved`);
    const body = encodeURIComponent(
      `Hello ${item.name},\n\n` +
      `Your ${item.type} registration has been approved by the administrator.\n\n` +
      `You can now log in using:\n` +
      `Email: ${item.email}\n` +
      `Password: ${item.password}\n\n` +
      `Thank you,\nINNOVATRIX Admin`
    );
    window.open(`mailto:${item.email}?subject=${subject}&body=${body}`, '_blank');
    alert(`Approved ${item.name} (${item.type}). Email draft opened.`);

    // Move to approved users list
    try {
      const approved = [...approvedUsers, { ...item, approvedAt: new Date().toISOString() }];
      setApprovedUsers(approved);
      localStorage.setItem('approvedUsers', JSON.stringify(approved));
    } catch (e) {
      console.error('Failed to store approved user');
    }
    // Notify other views to refresh counts
    window.dispatchEvent(new Event('dataChanged'));
  };

  const handleRejectAdmission = (id: number) => {
    const next = admissions.filter(a => a.id !== id);
    setAdmissions(next);
    localStorage.setItem('pendingAdmissions', JSON.stringify(next));
    alert('Admission rejected and removed.');
    // Notify other views to refresh counts
    window.dispatchEvent(new Event('dataChanged'));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Manage students, teachers, and system settings
            </p>
            {currentUser && (
              <p className="text-sm text-muted-foreground mt-1">
                {currentUser.name} • {currentUser.email}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="px-3 py-1">
              <Shield className="h-4 w-4 mr-1" />
              Administrator
            </Badge>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{stats.totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UserCheck className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Teachers</p>
                <p className="text-2xl font-bold">{stats.totalTeachers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <School className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Classes</p>
                <p className="text-2xl font-bold">{stats.activeClasses}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UserPlus className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Admissions</p>
                <p className="text-2xl font-bold">{stats.pendingAdmissions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="students" className="space-y-4">
        <TabsList>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="teachers">Teachers</TabsTrigger>
          <TabsTrigger value="admissions">Admissions</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Student Management</CardTitle>
                  <CardDescription>View and manage all registered students</CardDescription>
                </div>
                <AddUserForm
                  userType="student"
                  onAddUser={handleAddStudent}
                  trigger={
                    <Button>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Add Student
                    </Button>
                  }
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="space-y-4">
                {approvedStudents
                  .filter((s) =>
                    !searchTerm || s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.email.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((student) => (
                  <div
                    key={student.id}
                    className="border rounded-lg p-4 hover:bg-muted/40 cursor-pointer transition"
                    onClick={() => { setSelectedStudent(student); setStudentDialogOpen(true); }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{student.name}</h4>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                          {(student.department || student.semester) && (
                            <p className="text-sm text-muted-foreground">
                              {student.department || 'Dept N/A'}{student.semester ? ` • ${student.semester}` : ''}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {student.phone ? `Phone: ${student.phone}` : ''}
                            {student.phone && (student.enrollmentDate || student.approvedAt) ? ' • ' : ''}
                            {student.enrollmentDate ? `Enrolled: ${student.enrollmentDate}` : ''}
                            {(student.enrollmentDate || student.phone) && student.approvedAt ? ' • ' : ''}
                            {student.approvedAt ? `Approved: ${new Date(student.approvedAt).toLocaleString()}` : ''}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2" />
                    </div>
                  </div>
                ))}
                {approvedStudents.length === 0 && (
                  <p className="text-sm text-muted-foreground">No approved students yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        {/* Student Details Dialog */}
        <Dialog open={studentDialogOpen} onOpenChange={setStudentDialogOpen}>
          <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden">
            <div className="bg-zinc-950 text-zinc-100">
              <DialogHeader className="p-6 border-b border-zinc-800">
                <DialogTitle className="text-xl font-semibold">Student Profile</DialogTitle>
              </DialogHeader>
              {selectedStudent && (
                <div className="p-6 space-y-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src={selectedStudent.avatar} />
                      <AvatarFallback>{selectedStudent.name.split(' ').map((n:string)=>n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold">{selectedStudent.name}</h3>
                      <p className="text-sm text-zinc-400">{selectedStudent.email}</p>
                      <p className="text-sm text-zinc-400">
                        {selectedStudent.department || 'Dept N/A'}{selectedStudent.semester ? ` • ${selectedStudent.semester}` : ''}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {selectedStudent.enrollmentDate ? `Enrolled: ${selectedStudent.enrollmentDate}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                      <p className="text-xs text-zinc-400">GPA</p>
                      <p className="text-2xl font-bold mt-1">{(selectedStudent.gpa ?? 8.6).toFixed ? (selectedStudent.gpa ?? 8.6).toFixed(1) : 8.6}</p>
                    </div>
                    <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                      <p className="text-xs text-zinc-400">Courses Completed</p>
                      <p className="text-2xl font-bold mt-1">{selectedStudent.coursesCompleted ?? 12}</p>
                    </div>
                    <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                      <p className="text-xs text-zinc-400">Attendance</p>
                      <div className="mt-2">
                        <Progress value={selectedStudent.attendance ?? 92} className="h-2 bg-zinc-800" />
                        <p className="text-xs text-zinc-400 mt-1">{selectedStudent.attendance ?? 92}% this semester</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                    <h4 className="font-semibold mb-3">Recent Achievements</h4>
                    <ul className="list-disc list-inside text-sm text-zinc-300 space-y-1">
                      <li>Won 1st place in Inter-college Hackathon</li>
                      <li>Published a paper on AI in Education</li>
                      <li>Top performer in Data Structures</li>
                    </ul>
                  </div>

                  <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                    <h4 className="font-semibold mb-3">Advisor Notes</h4>
                    <p className="text-sm text-zinc-300">Shows excellent consistency and collaboration in team projects. Recommended for advanced research electives.</p>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        <TabsContent value="approved" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Approved Users</CardTitle>
              <CardDescription>Recently approved student/teacher accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {approvedUsers.map((user) => (
                  <div key={user.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{user.name}</h4>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="secondary" className="capitalize">{user.type}</Badge>
                          <span>Approved: {new Date(user.approvedAt).toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const subject = encodeURIComponent(`Your ${user.type} account details`);
                            const body = encodeURIComponent(
                              `Hello ${user.name},\n\n` +
                              `Your ${user.type} account has been approved. Here are your login details:\n` +
                              `Email: ${user.email}\n` +
                              `Password: ${user.password}\n\n` +
                              `Thank you,\nINNOVATRIX Admin`
                            );
                            window.open(`mailto:${user.email}?subject=${subject}&body=${body}`, '_blank');
                          }}
                        >
                          Resend Email
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {approvedUsers.length === 0 && (
                  <p className="text-sm text-muted-foreground">No approved users yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teachers" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Teacher Management</CardTitle>
                  <CardDescription>View and manage all teaching staff</CardDescription>
                </div>
                <AddUserForm
                  userType="teacher"
                  onAddUser={handleAddTeacher}
                  trigger={
                    <Button>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Add Teacher
                    </Button>
                  }
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {approvedTeachers.map((teacher) => (
                  <div
                    key={teacher.id}
                    className="border rounded-lg p-4 hover:bg-muted/40 cursor-pointer transition"
                    onClick={() => { setSelectedTeacher(teacher); setTeacherDialogOpen(true); }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={teacher.avatar} />
                          <AvatarFallback>{teacher.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{teacher.name}</h4>
                          <p className="text-sm text-muted-foreground">{teacher.email}</p>
                          {(teacher.department || teacher.designation) && (
                            <p className="text-sm text-muted-foreground">
                              {teacher.department || 'Dept N/A'}{teacher.designation ? ` • ${teacher.designation}` : ''}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {teacher.phone ? `Phone: ${teacher.phone}` : ''}
                            {teacher.phone && (teacher.joinDate || teacher.approvedAt) ? ' • ' : ''}
                            {teacher.joinDate ? `Joined: ${teacher.joinDate}` : ''}
                            {(teacher.joinDate || teacher.phone) && teacher.approvedAt ? ' • ' : ''}
                            {teacher.approvedAt ? `Approved: ${new Date(teacher.approvedAt).toLocaleString()}` : ''}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2" />
                    </div>
                  </div>
                ))}
                {approvedTeachers.length === 0 && (
                  <p className="text-sm text-muted-foreground">No approved teachers yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        {/* Teacher Details Dialog */}
        <Dialog open={teacherDialogOpen} onOpenChange={(open)=>{ setTeacherDialogOpen(open); if(!open) setTeacherEditMode(false); }}>
          <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden">
            <div className="bg-zinc-950 text-zinc-100">
              <DialogHeader className="p-6 border-b border-zinc-800">
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-xl font-semibold">Teacher Profile</DialogTitle>
                  {selectedTeacher && (
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" size="sm" onClick={()=>{
                        const subject = encodeURIComponent(`Message from Admin`);
                        const body = encodeURIComponent(`Hello ${selectedTeacher.name},\n\n`);
                        window.open(`mailto:${selectedTeacher.email}?subject=${subject}&body=${body}`, '_blank');
                      }}>Message</Button>
                      {!teacherEditMode ? (
                        <Button variant="outline" size="sm" onClick={beginTeacherEdit}>Edit</Button>
                      ) : (
                        <>
                          <Button variant="outline" size="sm" onClick={()=>setTeacherEditMode(false)}>Cancel</Button>
                          <Button size="sm" onClick={saveTeacherEdit}>Save</Button>
                        </>
                      )}
                      <Button variant="destructive" size="sm" onClick={deactivateTeacher}>Deactivate</Button>
                    </div>
                  )}
                </div>
              </DialogHeader>
              {selectedTeacher && (
                <div className="p-6 space-y-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src={selectedTeacher.avatar} />
                      <AvatarFallback>{selectedTeacher.name.split(' ').map((n:string)=>n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold">{selectedTeacher.name}</h3>
                      <p className="text-sm text-zinc-400">{selectedTeacher.email}</p>
                      {!teacherEditMode ? (
                        <>
                          <p className="text-sm text-zinc-400">
                            {selectedTeacher.department || 'Dept N/A'}{selectedTeacher.designation ? ` • ${selectedTeacher.designation}` : ''}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {selectedTeacher.joinDate ? `Joined: ${selectedTeacher.joinDate}` : ''}
                          </p>
                        </>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                          <Input placeholder="Department" value={teacherEdit.department}
                            onChange={(e)=>setTeacherEdit((p:any)=>({...p, department: e.target.value}))} />
                          <Input placeholder="Designation" value={teacherEdit.designation}
                            onChange={(e)=>setTeacherEdit((p:any)=>({...p, designation: e.target.value}))} />
                          <Input placeholder="Phone" value={teacherEdit.phone}
                            onChange={(e)=>setTeacherEdit((p:any)=>({...p, phone: e.target.value}))} />
                          <Input type="date" placeholder="Join Date" value={teacherEdit.joinDate}
                            onChange={(e)=>setTeacherEdit((p:any)=>({...p, joinDate: e.target.value}))} />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                      <p className="text-xs text-zinc-400">Avg. Rating</p>
                      <p className="text-2xl font-bold mt-1">{selectedTeacher.rating ?? 4.6}★</p>
                    </div>
                    <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                      <p className="text-xs text-zinc-400">Courses Taught</p>
                      <p className="text-2xl font-bold mt-1">{selectedTeacher.coursesTaught ?? 18}</p>
                    </div>
                    <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                      <p className="text-xs text-zinc-400">Engagement</p>
                      <div className="mt-2">
                        <Progress value={selectedTeacher.engagement ?? 88} className="h-2 bg-zinc-800" />
                        <p className="text-xs text-zinc-400 mt-1">{selectedTeacher.engagement ?? 88}% positive</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                    <h4 className="font-semibold mb-3">Key Highlights</h4>
                    <ul className="list-disc list-inside text-sm text-zinc-300 space-y-1">
                      {((selectedTeacher.highlights as string[]) || [
                        'Mentored 20+ students in research projects',
                        'Conducted national-level workshop on AI/ML',
                        'Published multiple peer-reviewed papers',
                      ]).map((h,i)=>(<li key={i}>{h}</li>))}
                    </ul>
                  </div>

                  <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                    <h4 className="font-semibold mb-3">Details</h4>
                    {/* Tabs for Courses, Feedback, Attendance */}
                    <Tabs defaultValue="courses" className="mt-2">
                      <TabsList className="bg-zinc-800">
                        <TabsTrigger value="courses">Courses</TabsTrigger>
                        <TabsTrigger value="feedback">Feedback</TabsTrigger>
                        <TabsTrigger value="attendance">Attendance</TabsTrigger>
                      </TabsList>
                      <TabsContent value="courses" className="pt-3">
                        <ul className="text-sm text-zinc-300 space-y-1 list-disc list-inside">
                          {((selectedTeacher.courses as string[]) || ['AIML 301 - AI Fundamentals', 'CS 204 - Data Structures', 'CS 450 - Machine Learning']).map((c,i)=>(
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </TabsContent>
                      <TabsContent value="feedback" className="pt-3 space-y-2">
                        {((selectedTeacher.feedback as any[]) || [
                          { by: 'Dept Head', text: 'Excellent classroom engagement and outcomes.' },
                          { by: 'Student Council', text: 'Very supportive and clear explanations.' },
                        ]).map((f, i)=>(
                          <div key={i} className="text-sm text-zinc-300">
                            <span className="text-zinc-400">{f.by}:</span> {f.text}
                          </div>
                        ))}
                      </TabsContent>
                      <TabsContent value="attendance" className="pt-3">
                        <div className="text-sm text-zinc-300">
                          Average class attendance this semester:
                        </div>
                        <div className="mt-2">
                          <Progress value={selectedTeacher.attendance ?? 94} className="h-2 bg-zinc-800" />
                          <p className="text-xs text-zinc-400 mt-1">{selectedTeacher.attendance ?? 94}%</p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        <TabsContent value="admissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Admission Requests</CardTitle>
              <CardDescription>Review and approve new student/teacher registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {admissions.map((admission) => (
                  <div key={admission.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{admission.name}</h4>
                        <p className="text-sm text-muted-foreground">{admission.email}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="secondary" className="capitalize">{admission.type}</Badge>
                          <span>Applied: {new Date(admission.createdAt).toLocaleString()}</span>
                        </div>
                        {admission.type === 'teacher' && admission.details && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Dept: {admission.details.department || 'N/A'} • Designation: {admission.details.designation || 'N/A'} • Phone: {admission.details.phone || 'N/A'}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="capitalize">{admission.status || 'pending'}</Badge>
                        <Button 
                          variant="default" 
                          size="sm"
                          onClick={() => handleApproveAdmission(admission.id)}
                        >
                          Approve
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleRejectAdmission(admission.id)}
                        >
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {admissions.length === 0 && (
                  <p className="text-sm text-muted-foreground">No pending admissions.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Student Engagement</CardTitle>
                <CardDescription>Overall student activity metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Daily Active Users</span>
                    <span className="text-sm text-muted-foreground">0 (0%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Course Completion Rate</span>
                    <span className="text-sm text-muted-foreground">0%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Average Session Duration</span>
                    <span className="text-sm text-muted-foreground">0 minutes</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Performance</CardTitle>
                <CardDescription>Technical metrics and system health</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Server Uptime</span>
                    <span className="text-sm text-muted-foreground">0%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Average Load Time</span>
                    <span className="text-sm text-muted-foreground">0s</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Storage Used</span>
                    <span className="text-sm text-muted-foreground">0 / 0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;