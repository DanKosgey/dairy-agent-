
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminSidebar } from "@/components/AdminSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Calendar,
  Milk,
  Users,
  DollarSign
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const AdminAnalytics = () => {
  // Sample data for charts
  const weeklyData = [
    { day: 'Mon', liters: 450, farmers: 23 },
    { day: 'Tue', liters: 520, farmers: 28 },
    { day: 'Wed', liters: 480, farmers: 25 },
    { day: 'Thu', liters: 590, farmers: 31 },
    { day: 'Fri', liters: 610, farmers: 33 },
    { day: 'Sat', liters: 380, farmers: 19 },
    { day: 'Sun', liters: 320, farmers: 16 }
  ];

  const qualityData = [
    { grade: 'Grade A', count: 85, color: '#16a34a' },
    { grade: 'Grade B', count: 45, color: '#f59e0b' },
    { grade: 'Grade C', count: 12, color: '#ef4444' }
  ];

  const monthlyRevenue = [
    { month: 'Jan', revenue: 485000 },
    { month: 'Feb', revenue: 520000 },
    { month: 'Mar', revenue: 578000 },
    { month: 'Apr', revenue: 612000 },
    { month: 'May', revenue: 645000 },
    { month: 'Jun', revenue: 680000 }
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-dairy-50">
        <AdminSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <SidebarTrigger className="border border-dairy-200" />
              <div>
                <h1 className="text-3xl font-bold text-dairy-900">Analytics Dashboard</h1>
                <p className="text-dairy-600">Comprehensive insights and performance metrics</p>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Weekly Collection</CardTitle>
                <Milk className="h-4 w-4 text-dairy-green" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">3,350L</div>
                <p className="text-xs text-dairy-600">
                  <span className="text-dairy-green">+12%</span> from last week
                </p>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Active Farmers</CardTitle>
                <Users className="h-4 w-4 text-dairy-blue" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">127</div>
                <p className="text-xs text-dairy-600">
                  <span className="text-dairy-green">+8%</span> this month
                </p>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Revenue (June)</CardTitle>
                <DollarSign className="h-4 w-4 text-dairy-amber" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">KSh 680K</div>
                <p className="text-xs text-dairy-600">
                  <span className="text-dairy-green">+5.4%</span> from May
                </p>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Quality Score</CardTitle>
                <TrendingUp className="h-4 w-4 text-dairy-green" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">4.2/5.0</div>
                <p className="text-xs text-dairy-600">
                  <span className="text-dairy-green">+0.3</span> improvement
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-dairy-blue" />
                  Weekly Collection Trends
                </CardTitle>
                <CardDescription>Daily milk collection and farmer participation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="liters" stroke="#16a34a" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <PieChart className="h-5 w-5 mr-2 text-dairy-green" />
                  Quality Distribution
                </CardTitle>
                <CardDescription>Milk quality grades breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie 
                      data={qualityData} 
                      dataKey="count" 
                      nameKey="grade" 
                      cx="50%" 
                      cy="50%" 
                      outerRadius={80}
                    >
                      {qualityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-4 mt-4">
                  {qualityData.map((item) => (
                    <div key={item.grade} className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm text-dairy-700">{item.grade}: {item.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-dairy-amber" />
                  Monthly Revenue Growth
                </CardTitle>
                <CardDescription>Revenue trends over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`KSh ${(value as number).toLocaleString()}`, 'Revenue']} />
                    <Bar dataKey="revenue" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-dairy-blue" />
                  Farmer Participation
                </CardTitle>
                <CardDescription>Daily active farmers this week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="farmers" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Performance Summary */}
          <Card className="border-dairy-200 mt-8">
            <CardHeader>
              <CardTitle className="text-dairy-900">Performance Summary</CardTitle>
              <CardDescription>Key insights and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-dairy-green mb-2">85%</div>
                  <p className="text-sm text-dairy-600">Grade A Quality Rate</p>
                  <p className="text-xs text-dairy-500 mt-1">Above target of 80%</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-dairy-blue mb-2">26.4L</div>
                  <p className="text-sm text-dairy-600">Average per Farmer</p>
                  <p className="text-xs text-dairy-500 mt-1">Daily collection average</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-dairy-amber mb-2">98%</div>
                  <p className="text-sm text-dairy-600">Payment Success Rate</p>
                  <p className="text-xs text-dairy-500 mt-1">On-time payments</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AdminAnalytics;
