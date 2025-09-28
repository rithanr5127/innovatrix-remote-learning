import Dashboard from "@/components/Dashboard";
import LearningPortal from "@/components/LearningPortal";
import StudentProfile from "@/components/StudentProfile";
import LiveClasses from "@/components/LiveClasses";
import DownloadsPage from "@/components/DownloadsPage";
import StudentSettings from "@/components/StudentSettings";
import CodePlayground from "@/components/CodePlayground";

interface IndexProps {
  currentPage: string;
}

const Index = ({ currentPage }: IndexProps) => {
  const renderCurrentPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "courses":
        return <LearningPortal />;
      case "profile":
        return <StudentProfile />;
      case "settings":
        return <StudentSettings />;
      case "live":
        return <LiveClasses />;
      case "playground":
        return <CodePlayground />;
      case "downloads":
        return <DownloadsPage />;
      default:
        return <Dashboard />;
    }
  };

  return renderCurrentPage();
};

export default Index;
