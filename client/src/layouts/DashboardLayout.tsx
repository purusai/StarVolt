import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, ClipboardList, Users, Wrench, LogOut, Zap, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function DashboardLayout({ technician = false }: { technician?: boolean }) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const links = technician
    ? [{to:"/technician",label:"My jobs",icon:ClipboardList}]
    : [{to:"/dashboard",label:"Overview",icon:LayoutDashboard},{to:"/dashboard/requests",label:"Requests",icon:ClipboardList},{to:"/dashboard/customers",label:"Customers",icon:Users},{to:"/dashboard/technicians",label:"Technicians",icon:Wrench}];
  return <div className="app-shell"><aside className="sidebar"><div className="sidebar-brand"><span className="brand-icon"><Zap size={20}/></span><span>VOLTX<small> WORKSPACE</small></span></div><div className="nav-label">WORKSPACE</div>{links.map(({to,label,icon:Icon})=><NavLink end to={to} key={to} className={({isActive})=>`side-link ${isActive?"active":""}`}><Icon size={18}/>{label}</NavLink>)}<div className="sidebar-bottom"><div className="user-mini"><div className="avatar">{user?.name?.[0] || "V"}</div><div><b>{user?.name}</b><small>{user?.role}</small></div></div><button className="side-link logout" onClick={async()=>{await logout();navigate("/");}}><LogOut size={18}/>Sign out</button></div></aside><main className="dashboard-main"><header className="dash-top"><div><span className="eyebrow">VOLTX SERVICES</span><h2>{technician ? "Technician workspace" : "Business dashboard"}</h2></div><div className="top-user"><Bell size={19}/><span>{user?.name}</span></div></header><div className="dash-content"><Outlet/></div></main></div>;
}
