import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, errorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Zap } from "lucide-react";
export default function Login() {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 const {refresh}=useAuth(); const navigate=useNavigate();
 const submit=async(e:FormEvent)=>{e.preventDefault();setBusy(true);setError("");try{await api.post("/auth/login",{email,password});await refresh();const r=await api.get("/auth/me");navigate(r.data.user.role==="owner"?"/dashboard":"/technician");}catch(err){setError(errorMessage(err));}finally{setBusy(false);}};
 return <main className="login-page"><form className="login-card" onSubmit={submit}><div className="login-logo"><span className="brand-icon"><Zap/></span><b>VOLTX SERVICES</b></div><span className="eyebrow">TEAM WORKSPACE</span><h1>Welcome back.</h1><p>Sign in to manage repair requests and jobs.</p><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@company.com"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Your password"/></label>{error&&<p className="error-text">{error}</p>}<button className="btn btn-primary submit-btn" disabled={busy}>{busy?"Signing in…":"Sign in"}</button><small>Access is provided by your business administrator.</small></form></main>;
}
