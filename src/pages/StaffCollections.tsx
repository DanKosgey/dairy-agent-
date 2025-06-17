
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Milk, 
  Camera, 
  MapPin, 
  QrCode,
  Smartphone,
  User,
  Scale,
  CheckCircle
} from "lucide-react";
import { dummyFarmers } from "@/data/dummyData";
import { Link } from "react-router-dom";

const StaffCollections = () => {
  const [step, setStep] = useState(1);
  const [scannedFarmer, setScannedFarmer] = useState<any>(null);
  const [collectionData, setCollectionData] = useState({
    liters: '',
    temperature: '',
    validationCode: '',
    notes: ''
  });

  const handleScan = () => {
    // Simulate scanning - pick first approved farmer
    const farmer = dummyFarmers.find(f => f.kycStatus === 'approved');
    setScannedFarmer(farmer);
    setStep(2);
  };

  const handleWeigh = () => {
    setStep(3);
  };

  const handleSubmit = () => {
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-dairy-50">
      {/* Header */}
      <header className="bg-white border-b border-dairy-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-dairy-blue to-dairy-green rounded-lg flex items-center justify-center">
                <Milk className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-dairy-900">Staff Collection Portal</h1>
                <p className="text-sm text-dairy-600">Record milk collections with verification</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-dairy-green">Staff: John Kimani</Badge>
              <Link to="/">
                <Button variant="outline">Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[
              { num: 1, icon: QrCode, label: 'Scan' },
              { num: 2, icon: User, label: 'Verify' },
              { num: 3, icon: Scale, label: 'Weigh' },
              { num: 4, icon: CheckCircle, label: 'Submit' }
            ].map((stepItem, index) => (
              <div key={stepItem.num} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex flex-col items-center justify-center text-xs font-medium ${
                  step >= stepItem.num 
                    ? 'bg-dairy-blue text-white' 
                    : 'bg-dairy-200 text-dairy-600'
                }`}>
                  <stepItem.icon className="h-4 w-4" />
                  <span className="mt-1">{stepItem.label}</span>
                </div>
                {index < 3 && (
                  <div className={`w-12 h-1 mx-2 ${
                    step > stepItem.num ? 'bg-dairy-blue' : 'bg-dairy-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          {step === 1 && (
            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <QrCode className="h-5 w-5 mr-2" />
                  Scan Farmer Card
                </CardTitle>
                <CardDescription>Scan QR code or NFC card to identify farmer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="w-32 h-32 border-4 border-dashed border-dairy-300 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <QrCode className="h-16 w-16 text-dairy-400" />
                  </div>
                  <p className="text-dairy-600 mb-4">Position the farmer's QR code in the frame</p>
                  <Button 
                    className="bg-dairy-blue hover:bg-dairy-blue/90"
                    onClick={handleScan}
                  >
                    <QrCode className="h-4 w-4 mr-2" />
                    Start Scanning
                  </Button>
                </div>

                <div className="border-t border-dairy-200 pt-6">
                  <h3 className="font-medium text-dairy-900 mb-3">Alternative Methods:</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="border-dairy-300" onClick={handleScan}>
                      <Smartphone className="h-4 w-4 mr-2" />
                      NFC Tap
                    </Button>
                    <Button variant="outline" className="border-dairy-300">
                      <User className="h-4 w-4 mr-2" />
                      Manual Entry
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 2 && scannedFarmer && (
            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Verify Farmer Identity
                </CardTitle>
                <CardDescription>Confirm farmer details and daily validation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-dairy-blue/10 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-dairy-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-dairy-900">{scannedFarmer.name}</h3>
                    <p className="text-dairy-600">{scannedFarmer.phone}</p>
                    <Badge className="bg-dairy-green mt-1">KYC Approved</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-dairy-600">Farmer ID:</span>
                    <p className="font-mono text-dairy-900">{scannedFarmer.id}</p>
                  </div>
                  <div>
                    <span className="text-dairy-600">Card Status:</span>
                    <p className="text-dairy-900">Active</p>
                  </div>
                  <div>
                    <span className="text-dairy-600">Last Collection:</span>
                    <p className="text-dairy-900">Yesterday</p>
                  </div>
                  <div>
                    <span className="text-dairy-600">Average Quality:</span>
                    <p className="text-dairy-900">Grade A</p>
                  </div>
                </div>

                <div className="bg-dairy-100 p-4 rounded-lg">
                  <Label htmlFor="validationCode">Daily Validation Code</Label>
                  <div className="flex space-x-3 mt-2">
                    <Input 
                      id="validationCode"
                      placeholder="Enter 6-digit code"
                      className="font-mono text-center text-lg"
                      maxLength={6}
                      value={collectionData.validationCode}
                      onChange={(e) => setCollectionData({...collectionData, validationCode: e.target.value})}
                    />
                    <Button variant="outline">
                      Verify
                    </Button>
                  </div>
                  <p className="text-xs text-dairy-600 mt-2">
                    Farmer should provide today's validation code from SMS
                  </p>
                </div>

                <Button 
                  className="w-full bg-dairy-green hover:bg-dairy-green/90"
                  onClick={handleWeigh}
                  disabled={collectionData.validationCode.length !== 6}
                >
                  Proceed to Weighing
                </Button>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <Scale className="h-5 w-5 mr-2" />
                  Record Collection
                </CardTitle>
                <CardDescription>Weigh milk and capture verification photo</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="liters">Milk Volume (Liters)</Label>
                    <Input 
                      id="liters"
                      type="number"
                      placeholder="0.0"
                      className="text-lg text-center"
                      value={collectionData.liters}
                      onChange={(e) => setCollectionData({...collectionData, liters: e.target.value})}
                    />
                    <Button variant="outline" className="w-full mt-2">
                      <Scale className="h-4 w-4 mr-2" />
                      Auto-Weigh
                    </Button>
                  </div>
                  <div>
                    <Label htmlFor="temperature">Temperature (°C)</Label>
                    <Input 
                      id="temperature"
                      type="number"
                      placeholder="4.0"
                      className="text-lg text-center"
                      value={collectionData.temperature}
                      onChange={(e) => setCollectionData({...collectionData, temperature: e.target.value})}
                    />
                    <p className="text-xs text-dairy-600 mt-2">Optimal: 2-6°C</p>
                  </div>
                </div>

                <div>
                  <Label>Verification Photo</Label>
                  <div className="border-2 border-dashed border-dairy-300 rounded-lg p-6 text-center">
                    <Camera className="h-12 w-12 mx-auto text-dairy-400 mb-3" />
                    <p className="text-dairy-600 mb-3">Take photo of milk container</p>
                    <Button variant="outline">
                      <Camera className="h-4 w-4 mr-2" />
                      Capture Photo
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Input 
                    id="notes"
                    placeholder="Any additional observations..."
                    value={collectionData.notes}
                    onChange={(e) => setCollectionData({...collectionData, notes: e.target.value})}
                  />
                </div>

                <div className="bg-dairy-100 p-4 rounded-lg">
                  <h4 className="font-medium text-dairy-900 mb-2">Quality Assessment:</h4>
                  <div className="flex space-x-4">
                    <Button size="sm" className="bg-dairy-green">Grade A</Button>
                    <Button size="sm" variant="outline">Grade B</Button>
                    <Button size="sm" variant="outline">Grade C</Button>
                  </div>
                </div>

                <Button 
                  className="w-full bg-dairy-blue hover:bg-dairy-blue/90"
                  onClick={handleSubmit}
                  disabled={!collectionData.liters || !collectionData.temperature}
                >
                  Submit Collection
                </Button>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <Card className="border-dairy-200">
              <CardHeader>
                <CardTitle className="text-dairy-900 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-dairy-green" />
                  Collection Recorded
                </CardTitle>
                <CardDescription>Successfully submitted to blockchain</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-dairy-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-dairy-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-dairy-900 mb-2">
                    Collection Successfully Recorded
                  </h3>
                  <p className="text-dairy-600">
                    The transaction has been verified and recorded on the blockchain.
                  </p>
                </div>

                <div className="border border-dairy-200 rounded-lg p-4">
                  <h4 className="font-medium text-dairy-900 mb-3">Collection Summary:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-dairy-600">Farmer:</span>
                      <span className="text-dairy-900">{scannedFarmer?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dairy-600">Volume:</span>
                      <span className="text-dairy-900">{collectionData.liters}L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dairy-600">Quality:</span>
                      <Badge className="bg-dairy-green">Grade A</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dairy-600">Time:</span>
                      <span className="text-dairy-900">{new Date().toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dairy-600">TX Hash:</span>
                      <span className="font-mono text-xs text-dairy-700">0x4b7d8e...</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button 
                    className="flex-1 bg-dairy-blue hover:bg-dairy-blue/90"
                    onClick={() => {
                      setStep(1);
                      setScannedFarmer(null);
                      setCollectionData({ liters: '', temperature: '', validationCode: '', notes: '' });
                    }}
                  >
                    Next Collection
                  </Button>
                  <Button variant="outline" className="flex-1">
                    View Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffCollections;
