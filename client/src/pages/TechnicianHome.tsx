import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { RepairRequest, RequestStatus } from "../types";
import StatusBadge from "../components/StatusBadge";
export default function TechnicianHome() {
 const [requests,setRequests]=useState<RepairRequest[]>([]);
 const load=()=>api.get("/requests").then(r=>setRequests(r.data.requests));
 useEffect(()=>{void load();},[]);
 const update=async(id:string,status:RequestStatus)=>{await api.patch(`/requests/${id}/status`,{status});await load();};
 return <><div className="page-heading"><div><span className="eyebrow">MY WORK</span><h1>Assigned jobs</h1><p>Review your assigned repairs and keep their status updated.</p></div></div><div className="job-grid">{requests.map(r=><article className="job-card" key={r._id}><div className="job-top"><b>{r.requestNumber}</b><StatusBadge status={r.status}/></div><h3>{r.serviceId?.name}</h3><p>{r.problemDescription}</p><div className="job-detail"><b>Customer</b><span>{r.customerId?.name} · {r.customerId?.phone}</span></div><div className="job-detail"><b>Address</b><span>{r.serviceAddress}</span></div><label>Update job status<select value={r.status} onChange={e=>update(r._id,e.target.value as RequestStatus)}><option value="assigned">Assigned</option><option value="in_progress">In progress</option><option value="completed">Completed</option></select></label></article>)}{requests.length===0&&<div className="empty-card">No jobs assigned yet. Your owner will assign work here.</div>}</div></>;
}
