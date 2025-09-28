import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Video, 
  VideoOff,
  Mic, 
  MicOff,
  Users, 
  MessageCircle,
  Hand,
  Settings,
  Calendar,
  Clock,
  Signal,
  Wifi,
  Play,
  Volume2,
  VolumeX,
  Phone,
  PhoneOff,
  Camera,
  CameraOff
} from "lucide-react";

const LiveClasses = () => {
  const [isInClass, setIsInClass] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [audioOnly, setAudioOnly] = useState(true);

  const liveClasses = [
    {
      id: 1,
      title: "VLSI Design Fundamentals",
      instructor: "Prof. Amit Patel",
      subject: "Digital Design",
      time: "2:00 PM - 3:30 PM",
      date: "Today",
      status: "live",
      participants: 45,
      duration: "90 min",
      recordingAvailable: true
    },
    {
      id: 2,
      title: "AI Workshop: Neural Networks",
      instructor: "Dr. Priya Sharma",
      subject: "Machine Learning",
      time: "4:00 PM - 5:00 PM",
      date: "Today",
      status: "upcoming",
      participants: 32,
      duration: "60 min",
      recordingAvailable: false
    },
    {
      id: 3,
      title: "Renewable Energy Case Studies",
      instructor: "Dr. Sunita Kumar",
      subject: "Energy Systems",
      time: "10:00 AM - 11:30 AM",
      date: "Tomorrow",
      status: "scheduled",
      participants: 28,
      duration: "90 min",
      recordingAvailable: true
    }
  ];

  const chatMessages = [
    { id: 1, user: "Priya S.", message: "Can you explain the concept again?", time: "2:15 PM" },
    { id: 2, user: "Instructor", message: "Sure, let me draw a diagram", time: "2:16 PM" },
    { id: 3, user: "Raj M.", message: "Audio is clear, thank you!", time: "2:17 PM" }
  ];

  if (isInClass) {
    return (
      <div className="min-h-screen bg-background">
        {/* Video/Audio Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-screen">
          {/* Main Content Area */}
          <div className="lg:col-span-3 bg-black rounded-lg relative overflow-hidden">
            {audioOnly ? (
              // Audio-only mode
              <div className="h-full flex items-center justify-center bg-gradient-primary text-white">
                <div className="text-center">
                  <Avatar className="h-32 w-32 mx-auto mb-4">
                    <AvatarImage src="/placeholder-instructor.jpg" />
                    <AvatarFallback className="text-2xl">AP</AvatarFallback>
                  </Avatar>
                  <h2 className="text-2xl font-bold mb-2">Prof. Amit Patel</h2>
                  <p className="text-lg opacity-90">VLSI Design Fundamentals</p>
                  <div className="flex items-center justify-center mt-4">
                    <Volume2 className="h-6 w-6 mr-2" />
                    <span>Audio Mode - Low Bandwidth</span>
                  </div>
                </div>
              </div>
            ) : (
              // Video mode placeholder
              <div className="h-full bg-gray-900 flex items-center justify-center text-white">
                <div className="text-center">
                  <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Video feed would appear here</p>
                  <p className="text-sm opacity-75">Switch to video mode when bandwidth allows</p>
                </div>
              </div>
            )}

            {/* Connection Status */}
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-black/50 text-white border-white/20">
                <Signal className="h-3 w-3 mr-1" />
                Low Bandwidth
              </Badge>
            </div>

            {/* Participant Count */}
            <div className="absolute top-4 right-4">
              <Badge variant="secondary" className="bg-black/50 text-white border-white/20">
                <Users className="h-3 w-3 mr-1" />
                45 participants
              </Badge>
            </div>

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center space-x-4 bg-black/70 rounded-full px-6 py-3">
                <Button
                  size="sm"
                  variant="ghost"
                  className={`rounded-full ${isMuted ? 'bg-red-500 text-white' : 'bg-white/20 text-white'}`}
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                
                <Button
                  size="sm"
                  variant="ghost"
                  className={`rounded-full ${audioOnly ? 'bg-white/20 text-white' : 'bg-blue-500 text-white'}`}
                  onClick={() => setAudioOnly(!audioOnly)}
                >
                  {audioOnly ? <Volume2 className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                </Button>

                <Button
                  size="sm"
                  variant="ghost"
                  className={`rounded-full ${handRaised ? 'bg-yellow-500 text-white' : 'bg-white/20 text-white'}`}
                  onClick={() => setHandRaised(!handRaised)}
                >
                  <Hand className="h-4 w-4" />
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  className="rounded-full"
                  onClick={() => setIsInClass(false)}
                >
                  <PhoneOff className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Chat Sidebar */}
          <div className="bg-white border rounded-lg flex flex-col">
            <div className="p-4 border-b">
              <h3 className="font-semibold flex items-center">
                <MessageCircle className="h-4 w-4 mr-2" />
                Live Chat
              </h3>
            </div>
            
            <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-96">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium">{msg.user}</span>
                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-sm bg-muted p-2 rounded">{msg.message}</p>
                </div>
              ))}
            </div>

            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 text-sm border rounded"
                />
                <Button size="sm">Send</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Live Classes</h1>
        <p className="text-muted-foreground">Join live sessions and interactive classes</p>
      </div>

      {/* Live Classes Grid */}
      <div className="space-y-4">
        {liveClasses.map((classItem) => (
          <Card key={classItem.id} className="shadow-card">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold">{classItem.title}</h3>
                    <Badge 
                      variant={
                        classItem.status === 'live' ? 'destructive' : 
                        classItem.status === 'upcoming' ? 'default' : 'secondary'
                      }
                      className={classItem.status === 'live' ? 'animate-pulse' : ''}
                    >
                      {classItem.status === 'live' ? 'LIVE' : 
                       classItem.status === 'upcoming' ? 'STARTING SOON' : 'SCHEDULED'}
                    </Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-3">{classItem.instructor} • {classItem.subject}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {classItem.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {classItem.time}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {classItem.participants} students
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-2 md:items-end">
                  {classItem.status === 'live' && (
                    <Button 
                      onClick={() => setIsInClass(true)}
                      className="bg-gradient-primary hover:opacity-90"
                    >
                      <Video className="h-4 w-4 mr-2" />
                      Join Live Class
                    </Button>
                  )}
                  
                  {classItem.status === 'upcoming' && (
                    <Button variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      Set Reminder
                    </Button>
                  )}

                  {classItem.status === 'scheduled' && (
                    <Button variant="secondary">
                      <Calendar className="h-4 w-4 mr-2" />
                      Add to Calendar
                    </Button>
                  )}

                  {classItem.recordingAvailable && (
                    <Button variant="outline" size="sm">
                      <Play className="h-3 w-3 mr-1" />
                      Recording Available
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bandwidth Optimization Notice */}
      <Card className="shadow-card border-accent/20">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Wifi className="h-5 w-5 text-accent mt-0.5" />
            <div>
              <h4 className="font-semibold text-accent">Bandwidth Optimization</h4>
              <p className="text-sm text-muted-foreground mt-1">
                All live classes are optimized for low bandwidth connections. Audio-only mode is automatically enabled 
                to ensure clear communication. Video can be enabled when your connection allows.
              </p>
              <div className="flex gap-2 mt-3">
                <Badge variant="outline" className="text-xs">
                  <Volume2 className="h-3 w-3 mr-1" />
                  Audio Priority
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <Signal className="h-3 w-3 mr-1" />
                  Adaptive Quality
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LiveClasses;