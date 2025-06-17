
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Shield, 
  Smartphone, 
  BarChart3, 
  DollarSign, 
  Camera, 
  MapPin,
  Users,
  Milk,
  TrendingUp,
  Clock,
  Wheat,
  Tractor,
  Leaf,
  Sprout
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="border-b border-green-200 bg-white/90 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Milk className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
                  DairyChain Pro
                </h1>
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <Wheat className="h-3 w-3" />
                  Smart Agriculture Technology
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Link to="/admin">
                <Button variant="outline" className="border-green-300 hover:bg-green-50 text-green-700">
                  Admin Portal
                </Button>
              </Link>
              <Link to="/farmer">
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg">
                  Farmer Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-emerald-600/5"></div>
        <div className="container mx-auto text-center relative">
          <div className="flex justify-center mb-6">
            <Badge className="bg-green-100 text-green-700 border-green-200 px-4 py-2 text-sm font-medium">
              <Leaf className="h-4 w-4 mr-2" />
              Smart Agriculture Platform
            </Badge>
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Revolutionize Your
            <br />
            <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Dairy Farm
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
            Harness the power of blockchain technology, AI insights, and smart verification 
            to eliminate fraud, boost productivity, and create a transparent dairy ecosystem 
            that benefits every farmer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/farmer/kyc">
              <Button size="lg" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-lg px-8 py-4 shadow-xl transform hover:scale-105 transition-all">
                <Sprout className="h-5 w-5 mr-2" />
                Start Your Journey
              </Button>
            </Link>
            <Link to="/staff/collections">
              <Button size="lg" variant="outline" className="border-green-300 text-green-700 hover:bg-green-50 text-lg px-8 py-4">
                <Tractor className="h-5 w-5 mr-2" />
                Staff Collection
              </Button>
            </Link>
          </div>
          
          {/* Agriculture themed visual elements */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto opacity-60">
            <div className="bg-green-100 rounded-full p-4 flex items-center justify-center">
              <Wheat className="h-8 w-8 text-green-600" />
            </div>
            <div className="bg-emerald-100 rounded-full p-4 flex items-center justify-center">
              <Milk className="h-8 w-8 text-emerald-600" />
            </div>
            <div className="bg-teal-100 rounded-full p-4 flex items-center justify-center">
              <Tractor className="h-8 w-8 text-teal-600" />
            </div>
            <div className="bg-green-100 rounded-full p-4 flex items-center justify-center">
              <Leaf className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white/70 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Agricultural Technology Suite
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              From smart verification to AI-powered insights, our platform integrates 
              cutting-edge technology with traditional farming wisdom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-green-200 hover:border-green-300 transition-all hover:shadow-xl bg-gradient-to-br from-white to-green-50/30 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <Shield className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-gray-900 text-xl">Smart Verification</CardTitle>
                <CardDescription className="text-gray-600">
                  Advanced KYC with biometric verification, government ID validation, 
                  and multi-factor authentication for complete farmer verification.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:border-green-300 transition-all hover:shadow-xl bg-gradient-to-br from-white to-emerald-50/30 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <Smartphone className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-gray-900 text-xl">Digital Membership</CardTitle>
                <CardDescription className="text-gray-600">
                  NFC and QR-enabled smart cards with daily validation codes 
                  and encrypted farmer profiles for secure transactions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:border-green-300 transition-all hover:shadow-xl bg-gradient-to-br from-white to-teal-50/30 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <Camera className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-gray-900 text-xl">Visual Verification</CardTitle>
                <CardDescription className="text-gray-600">
                  AI-powered photo analysis with GPS tagging and timestamp verification 
                  to ensure authentic milk collection records.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:border-green-300 transition-all hover:shadow-xl bg-gradient-to-br from-white to-purple-50/30 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <MapPin className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-gray-900 text-xl">Blockchain Tracking</CardTitle>
                <CardDescription className="text-gray-600">
                  Immutable record keeping with blockchain technology ensuring 
                  complete transparency and fraud prevention.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:border-green-300 transition-all hover:shadow-xl bg-gradient-to-br from-white to-blue-50/30 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <BarChart3 className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-gray-900 text-xl">AI Farm Analytics</CardTitle>
                <CardDescription className="text-gray-600">
                  Machine learning insights for herd management, yield optimization, 
                  and predictive health monitoring for maximum productivity.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:border-green-300 transition-all hover:shadow-xl bg-gradient-to-br from-white to-green-50/30 group">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                  <DollarSign className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-gray-900 text-xl">Smart Payments</CardTitle>
                <CardDescription className="text-gray-600">
                  Automated blockchain-based payments with M-Pesa integration, 
                  instant notifications, and complete transaction history.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Empowering Agricultural Communities</h2>
            <p className="text-green-100 text-lg">Real impact, real numbers, real transformation</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <Users className="h-10 w-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">127+</div>
              <div className="text-green-100">Verified Farmers</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <Milk className="h-10 w-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">587L</div>
              <div className="text-green-100">Daily Collection</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">15K+</div>
              <div className="text-green-100">Monthly Liters</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <Clock className="h-10 w-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-green-100">Payment Success</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-emerald-600/10"></div>
        <div className="container mx-auto text-center relative">
          <h2 className="text-5xl font-bold text-white mb-6">
            Join the Agricultural Revolution
          </h2>
          <p className="text-green-100 text-xl mb-10 max-w-3xl mx-auto">
            Be part of the future of farming. Experience transparent, technology-driven 
            dairy management that puts farmers first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/farmer/kyc">
              <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 text-lg px-8 py-4 shadow-xl">
                <Sprout className="h-5 w-5 mr-2" />
                Begin Verification
              </Button>
            </Link>
            <Link to="/admin">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-4">
                <BarChart3 className="h-5 w-5 mr-2" />
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg flex items-center justify-center">
                  <Milk className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">DairyChain Pro</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Transforming dairy farming through blockchain technology, 
                AI insights, and comprehensive farmer verification systems.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-green-400">For Farmers</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/farmer/kyc" className="hover:text-white transition-colors">Smart Verification</Link></li>
                <li><Link to="/farmer" className="hover:text-white transition-colors">Farmer Dashboard</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer">Payment History</li>
                <li className="hover:text-white transition-colors cursor-pointer">Herd Analytics</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-green-400">Management</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link></li>
                <li><Link to="/admin/kyc" className="hover:text-white transition-colors">KYC Management</Link></li>
                <li><Link to="/admin/collections" className="hover:text-white transition-colors">Collections</Link></li>
                <li><Link to="/admin/payments" className="hover:text-white transition-colors">Payments</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-green-400">Technology</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">Blockchain Integration</li>
                <li className="hover:text-white transition-colors cursor-pointer">AI Analytics</li>
                <li className="hover:text-white transition-colors cursor-pointer">API Documentation</li>
                <li className="hover:text-white transition-colors cursor-pointer">System Status</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; 2024 DairyChain Pro. Empowering farmers through technology. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
