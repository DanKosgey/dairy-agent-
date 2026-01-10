import { createBrowserRouter, RouteObject } from 'react-router-dom';
import Index from "./pages/Index";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import FarmerPortal from "./pages/FarmerPortal";
import AdminKYC from "./pages/AdminKYC";
import AdminCollections from "./pages/AdminCollections";
import AdminPayments from "./pages/AdminPayments";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminAIPage from "./pages/AdminAI";
import FarmerKYC from "./pages/FarmerKYC";
import StaffCollections from "./pages/StaffCollections";
import NotFound from "./pages/NotFound";
import Errads from "./pages/Errads";
import StaffPortal from "./pages/StaffPortal";
import Tasks from "./pages/tasks";
import Features from "./pages/Features";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Index />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/features",
    element: <Features />,
  },
  {
    path: "/admin",
    element: <AdminDashboard />,
  },
  {
    path: "/admin/kyc",
    element: <AdminKYC />,
  },
  {
    path: "/admin/collections",
    element: <AdminCollections />,
  },
  {
    path: "/admin/payments",
    element: <AdminPayments />,
  },
  {
    path: "/admin/analytics",
    element: <AdminAnalytics />,
  },
  {
    path: "/admin/ai",
    element: <AdminAIPage />,
  },
  {
    path: "/admin/tasks",
    element: <Tasks />,
  },
  {
    path: "/farmer",
    element: <FarmerPortal />,
  },
  {
    path: "/farmer/kyc",
    element: <FarmerKYC />,
  },
  {
    path: "/staff",
    element: <StaffPortal />,
  },
  {
    path: "/staff/collections",
    element: <StaffCollections />,
  },
  {
    path: "/staff/tasks",
    element: <Tasks />,
  },
  {
    path: "/admin/errads",
    element: <Errads />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export const router = createBrowserRouter(routes, {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }
});
