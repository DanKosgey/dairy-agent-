import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { 
  Milk, 
  DollarSign, 
  Calendar,
  TrendingUp,
  CheckCircle,
  Camera,
  MapPin,
  Clock,
  Bot,
  Wheat,
  Tractor,
  BarChart3
} from "lucide-react";
import { dummyFarmers, dummyCollections, dummyPayments } from "@/data/dummyData";
import FarmAI from "@/components/FarmAI";
import { logger } from '../lib/logger';
import { useEffect } from 'react';

const FarmerPortal = () => {
  useEffect(() => {
    logger.info('Farmer Portal page loaded');
    return () => {
      logger.debug('Farmer Portal page unmounted');
    };
  }, []);

  // Add logging for data fetching
  const fetchFarmerData = async () => {
    logger.time('Fetch Farmer Data');
    try {
      // existing fetch code
      logger.info('Farmer data fetched successfully');
    } catch (error) {
      logger.error('Error fetching farmer data', error);
    }
    logger.timeEnd('Fetch Farmer Data');
  };

  // Add logging for form submissions
  const handleSubmit = async (data: any) => {
    logger.time('Form Submission');
    try {
      // existing submission code
      logger.info('Form submitted successfully', { formData: data });
    } catch (error) {
      logger.error('Error submitting form', error);
    }
    logger.timeEnd('Form Submission');
  };

  // Add performance monitoring
  logger.time('Farmer Portal Render');
  // Using dummy data for the first farmer
  const farmer = dummyFarmers[0];
  const farmerCollections = dummyCollections.filter(c => c.farmerId === farmer.id);
  const farmerPayments = dummyPayments.filter(p => p.farmerId === farmer.id);
  const recentCollections = farmerCollections.slice(0, 5);
  const totalLitersThisMonth = farmerCollections
    .filter(c => new Date(c.timestamp).getMonth() === new Date().getMonth())
    .reduce((sum, c) => sum + c.liters, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="border-b border-green-200 bg-white/90 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Milk className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
                  Farmer Dashboard
                </h1>
                <p className="text-green-600 flex items-center gap-1">
                  <Wheat className="h-3 w-3" />
                  Welcome back, {farmer.name}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-green-100 text-green-700 border-green-200">
                <CheckCircle className="h-3 w-3 mr-1" />
                Verified Farmer
              </Badge>
              <Link to="/">
                <Button variant="outline" className="border-green-300 hover:bg-green-50 text-green-700">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-green-200 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-green-50/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">This Month</CardTitle>
              <Milk className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{totalLitersThisMonth}L</div>
              <p className="text-xs text-green-600">
                <span className="text-emerald-600">+12%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-emerald-50/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                KSh {farmerPayments.reduce((sum, p) => sum + p.totalAmount, 0).toLocaleString()}
              </div>
              <p className="text-xs text-green-600">
                <span className="text-emerald-600">+8%</span> growth rate
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-teal-50/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Average Quality</CardTitle>
              <TrendingUp className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">Grade A</div>
              <p className="text-xs text-green-600">
                <span className="text-emerald-600">Excellent</span> quality score
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-blue-50/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Deliveries</CardTitle>
              <Calendar className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{farmerCollections.length}</div>
              <p className="text-xs text-green-600">Total collections</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Collections */}
          <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-gray-900 flex items-center">
                <Tractor className="h-5 w-5 mr-2 text-green-600" />
                Recent Collections
              </CardTitle>
              <CardDescription>Your latest milk deliveries and quality grades</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentCollections.map((collection) => (
                  <div key={collection.id} className="flex items-center justify-between p-4 border border-green-200 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                        <Milk className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{collection.liters}L delivered</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(collection.timestamp).toLocaleDateString()}</span>
                          <MapPin className="h-3 w-3 ml-2" />
                          <span>Collection Center</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-700 border-green-200 mb-1">
                        Grade {collection.qualityGrade}
                      </Badge>
                      <div className="flex items-center text-xs text-gray-500">
                        <Camera className="h-3 w-3 mr-1" />
                        <span>Verified</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 border-green-300 text-green-700 hover:bg-green-50">
                View All Collections
              </Button>
            </CardContent>
          </Card>

          {/* Payment History */}
          <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-gray-900 flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-emerald-600" />
                Payment History
              </CardTitle>
              <CardDescription>Track your earnings and payment status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {farmerPayments.slice(0, 4).map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 border border-green-200 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          KSh {payment.totalAmount.toLocaleString()}
                        </p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Clock className="h-3 w-3" />
                          <span>{payment.paidAt ? new Date(payment.paidAt).toLocaleDateString() : 'Pending'}</span>
                          <span>•</span>
                          <span>{payment.totalLiters}L @ KSh {payment.ratePerLiter}/L</span>
                        </div>
                      </div>
                    </div>
                    <Badge 
                      className={
                        payment.status === 'paid' 
                          ? "bg-green-100 text-green-700 border-green-200"
                          : "bg-yellow-100 text-yellow-700 border-yellow-200"
                      }
                    >
                      {payment.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 border-green-300 text-green-700 hover:bg-green-50">
                View Payment Details
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-gray-900 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Monthly Performance
              </CardTitle>
              <CardDescription>Track your progress and goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-700">Monthly Target</span>
                    <span className="text-gray-900 font-medium">{totalLitersThisMonth}L / 800L</span>
                  </div>
                  <Progress value={(totalLitersThisMonth / 800) * 100} className="h-3" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-700">Quality Score</span>
                    <span className="text-gray-900 font-medium">4.8/5.0</span>
                  </div>
                  <Progress value={96} className="h-3" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-700">Consistency</span>
                    <span className="text-gray-900 font-medium">28/30 days</span>
                  </div>
                  <Progress value={93} className="h-3" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Farm Insights */}
          <Card className="border-green-200 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-gray-900 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                Farm Insights
              </CardTitle>
              <CardDescription>AI-powered recommendations for your farm</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-800">Production Trending Up</span>
                  </div>
                  <p className="text-sm text-green-700">
                    Your milk production has increased by 12% this month. Keep up the excellent work!
                  </p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Quality Excellence</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Consistent Grade A quality. Your feeding practices are showing great results.
                  </p>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    <span className="font-medium text-emerald-800">Payment On Track</span>
                  </div>
                  <p className="text-sm text-emerald-700">
                    All payments processed on time. No outstanding balances.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Assistant */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
              <Bot className="h-6 w-6 text-green-600" />
              Your Personal Farm AI Assistant
            </h2>
            <p className="text-gray-600">Get personalized farming advice and insights powered by advanced AI</p>
          </div>
          <FarmAI />
        </div>
      </main>
    </div>
  );
};

export default FarmerPortal;
