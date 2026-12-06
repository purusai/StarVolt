import { useEffect, useState } from "react";
import { api } from "../services/api";
export default function Customers() {
 const [customers,setCustomers]=useState<any[]>([]);
 useEffect(()=>{api.get("/customers").then(r=>setCustomers(r.data.customers)).catch(()=>{});},[]);
 return <><div className="page-heading"><div><span className="eyebrow">RELATIONSHIPS</span><h1>Customers</h1><p>People who have contacted Voltx Services.</p></div></div><section className="panel"><div className="table-wrap"><table><thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Added</th></tr></thead><tbody>{customers.map(c=><tr key={c._id}><td><b>{c.name}</b></td><td>{c.phone}</td><td>{c.email||"—"}</td><td>{new Date(c.createdAt).toLocaleDateString()}</td></tr>)}{customers.length===0&&<tr><td colSpan={4} className="empty-cell">No customer records yet.</td></tr>}</tbody></table></div></section></>;
}
