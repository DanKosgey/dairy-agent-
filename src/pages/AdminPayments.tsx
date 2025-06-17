
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AdminSidebar } from "@/components/AdminSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { 
  DollarSign, 
  Clock, 
  CheckCircle, 
  XCircle,
  CreditCard,
  Smartphone,
  Building
} from "lucide-react";
import { dummyPayments } from "@/data/dummyData";

const AdminPayments = () => {
  const pendingPayments = dummyPayments.filter(p => p.status === 'pending');
  const paidPayments = dummyPayments.filter(p => p.status === 'paid');
  const failedPayments = dummyPayments.filter(p => p.status === 'failed');
  
  const totalPending = pendingPayments.reduce((sum, p) => sum + p.totalAmount, 0);
  const totalPaid = paidPayments.reduce((sum, p) => sum + p.totalAmount, 0);

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'mpesa':
        return <Smartphone className="h-4 w-4" />;
      case 'bank':
        return <Building className="h-4 w-4" />;
      case 'paystack':
        return <CreditCard className="h-4 w-4" />;
      default:
        return <DollarSign className="h-4 w-4" />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-dairy-50">
        <AdminSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <SidebarTrigger className="border border-dairy-200" />
              <div>
                <h1 className="text-3xl font-bold text-dairy-900">Payment Management</h1>
                <p className="text-dairy-600">Process and track farmer payments</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" className="border-dairy-300">
                Generate Report
              </Button>
              <Button className="bg-dairy-green hover:bg-dairy-green/90">
                Process All Pending
              </Button>
            </div>
          </div>

          {/* Payment Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Pending Payments</CardTitle>
                <Clock className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">{pendingPayments.length}</div>
                <p className="text-xs text-dairy-600">KSh {totalPending.toLocaleString()} total</p>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-dairy-green" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">{paidPayments.length}</div>
                <p className="text-xs text-dairy-600">KSh {totalPaid.toLocaleString()} paid</p>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Failed</CardTitle>
                <XCircle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">{failedPayments.length}</div>
                <p className="text-xs text-dairy-600">Require attention</p>
              </CardContent>
            </Card>

            <Card className="border-dairy-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-dairy-700">Total Payments</CardTitle>
                <DollarSign className="h-4 w-4 text-dairy-blue" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-dairy-900">{dummyPayments.length}</div>
                <p className="text-xs text-dairy-600">All time</p>
              </CardContent>
            </Card>
          </div>

          {/* Pending Payments */}
          <Card className="border-dairy-200 mb-8">
            <CardHeader>
              <CardTitle className="text-dairy-900 flex items-center justify-between">
                Pending Payments
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                  {pendingPayments.length} pending
                </Badge>
              </CardTitle>
              <CardDescription>Payments awaiting processing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingPayments.map((payment) => (
                  <div key={payment.id} className="border border-dairy-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                          {getPaymentIcon(payment.paymentMethod)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-dairy-900">{payment.farmerName}</h3>
                          <p className="text-sm text-dairy-600">
                            {payment.periodMonth} • {payment.totalLiters}L @ KSh {payment.ratePerLiter}/L
                          </p>
                          <p className="text-xs text-dairy-500">
                            {payment.paymentMethod === 'mpesa' ? `M-Pesa: ${payment.phoneNumber}` : 
                             payment.paymentMethod === 'bank' ? `Bank: ${payment.accountNumber}` : 
                             'Paystack Payment'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-dairy-900">
                          KSh {payment.totalAmount.toLocaleString()}
                        </div>
                        <Badge variant="outline" className="border-orange-300 text-orange-700">
                          Pending
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 mt-4">
                      <Button size="sm" className="bg-dairy-green hover:bg-dairy-green/90">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Process Payment
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-700">
                        <XCircle className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Completed Payments */}
          <Card className="border-dairy-200">
            <CardHeader>
              <CardTitle className="text-dairy-900">Recent Completed Payments</CardTitle>
              <CardDescription>Successfully processed payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {paidPayments.slice(0, 5).map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-3 border border-dairy-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-dairy-green/10 rounded-full flex items-center justify-center">
                        {getPaymentIcon(payment.paymentMethod)}
                      </div>
                      <div>
                        <p className="font-medium text-dairy-900">{payment.farmerName}</p>
                        <p className="text-sm text-dairy-600">{payment.periodMonth}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-dairy-900">KSh {payment.totalAmount.toLocaleString()}</p>
                      <Badge className="bg-dairy-green">Paid</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AdminPayments;
