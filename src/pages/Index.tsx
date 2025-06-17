import { Link } from "react-router-dom";
import { CustomButton } from "@/components/ui/custom-button";
import { Card } from "@/components/ui/custom-card";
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
  Sprout,
  ListChecks
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                <Milk className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-emerald-600">
                  DairyChain Pro
                </h1>
                <p className="text-sm text-emerald-600 flex items-center gap-1">
                  <Wheat className="h-3 w-3" />
                  Smart Agriculture Technology
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/features">
                <button className="px-6 py-2.5 rounded-lg font-semibold
                  bg-white text-emerald-600 border-2 border-emerald-600
                  hover:bg-emerald-50 transition-all
                  shadow-lg hover:shadow-emerald-500/30 flex items-center gap-2">
                  <ListChecks className="h-4 w-4" />
                  Features
                </button>
              </Link>
              <Link to="/staff">
                <button className="px-6 py-2.5 rounded-lg font-semibold
                  bg-white text-blue-600 border-2 border-blue-600
                  hover:bg-blue-50 transition-all
                  shadow-lg hover:shadow-blue-500/30 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Staff Portal
                </button>
              </Link>
              <Link to="/admin">
                <button className="px-6 py-2.5 rounded-lg font-semibold
                  bg-emerald-600 text-white
                  hover:bg-emerald-700 transition-all
                  shadow-lg hover:shadow-emerald-500/50 flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Admin Portal
                </button>
              </Link>
              <Link to="/farmer">
                <button className="px-6 py-2.5 rounded-lg font-semibold
                  bg-green-600 text-white
                  hover:bg-green-700 transition-all
                  shadow-lg hover:shadow-green-500/50 flex items-center gap-2">
                  <Sprout className="h-4 w-4" />
                  Farmer Portal
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("/assets/dairy-farm-bg.jpg")'
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="block text-white mb-2">
                Revolutionize Your
              </span>
              <span className="block text-emerald-400">
                Dairy Farm
              </span>
            </h1>

            <p className="text-xl text-white mb-12 max-w-3xl mx-auto leading-relaxed">
              Harness the power of blockchain technology, AI insights, and smart verification 
              to eliminate fraud, boost productivity, and create a transparent dairy ecosystem.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to="/farmer/kyc">
                <button className="px-8 py-4 text-lg font-semibold rounded-lg
                  bg-emerald-500 text-white w-full sm:w-auto
                  hover:bg-emerald-600 transition-all
                  shadow-lg hover:shadow-emerald-500/50
                  flex items-center justify-center gap-2">
                  <Sprout className="h-5 w-5" />
                  Begin Verification
                </button>
              </Link>
              <Link to="/staff/collections">
                <button className="px-8 py-4 text-lg font-semibold rounded-lg
                  bg-white text-emerald-700 w-full sm:w-auto
                  hover:bg-emerald-50 transition-all
                  shadow-lg hover:shadow-emerald-500/50
                  flex items-center justify-center gap-2
                  border-2 border-emerald-500">
                  <TrendingUp className="h-5 w-5" />
                  Collect Milk
                </button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { icon: Users, value: "200+", label: "Active Farmers" },
                { icon: TrendingUp, value: "95%", label: "Success Rate" },
                { icon: Shield, value: "100%", label: "Secure" },
                { icon: Clock, value: "24/7", label: "Support" }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/90 backdrop-blur-sm rounded-lg p-6
                    shadow-lg hover:shadow-xl transition-all
                    hover:bg-white hover:scale-105"
                >
                  <stat.icon className="h-8 w-8 mx-auto mb-2 text-emerald-600" />
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-emerald-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">
              Complete Agricultural Technology Suite
            </h2>
            <p className="text-lg text-emerald-100 max-w-3xl mx-auto">
              From smart verification to AI-powered insights, our platform integrates cutting-edge
              technology with traditional farming wisdom.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
