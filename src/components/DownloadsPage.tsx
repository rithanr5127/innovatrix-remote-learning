import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Download,
  Search,
  Filter,
  FileText,
  Video,
  Headphones,
  CheckCircle,
  Clock,
  Pause,
  Play,
  Trash2,
  FolderOpen,
  HardDrive,
  Wifi,
  WifiOff
} from "lucide-react";

const DownloadsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const downloadItems = [
    {
      id: 1,
      title: "AI Fundamentals - Module 5: Neural Networks",
      type: "video",
      size: "450 MB",
      originalSize: "1.2 GB",
      quality: "720p",
      downloadedSize: "450 MB",
      progress: 100,
      status: "completed",
      course: "Artificial Intelligence",
      downloadDate: "2024-01-15",
      duration: "45 min"
    },
    {
      id: 2,
      title: "VLSI Lab Manual and Exercises",
      type: "document",
      size: "25 MB",
      originalSize: "25 MB",
      quality: "PDF",
      downloadedSize: "15 MB",
      progress: 60,
      status: "downloading",
      course: "VLSI Design",
      downloadDate: "2024-01-16",
      duration: null
    },
    {
      id: 3,
      title: "Renewable Energy - Audio Lecture Series",
      type: "audio",
      size: "120 MB",
      originalSize: "120 MB",
      quality: "MP3",
      downloadedSize: "120 MB",
      progress: 100,
      status: "completed",
      course: "Renewable Energy",
      downloadDate: "2024-01-14",
      duration: "180 min"
    },
    {
      id: 4,
      title: "DSP Assignment Templates",
      type: "document",
      size: "5 MB",
      originalSize: "5 MB",
      quality: "ZIP",
      downloadedSize: "0 MB",
      progress: 0,
      status: "queued",
      course: "Digital Signal Processing",
      downloadDate: null,
      duration: null
    }
  ];

  const storageStats = {
    used: 2.3,
    total: 8.0,
    available: 5.7
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />;
      case "audio": return <Headphones className="h-4 w-4" />;
      case "document": return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-success";
      case "downloading": return "text-primary";
      case "paused": return "text-accent";
      case "queued": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4 text-success" />;
      case "downloading": return <Download className="h-4 w-4 text-primary animate-bounce" />;
      case "paused": return <Pause className="h-4 w-4 text-accent" />;
      case "queued": return <Clock className="h-4 w-4 text-muted-foreground" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const filteredItems = downloadItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.course.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Downloads</h1>
          <p className="text-muted-foreground">Manage your offline content and downloads</p>
        </div>

        {/* Connection Status */}
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="flex items-center">
            <Wifi className="h-3 w-3 mr-1" />
            Connected
          </Badge>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download All
          </Button>
        </div>
      </div>

      {/* Storage Stats */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <HardDrive className="h-4 w-4 mr-2" />
              <span className="font-medium">Device Storage</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {storageStats.used} GB of {storageStats.total} GB used
            </span>
          </div>
          <Progress value={(storageStats.used / storageStats.total) * 100} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>{storageStats.available} GB available</span>
            <span>{Math.round((storageStats.used / storageStats.total) * 100)}% used</span>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search downloads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
          >
            All
          </Button>
          <Button
            variant={selectedCategory === "video" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("video")}
          >
            Videos
          </Button>
          <Button
            variant={selectedCategory === "audio" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("audio")}
          >
            Audio
          </Button>
          <Button
            variant={selectedCategory === "document" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("document")}
          >
            Documents
          </Button>
        </div>
      </div>

      <Tabs defaultValue="downloads" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="downloads">My Downloads</TabsTrigger>
          <TabsTrigger value="available">Available Content</TabsTrigger>
        </TabsList>

        <TabsContent value="downloads" className="space-y-4">
          {/* Downloads List */}
          <div className="space-y-3">
            {filteredItems.map((item) => (
              <Card key={item.id} className="shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 p-2 bg-muted rounded-lg">
                      {getTypeIcon(item.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-medium text-sm md:text-base line-clamp-1">
                            {item.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">{item.course}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(item.status)}
                          <span className={`text-xs font-medium capitalize ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      {item.status === "downloading" && (
                        <div className="mb-2">
                          <Progress value={item.progress} className="h-1.5" />
                          <div className="flex justify-between text-xs text-muted-foreground mt-1">
                            <span>{item.downloadedSize} / {item.size}</span>
                            <span>{item.progress}%</span>
                          </div>
                        </div>
                      )}

                      {/* File Info */}
                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-3">
                        <span>Size: {item.size}</span>
                        <span>Quality: {item.quality}</span>
                        {item.duration && <span>Duration: {item.duration}</span>}
                        {item.downloadDate && (
                          <span>Downloaded: {new Date(item.downloadDate).toLocaleDateString()}</span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {item.status === "completed" && (
                          <>
                            <Button size="sm" variant="outline">
                              <Play className="h-3 w-3 mr-1" />
                              Open
                            </Button>
                            <Button size="sm" variant="outline">
                              <FolderOpen className="h-3 w-3 mr-1" />
                              Show in Folder
                            </Button>
                          </>
                        )}
                        
                        {item.status === "downloading" && (
                          <Button size="sm" variant="outline">
                            <Pause className="h-3 w-3 mr-1" />
                            Pause
                          </Button>
                        )}
                        
                        {item.status === "paused" && (
                          <Button size="sm" variant="outline">
                            <Play className="h-3 w-3 mr-1" />
                            Resume
                          </Button>
                        )}
                        
                        {item.status === "queued" && (
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />
                            Start Download
                          </Button>
                        )}

                        <Button size="sm" variant="outline" className="text-destructive">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="available" className="space-y-4">
          <div className="text-center py-8">
            <Download className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">Browse Available Content</h3>
            <p className="text-muted-foreground">Discover new materials to download for offline learning</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Bandwidth Tips */}
      <Card className="shadow-card border-accent/20">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Wifi className="h-5 w-5 text-accent mt-0.5" />
            <div>
              <h4 className="font-semibold text-accent">Smart Download Tips</h4>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>• Download during off-peak hours for faster speeds</li>
                <li>• Audio-only content uses 70% less data than video</li>
                <li>• Downloaded content works completely offline</li>
                <li>• Lower quality options available for limited storage</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DownloadsPage;