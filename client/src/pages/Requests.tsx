import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { RepairRequest, RequestStatus } from "../types";
import StatusBadge from "../components/StatusBadge";
const options:RequestStatus[]=["pending","contacted","assigned","in_progress","completed","cancelled"];
export default function Requests() {
 const [requests,setRequests]=useState<RepairRequest[]>([]); const [error,setError]=useState("");
 const load=()=>api.get("/requests").then(r=>setRequests(r.data.requests)).catch(()=>setError("Could not load requests."));
 useEffect(()=>{void load();},[]);
 const update=async(id:string,status:RequestStatus)=>{try{await api.patch(`/requests/${id}/status`,{status});await load();}catch{setError("Unable to update request status.");}};
 return <><div className="page-heading"><div><span className="eyebrow">OPERATIONS</span><h1>Service requests</h1><p>Review inquiries and keep every repair moving.</p></div></div>{error&&<p className="error-text">{error}</p>}<section className="panel"><div className="panel-heading"><div><h3>All requests</h3><p>{requests.length} records</p></div></div><div className="table-wrap"><table><thead><tr><th>Reference</th><th>Customer</th><th>Service</th><th>Problem</th><th>Status</th><th>Update</th></tr></thead><tbody>{requests.map(r=><tr key={r._id}><td><b>{r.requestNumber}</b><small>{new Date(r.createdAt).toLocaleDateString()}</small></td><td>{r.customerId?.name}<small>{r.customerId?.phone}</small></td><td>{r.serviceId?.name}</td><td className="problem-cell">{r.problemDescription}</td><td><StatusBadge status={r.status}/></td><td><select className="table-select" value={r.status} onChange={e=>update(r._id,e.target.value as RequestStatus)}>{options.map(s=><option value={s} key={s}>{s.replace("_"," ")}</option>)}</select></td></tr>)}{requests.length===0&&<tr><td colSpan={6} className="empty-cell">No requests found.</td></tr>}</tbody></table></div></section></>;
}
