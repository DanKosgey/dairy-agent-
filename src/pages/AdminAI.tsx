
import { AdminSidebar } from "@/components/AdminSidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Bot,
  Home,
  CheckCircle,
  Wheat,
  Zap,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import AdminAI from "@/components/AdminAI";

const AdminAIPage = () => {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <AdminSidebar />
        
        <SidebarInset className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-white/90 backdrop-blur-sm border-b border-blue-200 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                  Executive AI Intelligence Center
                </h1>
                <p className="text-blue-600 flex items-center gap-1 mt-1">
                  <Bot className="h-4 w-4" />
                  Advanced analytics & strategic decision support
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Badge className="bg-green-100 text-green-700 border-green-200 px-3 py-1 animate-pulse">
                  <Zap className="h-3 w-3 mr-1" />
                  AI Online
                </Badge>
                <Badge className="bg-blue-100 text-blue-700 border-blue-200 px-3 py-1">
                  <Clock className="h-3 w-3 mr-1" />
                  Real-time
                </Badge>
                <Link to="/admin">
                  <Button variant="outline" className="border-blue-300 hover:bg-blue-50 text-blue-700">
                    <Home className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-7xl mx-auto">
              <AdminAI />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default AdminAIPage;
