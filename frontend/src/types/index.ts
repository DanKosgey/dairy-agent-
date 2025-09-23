
export interface Farmer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  gpsLocation: {
    lat: number;
    lng: number;
  };
  nationalId: string;
  govIdUrl: string;
  selfieUrl: string;
  qrCode: string;
  nfcUid: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  registeredAt: string;
  approvedAt?: string;
  rejectedReason?: string;
  cardIssued: boolean;
  dailyValidationCode?: string;
}

export interface Cow {
  id: string;
  farmerId: string;
  breed: string;
  birthYear: number;
  isPregnant: boolean;
  expectedCalvingDate?: string;
  lactationStage: 'early' | 'peak' | 'mid' | 'late' | 'dry';
  photos: string[];
  healthScore: number;
  lastYield: number;
  avgYield30Days: number;
  createdAt: string;
}

export interface Collection {
  id: string;
  farmerId: string;
  farmerName: string;
  staffId: string;
  staffName: string;
  liters: number;
  geoPoint: {
    lat: number;
    lng: number;
  };
  photoUrl: string;
  timestamp: string;
  txHash: string;
  validationCode: string;
  qualityGrade: 'A' | 'B' | 'C';
  temperature: number;
  fatContent: number;
  proteinContent: number;
}

export interface Payment {
  id: string;
  farmerId: string;
  farmerName: string;
  periodMonth: string;
  totalLiters: number;
  ratePerLiter: number;
  totalAmount: number;
  status: 'pending' | 'paid' | 'failed';
  paidAt?: string;
  txReference: string;
  paymentMethod: 'mpesa' | 'bank' | 'paystack';
  phoneNumber?: string;
  accountNumber?: string;
}

export interface Staff {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: 'collector' | 'supervisor' | 'admin';
  isActive: boolean;
  lastActiveAt: string;
}

export interface DashboardStats {
  totalFarmers: number;
  activeFarmers: number;
  pendingKYC: number;
  todayCollections: number;
  todayLiters: number;
  weekLiters: number;
  monthLiters: number;
  totalRevenue: number;
  avgQuality: number;
}
