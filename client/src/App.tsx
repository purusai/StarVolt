import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import RequestService from "./pages/RequestService";
import Login from "./pages/Login";
import OwnerDashboard from "./pages/OwnerDashboard";
import Requests from "./pages/Requests";
import Customers from "./pages/Customers";
import Technicians from "./pages/Technicians";
import TechnicianHome from "./pages/TechnicianHome";

export default function App() {
 return <AuthProvider><Routes>
  <Route element={<PublicLayout/>}><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/request-service" element={<RequestService/>}/></Route>
  <Route path="/login" element={<Login/>}/>
  <Route element={<ProtectedRoute role="owner"/>}><Route element={<DashboardLayout/>}><Route path="/dashboard" element={<OwnerDashboard/>}/><Route path="/dashboard/requests" element={<Requests/>}/><Route path="/dashboard/customers" element={<Customers/>}/><Route path="/dashboard/technicians" element={<Technicians/>}/></Route></Route>
  <Route element={<ProtectedRoute role="technician"/>}><Route element={<DashboardLayout technician/>}><Route path="/technician" element={<TechnicianHome/>}/></Route></Route>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes></AuthProvider>;
}
