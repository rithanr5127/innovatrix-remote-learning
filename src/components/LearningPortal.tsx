import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Search, 
  Filter,
  Play,
  Download,
  Clock,
  Users,
  Star,
  Award,
  FileText,
  Video,
  Headphones,
  Wifi
} from "lucide-react";

const LearningPortal = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const courses = [
    {
      id: 1,
      title: "Artificial Intelligence Fundamentals",
      instructor: "Dr. Priya Sharma",
      duration: "12 weeks",
      students: 245,
      rating: 4.8,
      progress: 65,
      category: "ai",
      level: "Beginner",
      description: "Learn the basics of AI, machine learning, and neural networks with practical examples.",
      lessons: 24,
      downloadSize: "2.1 GB",
      thumbnail: "/api/placeholder/300/200"
    },
    {
      id: 2,
      title: "VLSI Design and Verification",
      instructor: "Prof. Amit Patel",
      duration: "16 weeks",
      students: 156,
      rating: 4.7,
      progress: 35,
      category: "vlsi",
      level: "Advanced",
      description: "Comprehensive course on VLSI design, layout, and verification techniques.",
      lessons: 32,
      downloadSize: "3.4 GB",
      thumbnail: "/api/placeholder/300/200"
    },
    {
      id: 3,
      title: "Renewable Energy Systems",
      instructor: "Dr. Sunita Kumar",
      duration: "10 weeks",
      students: 189,
      rating: 4.9,
      progress: 80,
      category: "energy",
      level: "Intermediate",
      description: "Solar, wind, and hydroelectric power systems design and implementation.",
      lessons: 20,
      downloadSize: "1.8 GB",
      thumbnail: "/api/placeholder/300/200"
    },
    {
      id: 4,
      title: "Digital Signal Processing",
      instructor: "Prof. Raj Mehta",
      duration: "14 weeks",
      students: 134,
      rating: 4.6,
      progress: 20,
      category: "dsp",
      level: "Advanced",
      description: "Digital filters, FFT, and signal analysis with MATLAB implementations.",
      lessons: 28,
      downloadSize: "2.7 GB",
      thumbnail: "/api/placeholder/300/200"
    }
  ];

  const categories = [
    { id: "all", label: "All Courses", count: 25 },
    { id: "ai", label: "Artificial Intelligence", count: 8 },
    { id: "vlsi", label: "VLSI Design", count: 6 },
    { id: "energy", label: "Renewable Energy", count: 5 },
    { id: "dsp", label: "Signal Processing", count: 6 }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Learning Portal</h1>
          <p className="text-muted-foreground">Access your courses and explore new subjects</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses or instructors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="md:w-auto">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      <Tabs defaultValue="enrolled" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="enrolled">My Courses</TabsTrigger>
          <TabsTrigger value="available">Browse Courses</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="enrolled" className="space-y-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="text-xs"
              >
                {category.label}
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="shadow-card hover:shadow-elevated transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-xs">
                      {course.level}
                    </Badge>
                    <div className="flex items-center">
                      <Star className="h-3 w-3 text-yellow-500 mr-1" />
                      <span className="text-xs">{course.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{course.instructor}</p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {course.description}
                  </p>

                  {/* Course Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  {/* Course Stats */}
                  <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      {course.students} students
                    </div>
                    <div className="flex items-center">
                      <Video className="h-3 w-3 mr-1" />
                      {course.lessons} lessons
                    </div>
                    <div className="flex items-center">
                      <Download className="h-3 w-3 mr-1" />
                      {course.downloadSize}
                    </div>
                  </div>

                  {/* Bandwidth Options */}
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="text-xs font-medium mb-2">Download Options</p>
                    <div className="space-y-1">
                      <Button size="sm" variant="outline" className="w-full text-xs justify-start">
                        <Headphones className="h-3 w-3 mr-2" />
                        Audio Only (150 MB)
                      </Button>
                      <Button size="sm" variant="outline" className="w-full text-xs justify-start">
                        <Wifi className="h-3 w-3 mr-2" />
                        Low Quality (500 MB)
                      </Button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Play className="h-3 w-3 mr-1" />
                      Continue
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="available" className="space-y-4">
          <div className="text-center py-8">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">Explore New Courses</h3>
            <p className="text-muted-foreground">Browse available courses to expand your knowledge</p>
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="text-center py-8">
            <Award className="h-12 w-12 mx-auto text-success mb-4" />
            <h3 className="text-lg font-medium">Completed Courses</h3>
            <p className="text-muted-foreground">View your achievements and certificates</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LearningPortal;