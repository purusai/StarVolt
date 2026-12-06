import { useEffect, useState } from "react";
import { api } from "../services/api";
import { ClipboardList, Clock3, CheckCircle2, Wrench, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { RepairRequest } from "../types";
import StatusBadge from "../components/StatusBadge";
export default function OwnerDashboard() {
 const [summary,setSummary]=useState({total:0,pending:0,inProgress:0,completed:0}); const [requests,setRequests]=useState<RepairRequest[]>([]);
 useEffect(()=>{api.get("/dashboard/summary").then(r=>setSummary(r.data.summary));api.get("/requests").then(r=>setRequests(r.data.requests.slice(0,6)));},[]);
 const stats=[{label:"Total requests",value:summary.total,icon:ClipboardList},{label:"Pending",value:summary.pending,icon:Clock3},{label:"In progress",value:summary.inProgress,icon:Wrench},{label:"Completed",value:summary.completed,icon:CheckCircle2}];
 return <><div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Good to see you.</h1><p>Here's what's happening with your service business.</p></div><Link to="/dashboard/requests" className="btn btn-primary">View requests <ArrowUpRight size={16}/></Link></div><div className="stats-grid">{stats.map(({label,value,icon:Icon})=><div className="stat-card" key={label}><div className="stat-top"><span>{label}</span><Icon size={19}/></div><strong>{value}</strong><small>All recorded requests</small></div>)}</div><section className="panel"><div className="panel-heading"><div><h3>Recent requests</h3><p>Latest customer repair inquiries</p></div><Link to="/dashboard/requests" className="text-link">See all <ArrowUpRight size={15}/></Link></div><RequestTable requests={requests}/></section></>;
}
export function RequestTable({requests}:{requests:RepairRequest[]}) {
 return <div className="table-wrap"><table><thead><tr><th>Request</th><th>Customer</th><th>Service</th><th>Date</th><th>Status</th></tr></thead><tbody>{requests.map(r=><tr key={r._id}><td><b>{r.requestNumber}</b></td><td>{r.customerId?.name||"—"}<small>{r.customerId?.phone}</small></td><td>{r.serviceId?.name||"—"}</td><td>{new Date(r.createdAt).toLocaleDateString()}</td><td><StatusBadge status={r.status}/></td></tr>)}{requests.length===0&&<tr><td colSpan={5} className="empty-cell">No requests yet. New website inquiries will appear here.</td></tr>}</tbody></table></div>;
}
