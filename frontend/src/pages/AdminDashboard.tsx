import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AdminSidebar } from "@/components/AdminSidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { 
  Users, 
  Milk, 
  DollarSign, 
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Wheat,
  Tractor,
  Leaf,
  BarChart3,
  Home,
  Bot,
  ArrowRight
} from "lucide-react";
import { dummyDashboardStats, dummyFarmers, dummyCollections, dummyPayments } from "@/data/dummyData";
import { Link } from "react-router-dom";
import { logger } from '../lib/logger';
import { useEffect } from 'react';

const AdminDashboard = () => {
  const stats = dummyDashboardStats;
  const recentCollections = dummyCollections.slice(0, 5);
  const pendingKYC = dummyFarmers.filter(f => f.kycStatus === 'pending');
  const pendingPayments = dummyPayments.filter(p => p.status === 'pending');

  useEffect(() => {
    logger.info('Admin Dashboard page loaded');
    return () => {
      logger.debug('Admin Dashboard page unmounted');
    };
  }, []);

  // Add logging for data fetching
  const fetchDashboardData = async () => {
    logger.time('Fetch Dashboard Data');
    try {
      // existing fetch code
      logger.info('Dashboard data fetched successfully');
    } catch (error) {
      logger.error('Error fetching dashboard data', error);
    }
    logger.timeEnd('Fetch Dashboard Data');
  };

  // Add performance monitoring
  logger.time('Dashboard Render');
  // ...existing render code...
  logger.timeEnd('Dashboard Render');

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <AdminSidebar />
        
        <SidebarInset className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-white/90 backdrop-blur-sm border-b border-green-200 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
                  Farm Operations Dashboard
                </h1>
                <p className="text-green-600 flex items-center gap-1 mt-1">
                  <Wheat className="h-4 w-4" />
                  Comprehensive dairy farm management & analytics
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Badge className="bg-green-100 text-green-700 border-green-200 px-3 py-1">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  System Operational
                </Badge>
                <Link to="/">
                  <Button variant="outline" className="border-green-300 hover:bg-green-50 text-green-700">
                    <Home className="h-4 w-4 mr-2" />
                    Home
                  </Button>
                </Link>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto p-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="border-green-200 hover:shadow-xl transition-all bg-gradient-to-br from-white to-green-50/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Registered Farmers</CardTitle>
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">{stats.totalFarmers}</div>
                  <p className="text-xs text-green-600 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    <span className="text-emerald-600">+12%</span> from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="border-green-200 hover:shadow-xl transition-all bg-gradient-to-br from-white to-emerald-50/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Daily Collection</CardTitle>
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <Milk className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">{stats.todayLiters}L</div>
                  <p className="text-xs text-green-600 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    <span className="text-emerald-600">+8%</span> from yesterday
                  </p>
                </CardContent>
              </Card>

              <Card className="border-green-200 hover:shadow-xl transition-all bg-gradient-to-br from-white to-teal-50/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Monthly Revenue</CardTitle>
                  <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">
                    KSh {stats.totalRevenue.toLocaleString()}
                  </div>
                  <p className="text-xs text-green-600 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    <span className="text-emerald-600">+15%</span> growth
                  </p>
                </CardContent>
              </Card>

              <Card className="border-green-200 hover:shadow-xl transition-all bg-gradient-to-br from-white to-orange-50/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Pending Verification</CardTitle>
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">{stats.pendingKYC}</div>
                  <p className="text-xs text-orange-600">
                    Requires immediate attention
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center">
                    <Tractor className="h-5 w-5 mr-2 text-green-600" />
                    Farm Performance Metrics
                  </CardTitle>
                  <CardDescription>
                    Weekly production targets and quality achievements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-700 flex items-center">
                          <Milk className="h-4 w-4 mr-1 text-green-600" />
                          Weekly Collection Goal
                        </span>
                        <span className="text-gray-900 font-medium">
                          {stats.weekLiters}L / 4000L
                        </span>
                      </div>
                      <Progress value={(stats.weekLiters / 4000) * 100} className="h-3" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-700 flex items-center">
                          <BarChart3 className="h-4 w-4 mr-1 text-emerald-600" />
                          Average Quality Score
                        </span>
                        <span className="text-gray-900 font-medium">{stats.avgQuality}/5.0</span>
                      </div>
                      <Progress value={(stats.avgQuality / 5) * 100} className="h-3" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-700 flex items-center">
                          <Users className="h-4 w-4 mr-1 text-teal-600" />
                          Farmer Participation
                        </span>
                        <span className="text-gray-900 font-medium">89%</span>
                      </div>
                      <Progress value={89} className="h-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center">
                    <Leaf className="h-5 w-5 mr-2 text-emerald-600" />
                    Real-time Farm Activity
                  </CardTitle>
                  <CardDescription>
                    Latest system activities and important alerts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-sm p-3 bg-green-50 rounded-lg border border-green-200">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-gray-700">KYC approved for Mary Wanjiku</span>
                      <span className="text-green-500 text-xs ml-auto">2m ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <Milk className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-700">Collection recorded: 28.5L Grade A</span>
                      <span className="text-blue-500 text-xs ml-auto">15m ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                      <DollarSign className="h-4 w-4 text-emerald-600" />
                      <span className="text-gray-700">Payment processed: KSh 45,408</span>
                      <span className="text-emerald-500 text-xs ml-auto">1h ago</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <XCircle className="h-4 w-4 text-orange-600" />
                      <span className="text-gray-700">Quality review required for batch #247</span>
                      <span className="text-orange-500 text-xs ml-auto">3h ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Assistant Promotion Section */}
            <div className="mb-8">
              <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl font-bold text-blue-900 flex items-center gap-2">
                        <Bot className="h-6 w-6 text-blue-600" />
                        AI-Powered Executive Intelligence
                      </CardTitle>
                      <CardDescription className="text-blue-700 mt-2">
                        Access advanced analytics, predictive insights, and strategic decision support for optimal farm management
                      </CardDescription>
                    </div>
                    <Link to="/admin/ai">
                      <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                        Launch AI Center
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900">Strategic Analytics</p>
                        <p className="text-sm text-blue-700">Cross-farm performance insights</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900">Predictive Intelligence</p>
                        <p className="text-sm text-blue-700">Revenue & production forecasts</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900">Risk Assessment</p>
                        <p className="text-sm text-blue-700">Anomaly detection & alerts</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center justify-between">
                    <span className="flex items-center">
                      <Users className="h-5 w-5 mr-2 text-orange-600" />
                      Farmer Applications
                    </span>
                    <Badge className="bg-orange-100 text-orange-700 border-orange-200">
                      {pendingKYC.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingKYC.slice(0, 3).map((farmer) => (
                      <div key={farmer.id} className="flex items-center justify-between p-3 border border-green-200 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50">
                        <div>
                          <p className="font-medium text-gray-900">{farmer.name}</p>
                          <p className="text-sm text-gray-600">{farmer.phone}</p>
                        </div>
                        <Badge variant="outline" className="border-orange-300 text-orange-700">
                          Review
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Link to="/admin/kyc">
                    <Button className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                      Process Applications
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center">
                    <Milk className="h-5 w-5 mr-2 text-green-600" />
                    Latest Collections
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentCollections.slice(0, 3).map((collection) => (
                      <div key={collection.id} className="flex items-center justify-between p-3 border border-green-200 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50">
                        <div>
                          <p className="font-medium text-gray-900">{collection.farmerName}</p>
                          <p className="text-sm text-gray-600">{collection.liters}L collected</p>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border-green-200">
                          Grade {collection.qualityGrade}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Link to="/admin/collections">
                    <Button variant="outline" className="w-full mt-4 border-green-300 text-green-700 hover:bg-green-50">
                      View All Collections
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center justify-between">
                    <span className="flex items-center">
                      <DollarSign className="h-5 w-5 mr-2 text-emerald-600" />
                      Payment Queue
                    </span>
                    <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                      {pendingPayments.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingPayments.slice(0, 3).map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-3 border border-green-200 rounded-lg bg-gradient-to-r from-teal-50 to-cyan-50">
                        <div>
                          <p className="font-medium text-gray-900">{payment.farmerName}</p>
                          <p className="text-sm text-gray-600">KSh {payment.totalAmount.toLocaleString()}</p>
                        </div>
                        <Badge variant="outline" className="border-emerald-300 text-emerald-700">
                          Process
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Link to="/admin/payments">
                    <Button variant="outline" className="w-full mt-4 border-green-300 text-green-700 hover:bg-green-50">
                      Process Payments
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;
