import { useState, useEffect, useRef, createContext, useContext, useCallback } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

/* ════════════════════════════════════════════════
   STYLES
════════════════════════════════════════════════ */
(() => {
  if (document.getElementById("sos3")) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap";
  document.head.appendChild(l);
  const s = document.createElement("style");
  s.id = "sos3";
  s.textContent = `
:root{--ink:#03070D;--surf:#07101A;--card:#0C1522;--c2:#101D2E;--c3:#152235;
--b:#1A2C40;--b2:#203550;--b3:#2A4262;
--ac:#0EA5E9;--ac2:#38BDF8;--glow:rgba(14,165,233,.16);--gw2:rgba(14,165,233,.06);
--tx:#B5CEE8;--t2:#587898;--t3:#354F6A;
--ok:#10B981;--wn:#F59E0B;--er:#F43F5E;--pu:#A78BFA;--or:#FB923C;--tl:#14B8A6;
--fh:'Syne',sans-serif;--fb:'Inter',sans-serif;--fm:'JetBrains Mono',monospace;
--r:10px;--rs:7px;}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;background:var(--ink);color:var(--tx);font-family:var(--fb)}
::-webkit-scrollbar{width:3px;height:3px}
::-webkit-scrollbar-thumb{background:var(--b3);border-radius:99px}
input,textarea,select{background:var(--c2);border:1px solid var(--b2);color:var(--tx);font-family:var(--fb);border-radius:var(--rs);padding:8px 12px;outline:none;font-size:13px;width:100%;transition:border-color .15s,box-shadow .15s}
input:focus,textarea:focus,select:focus{border-color:var(--ac);box-shadow:0 0 0 3px var(--glow)}
input::placeholder,textarea::placeholder{color:var(--t3)}
select option{background:var(--c2)}
button{cursor:pointer;font-family:var(--fb)}
label{font-size:11px;color:var(--t3);font-weight:600;letter-spacing:.4px;text-transform:uppercase;display:block;margin-bottom:5px}
@keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes sc{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
@keyframes sr{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:translateX(0)}}
@keyframes pu{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes sp{to{transform:rotate(360deg)}}
@keyframes ti{from{opacity:0;transform:translateX(110%)}to{opacity:1;transform:translateX(0)}}
.fi{animation:fi .28s ease both}
.sc{animation:sc .18s ease both}
.sr{animation:sr .22s ease both}
.btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:var(--rs);font-size:13px;font-weight:500;border:none;white-space:nowrap;flex-shrink:0;transition:all .15s}
.bp{background:var(--ac);color:#fff}.bp:hover{background:var(--ac2);box-shadow:0 0 24px var(--glow)}
.bs{background:var(--c2);color:var(--tx);border:1px solid var(--b2)}.bs:hover{border-color:var(--ac);color:var(--ac2)}
.bg{background:transparent;color:var(--t2);border:1px solid var(--b)}.bg:hover{background:var(--c2);color:var(--tx)}
.bd{background:rgba(244,63,94,.1);color:var(--er);border:1px solid rgba(244,63,94,.25)}.bd:hover{background:rgba(244,63,94,.18)}
.bgreen{background:rgba(16,185,129,.1);color:var(--ok);border:1px solid rgba(16,185,129,.25)}
.bms{background:rgba(37,99,235,.12);color:#60A5FA;border:1px solid rgba(37,99,235,.3)}.bms:hover{background:rgba(37,99,235,.2)}
.bbrevo{background:rgba(11,153,110,.12);color:#34D399;border:1px solid rgba(11,153,110,.3)}.bbrevo:hover{background:rgba(11,153,110,.2)}
.bsm{padding:5px 10px;font-size:12px}
.bxs{padding:3px 8px;font-size:11px}
.bi{padding:7px}
.card{background:var(--card);border:1px solid var(--b);border-radius:var(--r)}
.chip{padding:5px 11px;border-radius:99px;font-size:12px;font-weight:500;background:var(--c2);border:1px solid var(--b2);color:var(--t2);cursor:pointer;transition:all .15s;white-space:nowrap}
.chip:hover,.chip.on{background:var(--glow);border-color:var(--ac);color:var(--ac2)}
.bdg{display:inline-flex;align-items:center;padding:2px 7px;border-radius:99px;font-size:10px;font-weight:700;letter-spacing:.4px;white-space:nowrap;font-family:var(--fm)}
.dok{background:rgba(16,185,129,.12);color:var(--ok);border:1px solid rgba(16,185,129,.25)}
.dwn{background:rgba(245,158,11,.12);color:var(--wn);border:1px solid rgba(245,158,11,.25)}
.der{background:rgba(244,63,94,.12);color:var(--er);border:1px solid rgba(244,63,94,.25)}
.dac{background:rgba(14,165,233,.12);color:var(--ac2);border:1px solid rgba(14,165,233,.25)}
.dpu{background:rgba(167,139,250,.12);color:var(--pu);border:1px solid rgba(167,139,250,.25)}
.dor{background:rgba(251,146,60,.12);color:var(--or);border:1px solid rgba(251,146,60,.25)}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.85);backdrop-filter:blur(8px);z-index:300;display:flex;align-items:center;justify-content:center;animation:fi .15s ease}
.modal{background:var(--card);border:1px solid var(--b2);border-radius:14px;padding:26px;width:560px;max-width:95vw;max-height:90vh;overflow-y:auto;animation:sc .18s ease;box-shadow:0 40px 100px rgba(0,0,0,.85)}
.mlg{width:720px}
.divider{height:1px;background:var(--b);margin:14px 0}
.spinner{width:14px;height:14px;border:2px solid rgba(255,255,255,.12);border-top-color:var(--ac2);border-radius:50%;animation:sp .5s linear infinite;flex-shrink:0}
.pb{height:5px;background:var(--b);border-radius:99px;overflow:hidden}
.pf{height:100%;border-radius:99px;transition:width .6s ease}
.sw{width:40px;height:21px;border-radius:99px;border:none;cursor:pointer;position:relative;flex-shrink:0;transition:background .2s}
.swk{position:absolute;top:2.5px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 4px rgba(0,0,0,.5)}
.table{width:100%;border-collapse:collapse}
.table th{padding:9px 13px;text-align:left;font-size:10px;color:var(--t3);font-weight:700;letter-spacing:.6px;text-transform:uppercase;border-bottom:1px solid var(--b);background:var(--card);white-space:nowrap;position:sticky;top:0;z-index:2}
.table td{padding:10px 13px;border-bottom:1px solid var(--b);font-size:13px;vertical-align:middle}
.table tbody tr{transition:background .1s;cursor:pointer}
.table tbody tr:hover{background:var(--gw2)}
.fr{display:grid;grid-template-columns:1fr 1fr;gap:13px}
.fg{display:flex;flex-direction:column;gap:5px;margin-bottom:13px}
.aibadge{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:99px;font-size:9px;font-weight:800;background:linear-gradient(135deg,rgba(14,165,233,.2),rgba(167,139,250,.2));border:1px solid rgba(167,139,250,.35);color:#c4b5fd;letter-spacing:.5px;flex-shrink:0}
.tag{padding:2px 7px;border-radius:99px;font-size:10px;font-weight:600;background:var(--gw2);border:1px solid rgba(14,165,233,.2);color:var(--ac2)}
.kcard{background:var(--c2);border:1px solid var(--b);border-radius:var(--r);padding:12px;cursor:grab;user-select:none;transition:all .15s}
.kcard:hover{border-color:var(--b2);box-shadow:0 8px 28px rgba(0,0,0,.5);transform:translateY(-2px)}
.kcard:active{cursor:grabbing;transform:scale(.98)}
.aiglow{background:linear-gradient(135deg,var(--card),rgba(167,139,250,.07));border:1px solid rgba(167,139,250,.22)!important}
.mscol{background:linear-gradient(135deg,var(--card),rgba(37,99,235,.07));border:1px solid rgba(37,99,235,.22)!important}
.brevocol{background:linear-gradient(135deg,var(--card),rgba(11,153,110,.07));border:1px solid rgba(11,153,110,.22)!important}
  `;
  document.head.appendChild(s);
})();

/* ════════════════════════════════════════════════
   HELPERS
════════════════════════════════════════════════ */
const mkId = () => Math.random().toString(36).slice(2, 9);
const toDay = () => new Date().toISOString().split("T")[0];
const dAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().split("T")[0]; };
const dFrom = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().split("T")[0]; };
const fmtM = (v, cur = "ZAR") => {
  if (!v) return cur === "USD" ? "$0" : "R0";
  if (cur === "USD") return `$${Number(v).toLocaleString()}`;
  if (v >= 1e6) return `R${(v / 1e6).toFixed(2)}M`;
  if (v >= 1000) return `R${(v / 1e3).toFixed(0)}k`;
  return `R${Number(v).toLocaleString()}`;
};
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" }) : "—";
const fmtDT = d => d ? new Date(d).toLocaleString("en-ZA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
const dSince = d => d ? Math.floor((Date.now() - new Date(d)) / 86400000) : 0;
const avCol = name => ["#0EA5E9","#A78BFA","#F59E0B","#10B981","#F43F5E","#14B8A6","#F472B6"][name?.charCodeAt(0) % 7 || 0];
const avIn = name => name?.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() || "??";
const hCol = h => h >= 75 ? "#10B981" : h >= 50 ? "#F59E0B" : "#F43F5E";
const pCol = p => ({ high: "#F43F5E", medium: "#F59E0B", low: "#64748B" })[p] || "#64748B";

/* ════════════════════════════════════════════════
   PIPELINE STAGES
════════════════════════════════════════════════ */
const STAGES = [
  { id: "prospecting",  label: "Prospecting",   prob: 5,   color: "#475569", icon: "🔍", sla: 14 },
  { id: "qualified",    label: "Qualified",      prob: 20,  color: "#3B82F6", icon: "✅", sla: 21 },
  { id: "discovery",    label: "Discovery",      prob: 35,  color: "#8B5CF6", icon: "🎯", sla: 28 },
  { id: "proposal",     label: "Proposal",       prob: 55,  color: "#0EA5E9", icon: "📋", sla: 21 },
  { id: "negotiation",  label: "Negotiation",    prob: 72,  color: "#F97316", icon: "🤝", sla: 21 },
  { id: "commit",       label: "Verbal Commit",  prob: 90,  color: "#EAB308", icon: "🔐", sla: 10 },
  { id: "closed_won",   label: "Closed Won",     prob: 100, color: "#10B981", icon: "🏆", sla: null },
  { id: "closed_lost",  label: "Closed Lost",    prob: 0,   color: "#F43F5E", icon: "❌", sla: null },
];
const SM = Object.fromEntries(STAGES.map(s => [s.id, s]));

const ACT_TYPES = [
  { id: "call",     label: "Call",           icon: "📞", color: "#0EA5E9" },
  { id: "email",    label: "Email",          icon: "📧", color: "#8B5CF6" },
  { id: "meeting",  label: "Meeting",        icon: "🤝", color: "#F59E0B" },
  { id: "demo",     label: "Demo",           icon: "💻", color: "#10B981" },
  { id: "note",     label: "Note",           icon: "📝", color: "#64748B" },
  { id: "task",     label: "Task",           icon: "✅", color: "#F97316" },
  { id: "whatsapp", label: "WhatsApp",       icon: "💬", color: "#25D366" },
  { id: "proposal", label: "Proposal Sent",  icon: "📄", color: "#14B8A6" },
];

/* ════════════════════════════════════════════════
   SEED DATA
════════════════════════════════════════════════ */
const COMPANIES = [
  { id: "co1", name: "Enaleni Holdings",  industry: "Engineering & Digital",      logo: "EH", color: "#0EA5E9", plan: "Professional", active: true,  currency: "ZAR" },
  { id: "co2", name: "MCI Africa",        industry: "Bulk Materials Handling OEM", logo: "MA", color: "#10B981", plan: "Starter",      active: true,  currency: "ZAR" },
  { id: "co3", name: "SiteVue Projects",  industry: "Construction & Site Mgmt",   logo: "SV", color: "#A78BFA", plan: "Starter",      active: false, currency: "ZAR" },
];

const MEMBERS_DATA = [
  { id: "m1", name: "AM Nemutshili",        email: "maxwell@enaleni.co.za",   role: "Owner",  status: "active",  companyId: "co1", color: "#0EA5E9", lastLogin: dAgo(0), permissions: ["all"] },
  { id: "m2", name: "Shumani Nemutshili",   email: "shumani@enaleni.co.za",   role: "Admin",  status: "active",  companyId: "co1", color: "#A78BFA", lastLogin: dAgo(1), permissions: ["pipeline","contacts","projects","reports"] },
  { id: "m3", name: "Owen Kofi Darko",      email: "owen@enaleni.co.za",      role: "Member", status: "active",  companyId: "co1", color: "#F59E0B", lastLogin: dAgo(0), permissions: ["pipeline","contacts","projects","timesheets"] },
  { id: "m4", name: "Dr Johann Wannenburg", email: "jw@enaleni.co.za",        role: "Member", status: "active",  companyId: "co1", color: "#10B981", lastLogin: dAgo(2), permissions: ["projects","timesheets"] },
  { id: "m5", name: "Thandi Mokoena",       email: "thandi@enaleni.co.za",    role: "Member", status: "invited", companyId: "co1", color: "#F472B6", lastLogin: null,    permissions: ["pipeline","contacts"] },
  { id: "m6", name: "Jake Pretorius",       email: "jake@mci-africa.co.za",   role: "Owner",  status: "active",  companyId: "co2", color: "#10B981", lastLogin: dAgo(3), permissions: ["all"] },
];

const CONTACTS_DATA = [
  { id: "c1", name: "Zanele Mokoena",    company: "Sibanye-Stillwater",     email: "zanele@sibanye.co.za",    phone: "+27 82 441 2200", title: "Head of Safety",   location: "Johannesburg, ZA", status: "Hot",  stage: "proposal",    score: 94, value: 980000,  color: "#0EA5E9", tags: ["Mining","Safety"],  companyId: "co1", lastContact: dAgo(0), notes: "Key DM. Board approved Q2." },
  { id: "c2", name: "Pieter Van Zyl",    company: "Exxaro Resources",       email: "pieter@exxaro.co.za",     phone: "+27 71 882 3310", title: "Project Director", location: "Lephalale, ZA",    status: "Warm", stage: "negotiation", score: 78, value: 9900000, color: "#8B5CF6", tags: ["Coal","BFS"],       companyId: "co1", lastContact: dAgo(1), notes: "Phased payment preferred." },
  { id: "c3", name: "Amina Diallo",      company: "Sierra Rutile Ltd",      email: "amina@sierrarutile.com",  phone: "+232 76 441 9021",title: "Process Engineer", location: "Freetown, SL",     status: "Hot",  stage: "discovery",   score: 88, value: 290996,  color: "#F59E0B", tags: ["Process","Water"],  companyId: "co1", lastContact: dAgo(0), notes: "USD deal. Urgent." },
  { id: "c4", name: "Thabo Nkosi",       company: "Kenmare Moma",           email: "thabo@kenmare.com",       phone: "+258 84 551 0099",title: "Fleet Manager",    location: "Moma, MZ",         status: "Warm", stage: "proposal",    score: 71, value: 750000,  color: "#10B981", tags: ["Fleet"],            companyId: "co1", lastContact: dAgo(2), notes: "6-week delivery request." },
  { id: "c5", name: "Kwame Asante",      company: "Marampa Iron Ore",       email: "kwame@marampa.com",       phone: "+232 77 123 4567",title: "IT Lead",          location: "Lunsar, SL",       status: "Hot",  stage: "commit",      score: 91, value: 185000,  color: "#0EA5E9", tags: ["Network"],          companyId: "co1", lastContact: dAgo(0), notes: "Verbal yes. Contract today." },
  { id: "c6", name: "Sarah Coetzee",     company: "Harmony Gold",           email: "sarah@harmonygold.co.za", phone: "+27 11 412 1000", title: "Safety Manager",  location: "Carletonville, ZA",status: "Warm", stage: "prospecting", score: 65, value: 450000,  color: "#F97316", tags: ["Gold","CAS"],       companyId: "co1", lastContact: dAgo(1), notes: "Budget opens Q3 2026." },
  { id: "c7", name: "Lungelo Dlamini",   company: "Anglo American Platinum",email: "lungelo@aapt.co.za",      phone: "+27 83 770 4490", title: "Digital Lead",    location: "Rustenburg, ZA",   status: "Warm", stage: "qualified",   score: 60, value: 620000,  color: "#A78BFA", tags: ["IoT","Digital"],    companyId: "co1", lastContact: dAgo(3), notes: "IoT analytics interest." },
];

const DEALS_DATA = [
  { id: "d1", name: "Mini-HIRA Safety Platform",  contactId:"c1", company:"Sibanye-Stillwater",     contact:"Zanele Mokoena",  stage:"proposal",    value:980000,  currency:"ZAR", prob:75, closeDate:dFrom(25), owner:"AM Nemutshili",       health:88, priority:"high",   tags:["Safety"],  enteredStage:dAgo(8),  nextAction:"Follow up: structural breakdown", notes:"3 pricing tiers requested.", companyId:"co1" },
  { id: "d2", name: "Grootegeluk BFS",            contactId:"c2", company:"Exxaro Resources",       contact:"Pieter Van Zyl",  stage:"negotiation", value:9900000, currency:"ZAR", prob:82, closeDate:dFrom(18), owner:"Shumani Nemutshili",  health:82, priority:"high",   tags:["BFS"],     enteredStage:dAgo(12), nextAction:"Confirm mobilisation timeline",   notes:"Enquiry 357655.",            companyId:"co1" },
  { id: "d3", name: "Sembehun Process Water Dam", contactId:"c3", company:"Sierra Rutile Ltd",      contact:"Amina Diallo",    stage:"discovery",   value:290996,  currency:"USD", prob:60, closeDate:dFrom(42), owner:"Owen Kofi Darko",     health:74, priority:"medium", tags:["Water"],   enteredStage:dAgo(5),  nextAction:"Scope call Wed 10am",            notes:"Site mobilisation Q3.",      companyId:"co1" },
  { id: "d4", name: "Fleet Metrics Hub POC",      contactId:"c4", company:"Kenmare Moma",           contact:"Thabo Nkosi",     stage:"proposal",    value:750000,  currency:"ZAR", prob:65, closeDate:dFrom(30), owner:"Owen Kofi Darko",     health:66, priority:"medium", tags:["Fleet"],   enteredStage:dAgo(3),  nextAction:"Submit revised proposal",        notes:"6-week delivery.",           companyId:"co1" },
  { id: "d5", name: "Marampa Network Audit",      contactId:"c5", company:"Marampa Iron Ore",       contact:"Kwame Asante",    stage:"commit",      value:185000,  currency:"ZAR", prob:90, closeDate:dFrom(8),  owner:"Shumani Nemutshili",  health:91, priority:"high",   tags:["Network"], enteredStage:dAgo(2),  nextAction:"Send contract TODAY",            notes:"Verbal yes confirmed.",      companyId:"co1" },
  { id: "d6", name: "CAS Installation Programme", contactId:"c6", company:"Harmony Gold",           contact:"Sarah Coetzee",   stage:"prospecting", value:450000,  currency:"ZAR", prob:30, closeDate:dFrom(90), owner:"AM Nemutshili",       health:38, priority:"low",    tags:["CAS"],     enteredStage:dAgo(22), nextAction:"Book intro meeting",             notes:"Budget opens Q3.",           companyId:"co1" },
  { id: "d7", name: "RBP Platinum CAS",           contactId:"c1", company:"Royal Bafokeng Platinum",contact:"Nkosi Mahlangu",  stage:"closed_won",  value:785000,  currency:"ZAR", prob:100,closeDate:dAgo(5),  owner:"AM Nemutshili",       health:100,priority:"high",   tags:["CAS"],     enteredStage:dAgo(30), nextAction:"Kickoff scheduled",              notes:"Contract signed.",           companyId:"co1" },
  { id: "d8", name: "Belt Conveyor System",       contactId:"c7", company:"Anglo American Platinum",contact:"Lungelo Dlamini", stage:"qualified",   value:1200000, currency:"ZAR", prob:35, closeDate:dFrom(60), owner:"Shumani Nemutshili",  health:55, priority:"medium", tags:["Conveyor"],enteredStage:dAgo(7),  nextAction:"Discovery call booking",         notes:"MCI Africa opportunity.",    companyId:"co2" },
];

const ACTS_DATA = [
  { id:"a1", type:"call",     title:"Qualification call",          body:"BANT confirmed. Budget approved. Next: discovery.",     dealId:"d2", contactId:"c2", userId:"m2", createdAt:dAgo(12)+"T09:00:00", companyId:"co1", duration:45 },
  { id:"a2", type:"email",    title:"Proposal sent",               body:"Full Mini-HIRA proposal with 3 tiers sent and tracked.", dealId:"d1", contactId:"c1", userId:"m1", createdAt:dAgo(8)+"T10:30:00",  companyId:"co1" },
  { id:"a3", type:"meeting",  title:"Discovery session",           body:"2hr deep-dive. Requirements captured. Champion found.",  dealId:"d3", contactId:"c3", userId:"m3", createdAt:dAgo(5)+"T10:00:00",  companyId:"co1", duration:120 },
  { id:"a4", type:"whatsapp", title:"Contract sent via WhatsApp",  body:"Contract PDF sent. Receipt confirmed. Awaiting legal.",  dealId:"d5", contactId:"c5", userId:"m2", createdAt:dAgo(2)+"T08:00:00",  companyId:"co1" },
  { id:"a5", type:"note",     title:"Internal: pricing risk",      body:"Pieter may reduce scope. Watch mobilisation closely.",   dealId:"d2", contactId:"c2", userId:"m1", createdAt:dAgo(3)+"T15:00:00",  companyId:"co1" },
  { id:"a6", type:"demo",     title:"Fleet Metrics Hub demo",      body:"Live demo. Thabo impressed by 6-week delivery estimate.",dealId:"d4", contactId:"c4", userId:"m3", createdAt:dAgo(4)+"T14:00:00",  companyId:"co1", duration:90 },
];

const INVOICES_DATA = [
  { id:"inv1", client:"Sibanye-Stillwater",     contactId:"c1", amount:130673, currency:"ZAR", status:"Paid",    date:dAgo(25), due:dAgo(5),   description:"Mini-HIRA Enhancement Phase 1", companyId:"co1" },
  { id:"inv2", client:"Exxaro Resources",        contactId:"c2", amount:450000, currency:"ZAR", status:"Pending", date:dAgo(20), due:dFrom(10), description:"Grootegeluk BFS Stage 1",        companyId:"co1" },
  { id:"inv3", client:"Kenmare Moma",            contactId:"c4", amount:185000, currency:"ZAR", status:"Overdue", date:dAgo(40), due:dAgo(10),  description:"Fleet Metrics Hub POC Deposit",  companyId:"co1" },
  { id:"inv4", client:"Royal Bafokeng Platinum", contactId:"c1", amount:392500, currency:"ZAR", status:"Paid",    date:dAgo(8),  due:dFrom(22), description:"CAS Installation Mobilisation",  companyId:"co1" },
];

const PROJECTS_DATA = [
  { id:"p1", name:"Royal Bafokeng CAS Installation", client:"Royal Bafokeng Platinum", dealId:"d7", status:"active",  startDate:dAgo(5),  endDate:dFrom(85),  budget:785000, spent:124500, progress:18, owner:"m1", team:["m1","m3","m4"], companyId:"co1",
    tasks:[
      { id:"pt1", title:"Site survey & baseline",          status:"done",        assignee:"m4", due:dAgo(3),   hours:16 },
      { id:"pt2", title:"Hardware procurement — 485 units",status:"in_progress", assignee:"m3", due:dFrom(7),  hours:8  },
      { id:"pt3", title:"Phase 1 installation",            status:"in_progress", assignee:"m4", due:dFrom(28), hours:80 },
      { id:"pt4", title:"Software configuration",          status:"todo",        assignee:"m3", due:dFrom(42), hours:40 },
      { id:"pt5", title:"Training & handover",             status:"todo",        assignee:"m1", due:dFrom(60), hours:24 },
    ]
  },
];

const MS_TASKS_DATA = [
  { id:"mst1", title:"Review Grootegeluk BFS scope",      bucket:"Sales",    priority:"urgent", assignee:"m2", dueDate:dFrom(2),  progress:50 },
  { id:"mst2", title:"Send Marampa contract",             bucket:"Sales",    priority:"urgent", assignee:"m1", dueDate:toDay(),   progress:0  },
  { id:"mst3", title:"Fleet Metrics proposal revision",   bucket:"Sales",    priority:"medium", assignee:"m3", dueDate:dFrom(3),  progress:75 },
  { id:"mst4", title:"Phase 1 installation — Day 2",      bucket:"Delivery", priority:"medium", assignee:"m4", dueDate:toDay(),   progress:10 },
  { id:"mst5", title:"Onboarding docs for RBP",           bucket:"Delivery", priority:"low",    assignee:"m1", dueDate:dFrom(7),  progress:20 },
];

const REV_DATA = [
  { m:"Oct", rev:820000,  tgt:900000  },{ m:"Nov", rev:1100000, tgt:900000  },
  { m:"Dec", rev:760000,  tgt:950000  },{ m:"Jan", rev:1340000, tgt:1000000 },
  { m:"Feb", rev:1580000, tgt:1100000 },{ m:"Mar", rev:1920000, tgt:1200000 },
  { m:"Apr", rev:980000,  tgt:1300000 },
];

/* ════════════════════════════════════════════════
   ICONS
════════════════════════════════════════════════ */
const IC = {
  dashboard: "M3 3h7v7H3V3zm11 0h7v7h-7V3zm0 11h7v7h-7v-7zM3 14h7v7H3v-7z",
  pipeline:  "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  contacts:  "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2|M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M23 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75",
  email:     "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z|M22 6l-10 7L2 6",
  deals:     "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  activity:  "M22 12h-4l-3 9L9 3l-3 9H2",
  integrations:"M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z|M12 8v4|M12 16h.01",
  admin:     "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  projects:  "M2 7h20|M2 17h20|M7 2v20|M17 2v20",
  payments:  "M1 4h22v16a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4z|M1 10h22",
  reports:   "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6|M16 13H8|M16 17H8",
  settings:  "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  plus:  "M12 5v14|M5 12h14",
  x:     "M18 6L6 18|M6 6l12 12",
  check: "M20 6L9 17l-5-5",
  edit:  "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7|M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  trash: "M3 6h18|M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6|M10 11v6|M14 11v6|M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
  send:  "M22 2L11 13|M22 2L15 22l-4-9-9-4 20-7z",
  eye:   "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z|M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  bell:  "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9|M13.73 21a2 2 0 0 1-3.46 0",
  search:"M21 21l-4.35-4.35|M17 11A6 6 0 1 0 5 11a6 6 0 0 0 12 0z",
  ai:    "M9.663 17h4.673|M12 3v1|M18.364 4.636l-.707.707|M21 12h-1|M4 12H3|M6.343 6.343l-.707-.707|M14.828 17.172a5 5 0 1 0-5.656-7.07|M14.828 17.172l-.547.548A3.37 3.37 0 0 0 14 19v1a2 2 0 1 1-4 0v-.53c0-.895-.356-1.754-.988-2.386l-.547-.548",
  refresh:"M23 4v6h-6|M1 20v-6h6|M3.51 9a9 9 0 0 1 14.85-3.36L23 10|M1 14l4.64 4.36A9 9 0 0 0 20.49 15",
  copy:  "M9 9h13v13H9V9z|M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
  funnel:"M22 3H2l8 9.46V19l4 2V12.46L22 3z",
  dollar:"M12 1v22|M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  clock: "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z|M12 6v6l4 2",
  star:  "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2|M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M23 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75",
  map:   "M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z|M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.62 1.38h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
  note:  "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6|M16 13H8|M16 17H8|M10 9H8",
  award: "M12 2a6 6 0 0 1 0 12A6 6 0 0 1 12 2z|M15.477 12.89L17 22l-5-3-5 3 1.523-9.11",
  link:  "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71|M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  key:   "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4",
  zap:   "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  bar:   "M12 20v-10|M18 20V4|M6 20v-4",
  trup:  "M23 6L13.5 15.5 8.5 10.5 1 18|M17 6h6v6",
  trdn:  "M23 18L13.5 8.5 8.5 13.5 1 6|M17 18h6v-6",
  mail2: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z|M22 6l-10 7L2 6|M19 18v-4|M17 16h4",
  chevd: "M6 9l6 6 6-6",
  chevr: "M9 18l6-6-6-6",
  chevl: "M15 18l-6-6 6-6",
  bldg:  "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M9 22V12h6v10",
  swap:  "M16 3h5v5|M4 20L21 3|M21 16v5h-5|M15 15l6 6|M4 4l5 5",
  target:"M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0z|M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z|M12 3v2|M12 19v2|M3 12h2|M19 12h2",
};

const I = ({ n, s = 15, c = "currentColor" }) => {
  const d = IC[n] || "M12 12h.01";
  const paths = d.split("|");
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {paths.map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
};

/* ════════════════════════════════════════════════
   SHARED COMPONENTS
════════════════════════════════════════════════ */
const Av = ({ name, color, size = 30 }) => {
  const bg = color || avCol(name);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `${bg}22`, color: bg, border: `1.5px solid ${bg}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.32, fontWeight: 800, flexShrink: 0, letterSpacing: ".3px" }}>
      {avIn(name)}
    </div>
  );
};

const Sw = ({ on, onChange }) => (
  <button className="sw" onClick={() => onChange(!on)} style={{ background: on ? "var(--ac)" : "var(--c2)", border: `1px solid ${on ? "var(--ac)" : "var(--b2)"}` }}>
    <div className="swk" style={{ left: on ? 22 : 3 }} />
  </button>
);

const Modal = ({ title, onClose, children, size = "" }) => (
  <div className="overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className={`modal ${size}`}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ fontFamily: "var(--fh)", fontSize: 17, fontWeight: 700 }}>{title}</h3>
        <button className="btn bg bi" onClick={onClose}><I n="x" s={15} /></button>
      </div>
      {children}
    </div>
  </div>
);

const Toast = ({ toasts, remove }) => (
  <div style={{ position: "fixed", bottom: 22, right: 22, display: "flex", flexDirection: "column", gap: 8, zIndex: 999 }}>
    {toasts.map(t => (
      <div key={t.id} onClick={() => remove(t.id)} style={{ display: "flex", alignItems: "center", gap: 11, padding: "11px 15px", background: "var(--card)", border: `1px solid var(--b2)`, borderLeft: `3px solid ${t.color || "var(--ac)"}`, borderRadius: 10, boxShadow: "0 12px 40px rgba(0,0,0,.7)", minWidth: 260, maxWidth: 340, cursor: "pointer", animation: "ti .25s ease" }}>
        <span style={{ fontSize: 17 }}>{t.emoji || "✓"}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 1 }}>{t.title}</div>
          <div style={{ fontSize: 11, color: "var(--t2)" }}>{t.body}</div>
        </div>
      </div>
    ))}
  </div>
);

const SC = ({ label, value, change, icon, color = "var(--ac)", prefix = "", suffix = "" }) => (
  <div className="card fi" style={{ padding: 16, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: -16, right: -16, width: 64, height: 64, borderRadius: "50%", background: `${color}10` }} />
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
      <span style={{ fontSize: 10, color: "var(--t3)", fontWeight: 700, letterSpacing: ".5px", textTransform: "uppercase" }}>{label}</span>
      <div style={{ width: 28, height: 28, borderRadius: 7, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}><I n={icon} s={13} c={color} /></div>
    </div>
    <div style={{ fontFamily: "var(--fh)", fontSize: 22, fontWeight: 700, letterSpacing: "-.3px" }}>
      {prefix}{typeof value === "number" ? value.toLocaleString() : value}{suffix}
    </div>
    {change !== undefined && (
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 6 }}>
        <I n={change >= 0 ? "trup" : "trdn"} s={11} c={change >= 0 ? "var(--ok)" : "var(--er)"} />
        <span style={{ fontSize: 11, fontWeight: 600, color: change >= 0 ? "var(--ok)" : "var(--er)" }}>{Math.abs(change)}%</span>
        <span style={{ fontSize: 11, color: "var(--t3)" }}>vs last month</span>
      </div>
    )}
  </div>
);

const SH = ({ title, sub, action }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
    <div>
      <div style={{ fontFamily: "var(--fh)", fontSize: 18, fontWeight: 700 }}>{title}</div>
      {sub && <div style={{ fontSize: 13, color: "var(--t2)", marginTop: 2 }}>{sub}</div>}
    </div>
    {action}
  </div>
);

const AIBox = ({ loading, onRefresh, children, title = "AI Intelligence" }) => (
  <div className="card aiglow" style={{ padding: 16 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <I n="ai" s={14} c="#a78bfa" />
        <span style={{ fontFamily: "var(--fh)", fontSize: 13, fontWeight: 700 }}>{title}</span>
        <span className="aibadge">✦ AI</span>
      </div>
      {onRefresh && (
        <button className="btn bg bsm" onClick={onRefresh} style={{ fontSize: 11, padding: "3px 8px" }}>
          {loading ? <div className="spinner" /> : <I n="refresh" s={11} />}
          Refresh
        </button>
      )}
    </div>
    {loading
      ? <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--t2)", fontSize: 13 }}><div className="spinner" />Analysing…</div>
      : <div style={{ fontSize: 13, color: "var(--tx)", lineHeight: 1.85, whiteSpace: "pre-wrap" }}>{children}</div>
    }
  </div>
);

const HRing = ({ score, size = 44 }) => {
  const c = hCol(score), r = (size / 2) - 4, ci = 2 * Math.PI * r, da = (score / 100) * ci;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--b2)" strokeWidth="3.5" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeWidth="3.5" strokeDasharray={`${da} ${ci}`} strokeLinecap="round" />
      <text x={size / 2} y={size / 2 + 1} textAnchor="middle" dominantBaseline="middle" fill={c} fontSize={size * .26} fontFamily="var(--fm)" fontWeight="700"
        style={{ transform: `rotate(90deg)`, transformOrigin: `${size / 2}px ${size / 2}px` }}>{score}</text>
    </svg>
  );
};

const SPill = ({ stageId }) => {
  const s = SM[stageId];
  if (!s) return null;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", borderRadius: 99, fontSize: 10, fontWeight: 700, background: `${s.color}18`, color: s.color, border: `1px solid ${s.color}35` }}>
      {s.icon} {s.label}
    </span>
  );
};

const callAI = async (prompt, max = 600) => {
  try {
    const r = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: max, messages: [{ role: "user", content: prompt }] })
    });
    const d = await r.json();
    return d.content?.[0]?.text || "";
  } catch { return "AI unavailable — check connection."; }
};

/* ════════════════════════════════════════════════
   APP CONTEXT
════════════════════════════════════════════════ */
const Ctx = createContext(null);
const useApp = () => useContext(Ctx);

/* ════════════════════════════════════════════════
   ACTIVITY COMPONENTS (shared)
════════════════════════════════════════════════ */
function ActivityForm({ dealId, contactId, onSave, onClose }) {
  const { currentUser } = useApp();
  const [f, setF] = useState({ type: "call", title: "", body: "", duration: "", scheduled: toDay() + "T09:00" });
  const at = ACT_TYPES.find(a => a.id === f.type) || ACT_TYPES[0];
  const save = () => {
    if (!f.title.trim()) return;
    onSave({ ...f, id: mkId(), dealId: dealId || null, contactId: contactId || null, userId: currentUser.id, createdAt: new Date().toISOString(), companyId: currentUser.companyId });
    onClose();
  };
  return (
    <>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {ACT_TYPES.map(a => (
          <button key={a.id} onClick={() => setF(p => ({ ...p, type: a.id }))}
            style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 10px", borderRadius: 99, fontSize: 12, border: `1px solid ${f.type === a.id ? a.color : "var(--b2)"}`, background: f.type === a.id ? `${a.color}18` : "transparent", color: f.type === a.id ? a.color : "var(--t2)", cursor: "pointer", transition: "all .15s" }}>
            {a.icon} {a.label}
          </button>
        ))}
      </div>
      <div className="fg"><label>Title *</label><input value={f.title} onChange={e => setF(p => ({ ...p, title: e.target.value }))} placeholder={`${at.label} title…`} /></div>
      <div className="fg"><label>Notes / Outcome</label><textarea value={f.body} onChange={e => setF(p => ({ ...p, body: e.target.value }))} style={{ height: 90, resize: "none" }} placeholder="What happened? Key outcomes…" /></div>
      <div className="fr">
        <div className="fg"><label>Date & Time</label><input value={f.scheduled} onChange={e => setF(p => ({ ...p, scheduled: e.target.value }))} type="datetime-local" /></div>
        <div className="fg"><label>Duration (min)</label><input value={f.duration} onChange={e => setF(p => ({ ...p, duration: e.target.value }))} type="number" placeholder="45" /></div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <button className="btn bg" onClick={onClose} style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
        <button className="btn bp" onClick={save} style={{ flex: 2, justifyContent: "center" }}><I n="check" s={13} />Log Activity</button>
      </div>
    </>
  );
}

function ActivityFeed({ dealId, contactId }) {
  const { activities, setActivities, currentUser, toast } = useApp();
  const [showForm, setShowForm] = useState(false);
  const items = activities
    .filter(a => dealId ? a.dealId === dealId : a.contactId === contactId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const at = id => ACT_TYPES.find(a => a.id === id) || { icon: "📝", color: "#64748B" };
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 700, fontFamily: "var(--fh)" }}>Activity Log</div>
        <button className="btn bp bxs" onClick={() => setShowForm(true)}><I n="plus" s={11} />Log</button>
      </div>
      {showForm && (
        <Modal title="Log Activity" onClose={() => setShowForm(false)}>
          <ActivityForm dealId={dealId} contactId={contactId}
            onSave={a => { setActivities(p => [a, ...p]); toast("Activity logged", a.title, "var(--ok)", "✅"); setShowForm(false); }}
            onClose={() => setShowForm(false)} />
        </Modal>
      )}
      {items.length === 0 && <div style={{ padding: "14px 0", textAlign: "center", color: "var(--t3)", fontSize: 12 }}>No activities yet</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {items.map((a, i) => {
          const atype = at(a.type);
          return (
            <div key={a.id} style={{ display: "flex", gap: 10, paddingBottom: 12 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 22 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${atype.color}22`, border: `1.5px solid ${atype.color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>{atype.icon}</div>
                {i < items.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 14, background: "var(--b)", marginTop: 3 }} />}
              </div>
              <div style={{ flex: 1, paddingTop: 2 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{a.title}</span>
                  <span style={{ fontSize: 10, color: "var(--t3)", flexShrink: 0 }}>{fmtDT(a.createdAt)}</span>
                </div>
                {a.body && <div style={{ fontSize: 12, color: "var(--t2)", lineHeight: 1.6 }}>{a.body}</div>}
                {a.duration && <span style={{ fontSize: 10, color: "var(--t3)" }}>⏱ {a.duration} min</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════
   DEAL FORM
════════════════════════════════════════════════ */
function DealForm({ initial, onSave, onClose, contacts }) {
  const init = initial || {};
  const [f, setF] = useState({
    name: "", company: "", contact: "", contactId: "", owner: "AM Nemutshili",
    stage: "prospecting", value: "", currency: "ZAR", closeDate: dFrom(30),
    priority: "medium", tags: "", notes: "", nextAction: "",
    ...init,
    value: init.value || "",
    tags: Array.isArray(init.tags) ? init.tags.join(", ") : (init.tags || ""),
  });
  const up = k => e => setF(p => ({ ...p, [k]: e.target.value }));
  const save = () => {
    if (!f.name.trim() || !f.company.trim()) return;
    onSave({
      ...f, id: init.id || mkId(), value: Number(f.value) || 0,
      tags: f.tags ? f.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
      enteredStage: init.stage === f.stage ? (init.enteredStage || toDay()) : toDay(),
      health: init.health || 60, lastActivity: "Updated"
    });
  };
  return (
    <>
      <div className="fr">
        <div className="fg"><label>Deal Name *</label><input value={f.name} onChange={up("name")} placeholder="Mini-HIRA Safety Platform" /></div>
        <div className="fg"><label>Company *</label><input value={f.company} onChange={up("company")} placeholder="Sibanye-Stillwater" /></div>
      </div>
      <div className="fr">
        <div className="fg">
          <label>Contact</label>
          <select value={f.contactId} onChange={e => {
            const c = (contacts || []).find(x => x.id === e.target.value);
            setF(p => ({ ...p, contactId: e.target.value, contact: c?.name || p.contact, company: c?.company || p.company }));
          }}>
            <option value="">Select contact…</option>
            {(contacts || []).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="fg">
          <label>Owner</label>
          <select value={f.owner} onChange={up("owner")}>
            {["AM Nemutshili","Shumani Nemutshili","Owen Kofi Darko","Dr Johann Wannenburg"].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="fr">
        <div className="fg">
          <label>Stage</label>
          <select value={f.stage} onChange={up("stage")}>
            {STAGES.map(s => <option key={s.id} value={s.id}>{s.icon} {s.label} ({s.prob}%)</option>)}
          </select>
        </div>
        <div className="fg">
          <label>Priority</label>
          <select value={f.priority} onChange={up("priority")}>
            {["high","medium","low"].map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>
      <div className="fr">
        <div className="fg"><label>Value</label><input value={f.value} onChange={up("value")} type="number" placeholder="980000" /></div>
        <div className="fg">
          <label>Currency</label>
          <select value={f.currency} onChange={up("currency")}><option>ZAR</option><option>USD</option><option>EUR</option></select>
        </div>
      </div>
      <div className="fr">
        <div className="fg"><label>Close Date</label><input value={f.closeDate} onChange={up("closeDate")} type="date" /></div>
        <div className="fg"><label>Tags</label><input value={f.tags} onChange={up("tags")} placeholder="Safety, Mining" /></div>
      </div>
      <div className="fg"><label>Next Action</label><input value={f.nextAction} onChange={up("nextAction")} placeholder="Follow up by Friday" /></div>
      <div className="fg"><label>Notes</label><textarea value={f.notes} onChange={up("notes")} style={{ height: 70, resize: "none" }} /></div>
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <button className="btn bg" onClick={onClose} style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
        <button className="btn bp" onClick={save} style={{ flex: 2, justifyContent: "center" }}>
          <I n="check" s={13} />{init.id ? "Save Changes" : "Add Deal"}
        </button>
      </div>
    </>
  );
}

/* ════════════════════════════════════════════════
   MODULE: DASHBOARD
════════════════════════════════════════════════ */
function Dashboard() {
  const { contacts, deals, invoices, activeCompany, members } = useApp();
  const [horizon, setHorizon] = useState("today");
  const [aiPlan, setAiPlan] = useState(""); const [loadPlan, setLoadPlan] = useState(false);
  const [aiKPI, setAiKPI] = useState(""); const [loadKPI, setLoadKPI] = useState(false);

  const myDeals = deals.filter(d => d.companyId === activeCompany.id);
  const active = myDeals.filter(d => !["closed_won","closed_lost"].includes(d.stage));
  const pipeline = active.reduce((a, d) => a + d.value, 0);
  const overdue = invoices.filter(i => i.status === "Overdue" && i.companyId === activeCompany.id).reduce((a, i) => a + i.amount, 0);
  const hot = active.filter(d => d.health >= 80);
  const teamCount = members.filter(m => m.companyId === activeCompany.id && m.status === "active").length;

  const getAIPlan = async () => {
    setLoadPlan(true);
    const prompts = {
      today: `Create an optimised time-blocked daily schedule for today for Maxwell Nemutshili, MD of ${activeCompany.name}. Pipeline: ${fmtM(pipeline)}. Hot deals: ${hot.map(d => d.name + " @ " + d.company).join("; ")||"none"}. Overdue AR: ${fmtM(overdue)}. Format: 08:00 — task. Block from 8am–5pm. Max 180 words.`,
      week: `Weekly action plan for ${activeCompany.name}. Pipeline ${fmtM(pipeline)}, ${active.length} active deals, ${hot.length} hot. Format Mon–Fri priorities. Max 160 words.`,
      month: `Monthly sales & delivery strategy for ${activeCompany.name}. Revenue target R1.3M, MTD R980k. Close this month: ${myDeals.filter(d=>d.closeDate<=dFrom(30)&&!["closed_won","closed_lost"].includes(d.stage)).map(d=>d.name).join(", ")||"none"}. Max 180 words.`,
      quarter: `Q2 2026 strategic roadmap for ${activeCompany.name}. Revenue target R4M. Pipeline ${fmtM(pipeline)}. Include quarterly milestones, key accounts, products, team actions. Max 200 words.`,
      year: `2026 annual business strategy for ${activeCompany.name} (engineering & digital tech, South Africa). Target R10M+. Include quarterly revenue milestones, market expansion, key products (Mini-HIRA, CAS, Fleet Analytics), team growth, partnerships. Max 260 words.`,
    };
    const txt = await callAI(prompts[horizon], 800);
    setAiPlan(txt); setLoadPlan(false);
  };
  const getAIKPI = async () => {
    setLoadKPI(true);
    const txt = await callAI(`3 bullet-point insights for ${activeCompany.name}: Pipeline ${fmtM(pipeline)}, Win rate 68%, MTD R980k vs R1.3M target, Overdue ${fmtM(overdue)}, Hot leads ${hot.length}. Specific numbers + actions. Max 90 words.`, 350);
    setAiKPI(txt); setLoadKPI(false);
  };
  useEffect(() => { getAIPlan(); getAIKPI(); }, [horizon]);

  return (
    <div className="fi" style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%", overflowY: "auto", padding: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
        <SC label="Pipeline Value" value={fmtM(pipeline)} icon="funnel" color="var(--ac)" change={18} />
        <SC label="MTD Revenue" value="R980k" icon="dollar" color="var(--ok)" change={-8} />
        <SC label="Hot Deals" value={hot.length} icon="star" color="var(--wn)" />
        <SC label="Overdue A/R" value={fmtM(overdue)} icon="clock" color="var(--er)" />
        <SC label="Active Team" value={teamCount} icon="users" color="var(--pu)" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontFamily: "var(--fh)", fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Revenue vs Target</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={REV_DATA}>
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--ac)" stopOpacity={.35} />
                  <stop offset="100%" stopColor="var(--ac)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--b)" />
              <XAxis dataKey="m" tick={{ fill: "var(--t2)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--t2)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `R${(v / 1e6).toFixed(1)}M`} />
              <Tooltip formatter={v => [`R${v.toLocaleString()}`]} contentStyle={{ background: "var(--c2)", border: "1px solid var(--b2)", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="rev" stroke="var(--ac)" fill="url(#rg)" strokeWidth={2.5} name="Revenue" />
              <Line type="monotone" dataKey="tgt" stroke="var(--wn)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontFamily: "var(--fh)", fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Stage Funnel</div>
          {STAGES.slice(0, 6).map(s => {
            const cnt = myDeals.filter(d => d.stage === s.id).length;
            const total = myDeals.length || 1;
            return (
              <div key={s.id} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 11, color: s.color, fontWeight: 600 }}>{s.icon} {s.label}</span>
                  <span style={{ fontSize: 10, fontFamily: "var(--fm)", color: "var(--t2)" }}>{cnt}</span>
                </div>
                <div className="pb" style={{ height: 4 }}>
                  <div className="pf" style={{ width: `${(cnt / total) * 100}%`, background: s.color }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Optimizer */}
      <div className="card aiglow" style={{ padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <I n="ai" s={16} c="#a78bfa" />
            <span style={{ fontFamily: "var(--fh)", fontSize: 16, fontWeight: 700 }}>AI Activity Optimizer</span>
            <span className="aibadge">✦ AI</span>
          </div>
          <div style={{ display: "flex", gap: 5 }}>
            {["today","week","month","quarter","year"].map(h => (
              <button key={h} className={`chip ${horizon === h ? "on" : ""}`} onClick={() => setHorizon(h)} style={{ textTransform: "capitalize", fontSize: 11, padding: "4px 9px" }}>{h}</button>
            ))}
          </div>
        </div>
        {loadPlan
          ? <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--t2)", fontSize: 13 }}><div className="spinner" />Building your {horizon} plan…</div>
          : <div style={{ fontSize: 13, color: "var(--tx)", lineHeight: 1.9, whiteSpace: "pre-wrap", maxHeight: 300, overflowY: "auto" }}>{aiPlan}</div>
        }
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button className="btn bp bsm" onClick={getAIPlan}><I n="refresh" s={12} /> Regenerate</button>
          <button className="btn bg bsm" onClick={() => navigator.clipboard?.writeText(aiPlan)}><I n="copy" s={12} /> Copy</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontFamily: "var(--fh)", fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Priority Actions Today</div>
          {[
            { e:"🔐", t:"Send Marampa contract for signature",   p:"URGENT", c:"var(--er)" },
            { e:"📋", t:"Follow up: Zanele structural breakdown", p:"HIGH",   c:"var(--wn)" },
            { e:"📞", t:"Scope call: Amina Diallo 10am",         p:"HIGH",   c:"var(--ac)" },
            { e:"💰", t:"Chase Kenmare overdue R185k",           p:"MEDIUM", c:"var(--or)" },
            { e:"📧", t:"Review 3 unread client emails",         p:"MEDIUM", c:"var(--pu)" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 10px", background: "var(--c2)", borderRadius: 7, marginBottom: 6, border: "1px solid var(--b)" }}>
              <span style={{ fontSize: 15 }}>{a.e}</span>
              <span style={{ flex: 1, fontSize: 12 }}>{a.t}</span>
              <span style={{ fontSize: 9, fontWeight: 800, fontFamily: "var(--fm)", padding: "2px 6px", borderRadius: 99, background: `${a.c}18`, color: a.c, border: `1px solid ${a.c}30` }}>{a.p}</span>
            </div>
          ))}
        </div>
        <AIBox loading={loadKPI} onRefresh={getAIKPI} title="AI KPI Insights">{aiKPI}</AIBox>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: PIPELINE
════════════════════════════════════════════════ */
function Pipeline() {
  const { contacts, deals, setDeals, activities, setActivities, currentUser, toast } = useApp();
  const [dragId, setDragId] = useState(null);
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null);
  const [editDeal, setEditDeal] = useState(null);
  const [view, setView] = useState("kanban");
  const [search, setSearch] = useState("");
  const [aiInsight, setAiInsight] = useState(""); const [loadAI, setLoadAI] = useState(false);

  const myDeals = deals.filter(d => d.companyId === currentUser.companyId);
  const filtered = myDeals.filter(d =>
    d.stage !== "closed_lost" &&
    (!search || d.name.toLowerCase().includes(search.toLowerCase()) || d.company.toLowerCase().includes(search.toLowerCase()))
  );

  const moveDeal = (id, stageId) => {
    const s = SM[stageId];
    setDeals(p => p.map(d => d.id === id ? { ...d, stage: stageId, enteredStage: toDay() } : d));
    if (selected?.id === id) setSelected(p => ({ ...p, stage: stageId, enteredStage: toDay() }));
    toast(`Moved to ${s.label}`, `${s.icon} ${s.prob}% probability`, s.color, s.icon);
    const auto = { id: mkId(), type: "note", title: `Stage → ${s.label}`, body: `Advanced to ${s.label}.`, dealId: id, contactId: selected?.contactId || null, userId: currentUser.id, createdAt: new Date().toISOString(), companyId: currentUser.companyId };
    setActivities(p => [auto, ...p]);
  };

  const saveDeal = d => {
    const isNew = !deals.some(x => x.id === d.id);
    setDeals(p => isNew ? [...p, { ...d, companyId: currentUser.companyId }] : p.map(x => x.id === d.id ? d : x));
    toast(isNew ? "Deal added" : "Deal updated", d.name, "var(--ac)", "🎯");
    setModal(null); setEditDeal(null);
  };

  const getDealAI = async deal => {
    setLoadAI(true);
    const s = SM[deal.stage];
    const txt = await callAI(`Sales coach for Enaleni Holdings. 3 bullet-point actions to advance: "${deal.name}" at ${deal.company} | Stage: ${s.label} (${s.prob}%) | Value: ${fmtM(deal.value, deal.currency)} | Health: ${deal.health} | Days in stage: ${dSince(deal.enteredStage)} | Next: ${deal.nextAction || "not set"}. Max 80 words. Use • bullets.`, 400);
    setAiInsight(txt); setLoadAI(false);
  };

  const selDeal = selected ? (deals.find(d => d.id === selected.id) || selected) : null;

  useEffect(() => { if (selDeal) getDealAI(selDeal); }, [selDeal?.id]);

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Main area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Toolbar */}
        <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 14px", borderBottom: "1px solid var(--b)", flexShrink: 0 }}>
          <div style={{ position: "relative", flex: 1, maxWidth: 260 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search deals…" style={{ paddingLeft: 32, height: 33 }} />
            <I n="search" s={13} c="var(--t3)" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          </div>
          {["kanban","list"].map(v => (
            <button key={v} className={`chip ${view === v ? "on" : ""}`} onClick={() => setView(v)} style={{ textTransform: "capitalize", fontSize: 12, padding: "4px 10px" }}>{v}</button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button className="btn bs bsm" onClick={() => setModal("activity")}><I n="activity" s={12} />Log Activity</button>
            <button className="btn bp bsm" onClick={() => { setEditDeal(null); setModal("deal"); }}><I n="plus" s={13} />Add Deal</button>
          </div>
        </div>
        {/* Stage progress strip */}
        <div style={{ display: "flex", height: 4, flexShrink: 0 }}>
          {STAGES.slice(0, 7).map(s => {
            const c = myDeals.filter(d => d.stage === s.id).length;
            return <div key={s.id} title={`${s.label}: ${c}`} style={{ flex: c || .3, background: `${s.color}55`, transition: "flex .5s" }} />;
          })}
        </div>

        {/* Kanban */}
        {view === "kanban" && (
          <div style={{ flex: 1, display: "flex", gap: 10, padding: "12px 14px", overflowX: "auto", alignItems: "flex-start" }}>
            {STAGES.slice(0, 7).map(stage => {
              const sd = filtered.filter(d => d.stage === stage.id);
              const val = sd.reduce((a, d) => a + d.value, 0);
              return (
                <div key={stage.id} style={{ minWidth: 218, flex: 1, display: "flex", flexDirection: "column" }}
                  onDragOver={e => { e.preventDefault(); e.currentTarget.style.background = `${stage.color}08`; }}
                  onDragLeave={e => { e.currentTarget.style.background = ""; }}
                  onDrop={e => { e.preventDefault(); e.currentTarget.style.background = ""; if (dragId) moveDeal(dragId, stage.id); setDragId(null); }}>
                  {/* Column header */}
                  <div style={{ padding: "9px 11px 7px", background: "var(--card)", border: "1px solid var(--b)", borderRadius: "var(--r) var(--r) 0 0", borderTop: `3px solid ${stage.color}`, position: "sticky", top: 0, zIndex: 4 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                      <span style={{ fontFamily: "var(--fh)", fontSize: 12, fontWeight: 700, color: stage.color }}>{stage.icon} {stage.label}</span>
                      <span style={{ fontSize: 9, fontFamily: "var(--fm)", background: `${stage.color}18`, color: stage.color, padding: "1px 5px", borderRadius: 99 }}>{sd.length}</span>
                    </div>
                    <div style={{ fontSize: 11, fontFamily: "var(--fm)", color: "var(--t2)" }}>{fmtM(val)}</div>
                    <div className="pb" style={{ marginTop: 5, height: 3 }}>
                      <div className="pf" style={{ width: `${stage.prob}%`, background: stage.color }} />
                    </div>
                  </div>
                  {/* Cards */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "6px 0", minHeight: 60 }}>
                    {sd.map(d => (
                      <div key={d.id} className="kcard" draggable onClick={() => setSelected(d.id === selected?.id ? null : d)}
                        onDragStart={() => setDragId(d.id)} onDragEnd={() => setDragId(null)}
                        style={{ borderLeft: `3px solid ${stage.color}`, opacity: dragId === d.id ? .4 : 1, background: selected?.id === d.id ? "var(--c3)" : "var(--c2)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 5 }}>
                          <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3, flex: 1, paddingRight: 5 }}>{d.name}</div>
                          <HRing score={d.health} size={34} />
                        </div>
                        <div style={{ fontSize: 11, color: "var(--t2)", marginBottom: 5 }}>{d.company}</div>
                        <div style={{ fontFamily: "var(--fm)", fontSize: 13, fontWeight: 700, color: "var(--ac2)", marginBottom: 5 }}>{fmtM(d.value, d.currency)}</div>
                        <div className="pb" style={{ height: 3 }}>
                          <div className="pf" style={{ width: `${stage.prob}%`, background: stage.color }} />
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: pCol(d.priority), display: "inline-block" }} />
                            <span style={{ fontSize: 9, fontFamily: "var(--fm)", color: stage.sla && dSince(d.enteredStage) > stage.sla ? "var(--er)" : "var(--t3)" }}>
                              {dSince(d.enteredStage)}d {stage.sla && dSince(d.enteredStage) > stage.sla ? "⚠" : ""}
                            </span>
                          </div>
                          <Av name={d.owner} size={20} />
                        </div>
                        {d.nextAction && (
                          <div style={{ marginTop: 5, fontSize: 10, color: "var(--t2)", padding: "3px 7px", background: `${stage.color}10`, borderRadius: 5, borderLeft: `2px solid ${stage.color}40` }}>
                            → {d.nextAction.length > 44 ? d.nextAction.slice(0, 44) + "…" : d.nextAction}
                          </div>
                        )}
                      </div>
                    ))}
                    {sd.length === 0 && <div style={{ padding: 12, textAlign: "center", fontSize: 11, color: "var(--t3)", fontStyle: "italic" }}>Drop here</div>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* List view */}
        {view === "list" && (
          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
            <table className="table">
              <thead>
                <tr><th>Deal</th><th>Company</th><th>Stage</th><th>Value</th><th>Health</th><th>Close</th><th>Owner</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(d => (
                  <tr key={d.id} onClick={() => setSelected(d.id === selected?.id ? null : d)}>
                    <td><div style={{ fontWeight: 600 }}>{d.name}</div><div style={{ fontSize: 10, color: "var(--t3)" }}>{d.tags?.slice(0, 2).join(" · ")}</div></td>
                    <td style={{ color: "var(--t2)" }}>{d.company}</td>
                    <td><SPill stageId={d.stage} /></td>
                    <td style={{ fontFamily: "var(--fm)", color: "var(--ac2)", fontWeight: 600 }}>{fmtM(d.value, d.currency)}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div className="pb" style={{ width: 48 }}><div className="pf" style={{ width: `${d.health}%`, background: hCol(d.health) }} /></div>
                        <span style={{ fontSize: 11, fontFamily: "var(--fm)", color: hCol(d.health) }}>{d.health}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 12, color: "var(--t2)" }}>{d.closeDate}</td>
                    <td><Av name={d.owner} size={22} /></td>
                    <td onClick={e => e.stopPropagation()}>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="btn bg bxs" onClick={() => { setEditDeal(d); setModal("deal"); }}><I n="edit" s={11} /></button>
                        <button className="btn bp bxs" onClick={() => {
                          const idx = STAGES.findIndex(s => s.id === d.stage);
                          const next = STAGES[idx + 1];
                          if (next && !["closed_won","closed_lost"].includes(next.id)) moveDeal(d.id, next.id);
                        }}>→</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Deal detail panel */}
      {selDeal && (
        <div className="sr" style={{ width: 330, flexShrink: 0, borderLeft: "1px solid var(--b)", padding: 14, overflowY: "auto", background: "var(--surf)", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "var(--fh)", fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{selDeal.name}</div>
              <div style={{ fontSize: 12, color: "var(--t2)", marginTop: 2 }}>{selDeal.company}</div>
            </div>
            <button className="btn bg bi" onClick={() => setSelected(null)}><I n="x" s={14} /></button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <SPill stageId={selDeal.stage} />
            <HRing score={selDeal.health} />
          </div>
          {SM[selDeal.stage]?.sla && dSince(selDeal.enteredStage) > SM[selDeal.stage].sla && (
            <div style={{ padding: "7px 10px", background: "rgba(244,63,94,.1)", border: "1px solid rgba(244,63,94,.3)", borderRadius: 7, fontSize: 11, color: "var(--er)" }}>
              ⚠ SLA exceeded — {dSince(selDeal.enteredStage)}d in stage (max {SM[selDeal.stage].sla}d)
            </div>
          )}
          <div className="fr" style={{ gap: 8 }}>
            {[
              { l: "Value",        v: fmtM(selDeal.value, selDeal.currency), c: "var(--ac2)" },
              { l: "Win Prob",     v: `${SM[selDeal.stage]?.prob}%`,         c: SM[selDeal.stage]?.color },
              { l: "Days In Stage",v: `${dSince(selDeal.enteredStage)}d`,    c: "var(--tx)" },
              { l: "Close Date",   v: selDeal.closeDate || "—",              c: "var(--tx)" },
            ].map((m, i) => (
              <div key={i} style={{ background: "var(--c2)", border: "1px solid var(--b)", borderRadius: 7, padding: "8px 10px" }}>
                <div style={{ fontSize: 9, color: "var(--t3)", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 3 }}>{m.l}</div>
                <div style={{ fontFamily: "var(--fm)", fontSize: 12, fontWeight: 700, color: m.c }}>{m.v}</div>
              </div>
            ))}
          </div>
          {/* Advance button */}
          {(() => {
            const idx = STAGES.findIndex(s => s.id === selDeal.stage);
            const next = STAGES[idx + 1];
            if (!next || next.id === "closed_lost") return null;
            return (
              <button className="btn bp bsm" style={{ justifyContent: "center" }} onClick={() => moveDeal(selDeal.id, next.id)}>
                {next.icon} Move to {next.label} →
              </button>
            );
          })()}
          {selDeal.nextAction && (
            <div style={{ padding: "8px 10px", background: `${SM[selDeal.stage]?.color}10`, border: `1px solid ${SM[selDeal.stage]?.color}25`, borderRadius: 7 }}>
              <div style={{ fontSize: 9, color: SM[selDeal.stage]?.color, fontWeight: 700, letterSpacing: ".5px", marginBottom: 3 }}>NEXT ACTION</div>
              <div style={{ fontSize: 12 }}>{selDeal.nextAction}</div>
            </div>
          )}
          {selDeal.notes && (
            <div style={{ fontSize: 12, color: "var(--t2)", lineHeight: 1.6, padding: "8px 10px", background: "var(--c2)", borderRadius: 7, border: "1px solid var(--b)" }}>{selDeal.notes}</div>
          )}
          <AIBox loading={loadAI} onRefresh={() => getDealAI(selDeal)} title="AI Deal Coach">{aiInsight}</AIBox>
          <ActivityFeed dealId={selDeal.id} contactId={selDeal.contactId} />
          <div style={{ display: "flex", gap: 7 }}>
            <button className="btn bs bsm" style={{ flex: 1, justifyContent: "center" }} onClick={() => { setEditDeal(selDeal); setModal("deal"); }}><I n="edit" s={12} />Edit</button>
            <button className="btn bd bsm" onClick={() => {
              if (window.confirm("Delete this deal?")) { setDeals(p => p.filter(x => x.id !== selDeal.id)); setSelected(null); toast("Deal deleted", selDeal.name, "var(--er)", "🗑"); }
            }}><I n="trash" s={12} /></button>
          </div>
        </div>
      )}

      {modal === "deal" && (
        <Modal title={editDeal ? "Edit Deal" : "Add New Deal"} onClose={() => { setModal(null); setEditDeal(null); }} size="mlg">
          <DealForm initial={editDeal} onSave={saveDeal} onClose={() => { setModal(null); setEditDeal(null); }} contacts={contacts} />
        </Modal>
      )}
      {modal === "activity" && (
        <Modal title="Log Activity" onClose={() => setModal(null)}>
          <ActivityForm dealId={selDeal?.id || null} contactId={selDeal?.contactId || null}
            onSave={a => { setActivities(p => [a, ...p]); toast("Activity logged", a.title, "var(--ok)", "✅"); setModal(null); }}
            onClose={() => setModal(null)} />
        </Modal>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: CONTACTS
════════════════════════════════════════════════ */
function Contacts() {
  const { contacts, setContacts, currentUser, toast } = useApp();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editC, setEditC] = useState(null);
  const [formData, setFormData] = useState({ name:"",company:"",email:"",phone:"",title:"",location:"",status:"Warm",stage:"prospecting",value:"",tags:"",notes:"" });

  const filtered = contacts.filter(c =>
    c.companyId === currentUser.companyId &&
    (!search || c.name.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase()))
  );

  const openAdd = () => { setEditC(null); setFormData({ name:"",company:"",email:"",phone:"",title:"",location:"",status:"Warm",stage:"prospecting",value:"",tags:"",notes:"" }); setShowForm(true); };
  const openEdit = c => { setEditC(c); setFormData({ ...c, value: c.value || "", tags: Array.isArray(c.tags) ? c.tags.join(", ") : (c.tags || "") }); setShowForm(true); };

  const saveC = () => {
    if (!formData.name.trim()) return;
    const record = {
      ...formData, id: editC?.id || mkId(), value: Number(formData.value) || 0,
      tags: formData.tags ? formData.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
      color: editC?.color || avCol(formData.name), score: editC?.score || 60,
      lastContact: "Just now", companyId: currentUser.companyId
    };
    setContacts(p => editC ? p.map(x => x.id === record.id ? record : x) : [...p, record]);
    toast(editC ? "Contact updated" : "Contact added", record.name, "var(--ac)", "👤");
    setShowForm(false);
  };

  const up = k => e => setFormData(p => ({ ...p, [k]: e.target.value }));

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 14px", borderBottom: "1px solid var(--b)", flexShrink: 0 }}>
          <div style={{ position: "relative", flex: 1, maxWidth: 280 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search contacts…" style={{ paddingLeft: 32, height: 33 }} />
            <I n="search" s={13} c="var(--t3)" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          </div>
          <div style={{ marginLeft: "auto" }} />
          <button className="btn bp bsm" onClick={openAdd}><I n="plus" s={12} />Add Contact</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          <table className="table">
            <thead><tr><th>Contact</th><th>Company</th><th>Status</th><th>Score</th><th>Stage</th><th>Value</th><th>Last Contact</th></tr></thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} onClick={() => setSelected(c.id === selected?.id ? null : c)} style={{ background: selected?.id === c.id ? "var(--gw2)" : "" }}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <Av name={c.name} color={c.color} size={28} />
                      <div><div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div><div style={{ fontSize: 11, color: "var(--t2)" }}>{c.title}</div></div>
                    </div>
                  </td>
                  <td style={{ color: "var(--t2)" }}>{c.company}</td>
                  <td><span className={`bdg ${c.status==="Hot"?"der":c.status==="Warm"?"dwn":"dac"}`}>{c.status}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <div className="pb" style={{ width: 44 }}><div className="pf" style={{ width: `${c.score}%`, background: hCol(c.score) }} /></div>
                      <span style={{ fontSize: 11, fontFamily: "var(--fm)", color: hCol(c.score) }}>{c.score}</span>
                    </div>
                  </td>
                  <td><SPill stageId={c.stage} /></td>
                  <td style={{ fontFamily: "var(--fm)", color: "var(--ac2)", fontSize: 12 }}>{fmtM(c.value)}</td>
                  <td style={{ fontSize: 12, color: "var(--t2)" }}>{c.lastContact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="sr" style={{ width: 300, flexShrink: 0, borderLeft: "1px solid var(--b)", padding: 14, overflowY: "auto", background: "var(--surf)", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <Av name={selected.name} color={selected.color} size={40} />
              <div style={{ fontFamily: "var(--fh)", fontSize: 15, fontWeight: 700, marginTop: 8 }}>{selected.name}</div>
              <div style={{ fontSize: 12, color: "var(--t2)" }}>{selected.company}</div>
            </div>
            <button className="btn bg bi" onClick={() => setSelected(null)}><I n="x" s={14} /></button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[{i:"email",v:selected.email},{i:"phone",v:selected.phone},{i:"map",v:selected.location},{i:"note",v:selected.title}].map((r,i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                <I n={r.i} s={13} c="var(--t3)" />
                <span style={{ color: "var(--t2)" }}>{r.v || "—"}</span>
              </div>
            ))}
          </div>
          {selected.tags?.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {selected.tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
            </div>
          )}
          {selected.notes && (
            <div style={{ fontSize: 12, color: "var(--t2)", lineHeight: 1.6, padding: "8px 10px", background: "var(--c2)", borderRadius: 7, border: "1px solid var(--b)" }}>{selected.notes}</div>
          )}
          <ActivityFeed contactId={selected.id} />
          <div style={{ display: "flex", gap: 7 }}>
            <button className="btn bs bsm" style={{ flex: 1, justifyContent: "center" }} onClick={() => openEdit(selected)}><I n="edit" s={12} />Edit</button>
            <button className="btn bd bsm" onClick={() => { if(window.confirm("Delete contact?")){ setContacts(p=>p.filter(x=>x.id!==selected.id)); setSelected(null); toast("Deleted",selected.name,"var(--er)","🗑"); } }}><I n="trash" s={12} /></button>
          </div>
        </div>
      )}

      {showForm && (
        <Modal title={editC ? "Edit Contact" : "Add Contact"} onClose={() => setShowForm(false)}>
          <div className="fr">
            <div className="fg"><label>Full Name *</label><input value={formData.name} onChange={up("name")} placeholder="Zanele Mokoena" /></div>
            <div className="fg"><label>Company</label><input value={formData.company} onChange={up("company")} /></div>
          </div>
          <div className="fr">
            <div className="fg"><label>Email *</label><input value={formData.email} onChange={up("email")} /></div>
            <div className="fg"><label>Phone</label><input value={formData.phone} onChange={up("phone")} /></div>
          </div>
          <div className="fr">
            <div className="fg"><label>Job Title</label><input value={formData.title} onChange={up("title")} /></div>
            <div className="fg"><label>Location</label><input value={formData.location} onChange={up("location")} /></div>
          </div>
          <div className="fr">
            <div className="fg"><label>Status</label><select value={formData.status} onChange={up("status")}>{["Hot","Warm","Cold"].map(s => <option key={s}>{s}</option>)}</select></div>
            <div className="fg"><label>Stage</label><select value={formData.stage} onChange={up("stage")}>{STAGES.map(s => <option key={s.id} value={s.id}>{s.icon} {s.label}</option>)}</select></div>
          </div>
          <div className="fr">
            <div className="fg"><label>Value (ZAR)</label><input value={formData.value} onChange={up("value")} type="number" /></div>
            <div className="fg"><label>Tags</label><input value={formData.tags} onChange={up("tags")} placeholder="Mining, Safety" /></div>
          </div>
          <div className="fg"><label>Notes</label><textarea value={formData.notes} onChange={up("notes")} style={{ height: 70, resize: "none" }} /></div>
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button className="btn bg" onClick={() => setShowForm(false)} style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
            <button className="btn bp" onClick={saveC} style={{ flex: 2, justifyContent: "center" }}><I n="check" s={13} />{editC ? "Save" : "Add Contact"}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: INTEGRATIONS
════════════════════════════════════════════════ */
function Integrations() {
  const { contacts, toast } = useApp();
  const [brevoKey, setBrevoKey] = useState("");
  const [brevoConnected, setBrevoConnected] = useState(false);
  const [msConnected, setMsConnected] = useState(false);
  const [msTab, setMsTab] = useState("planner");
  const [msTasks, setMsTasks] = useState(MS_TASKS_DATA);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({ title:"", bucket:"Sales", priority:"medium", assignee:"m1", dueDate:dFrom(3) });
  const [brevoLists] = useState([{ id:1, name:"Mining Prospects", contacts:847 },{ id:2, name:"Active Clients", contacts:124 },{ id:3, name:"Newsletter", contacts:2341 }]);
  const [aiBrevo, setAiBrevo] = useState(""); const [loadBrevo, setLoadBrevo] = useState(false);
  const MM = Object.fromEntries(MEMBERS_DATA.map(m => [m.id, m]));
  const pCol2 = { urgent:"var(--er)", medium:"var(--wn)", low:"var(--t3)" };

  const connectBrevo = () => {
    if (!brevoKey.trim()) { toast("Enter API key", "Paste your Brevo API key", "var(--er)", "⚠"); return; }
    setBrevoConnected(true);
    toast("Brevo connected!", "Email campaigns synced", "#10B981", "✅");
    (async () => {
      setLoadBrevo(true);
      const txt = await callAI("Email marketing expert. 3 Brevo campaign recommendations for Enaleni Holdings (B2B engineering, South Africa, mining sector). Lists: Mining Prospects 847, Active Clients 124. Focus on nurture, upsell, re-engagement. Max 100 words. Use • bullets.", 400);
      setAiBrevo(txt); setLoadBrevo(false);
    })();
  };

  const addMsTask = () => {
    if (!newTask.title.trim()) return;
    setMsTasks(p => [...p, { ...newTask, id: mkId(), progress: 0 }]);
    toast("Task created in Planner", newTask.title, "#3B82F6", "📋");
    setNewTask({ title:"", bucket:"Sales", priority:"medium", assignee:"m1", dueDate:dFrom(3) });
    setShowTaskForm(false);
  };

  return (
    <div className="fi" style={{ height: "100%", overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 18 }}>
      <SH title="Integrations" sub="Connect Brevo, Microsoft Teams & Planner, and more" />

      {/* BREVO */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "15px 18px", borderBottom: "1px solid var(--b)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(11,153,110,.15)", border: "1px solid rgba(11,153,110,.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📧</div>
            <div>
              <div style={{ fontFamily: "var(--fh)", fontSize: 15, fontWeight: 700 }}>Brevo (Sendinblue)</div>
              <div style={{ fontSize: 12, color: "var(--t2)" }}>Email marketing, SMS campaigns & transactional email</div>
            </div>
          </div>
          <span className={`bdg ${brevoConnected ? "dok" : "dwn"}`}>{brevoConnected ? "Connected" : "Not Connected"}</span>
        </div>
        <div style={{ padding: 18 }}>
          {!brevoConnected ? (
            <div>
              <div style={{ fontSize: 13, color: "var(--t2)", marginBottom: 12, lineHeight: 1.6 }}>Connect your Brevo account to sync CRM contacts, send campaigns, and track email performance directly from SalesOS.</div>
              <div style={{ display: "flex", gap: 10, maxWidth: 500 }}>
                <input value={brevoKey} onChange={e => setBrevoKey(e.target.value)} placeholder="Paste your Brevo API key (xkeysib-…)" style={{ flex: 1 }} />
                <button className="btn bbrevo" onClick={connectBrevo}><I n="link" s={13} />Connect Brevo</button>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
                {[{ l:"Contacts",v:"3,312" },{ l:"Lists",v:brevoLists.length },{ l:"Campaigns Sent",v:18 },{ l:"Avg Open Rate",v:"36.4%" }].map((s,i) => (
                  <div key={i} style={{ padding:"10px 12px", background:"var(--c2)", borderRadius:8, border:"1px solid var(--b)" }}>
                    <div style={{ fontSize:10, color:"var(--t3)", marginBottom:3 }}>{s.l}</div>
                    <div style={{ fontFamily:"var(--fm)", fontSize:16, fontWeight:700, color:"var(--ok)" }}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontFamily:"var(--fh)", fontSize:13, fontWeight:700, marginBottom:10 }}>Contact Lists</div>
                {brevoLists.map(l => (
                  <div key={l.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 12px", background:"var(--c2)", borderRadius:8, border:"1px solid var(--b)", marginBottom:7 }}>
                    <div><div style={{ fontSize:13, fontWeight:500 }}>{l.name}</div><div style={{ fontSize:11, color:"var(--t3)" }}>{l.contacts.toLocaleString()} contacts</div></div>
                    <div style={{ display:"flex", gap:6 }}>
                      <button className="btn bg bxs">View</button>
                      <button className="btn bbrevo bxs" onClick={() => toast("Campaign launched via Brevo", l.name, "#10B981", "📧")}>Send Campaign</button>
                    </div>
                  </div>
                ))}
                <button className="btn bbrevo bsm" onClick={() => toast("Synced!", `${contacts.length} CRM contacts → Brevo`, "#10B981", "🔄")}>
                  <I n="refresh" s={12} />Sync CRM Contacts → Brevo
                </button>
              </div>
              <AIBox loading={loadBrevo} title="AI Campaign Recommendations">{aiBrevo}</AIBox>
            </div>
          )}
        </div>
      </div>

      {/* MS 365 */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "15px 18px", borderBottom: "1px solid var(--b)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(37,99,235,.15)", border: "1px solid rgba(37,99,235,.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔵</div>
            <div>
              <div style={{ fontFamily: "var(--fh)", fontSize: 15, fontWeight: 700 }}>Microsoft 365</div>
              <div style={{ fontSize: 12, color: "var(--t2)" }}>Teams collaboration, Planner tasks & Outlook calendar</div>
            </div>
          </div>
          <span className={`bdg ${msConnected ? "dok" : "dwn"}`}>{msConnected ? "Connected" : "Not Connected"}</span>
        </div>
        <div style={{ padding: 18 }}>
          {!msConnected ? (
            <div style={{ maxWidth: 480 }}>
              <div style={{ padding: "14px 16px", background: "rgba(37,99,235,.06)", border: "1px solid rgba(37,99,235,.2)", borderRadius: 9, fontSize: 13, color: "var(--t2)", lineHeight: 1.7, marginBottom: 14 }}>
                Connect Microsoft 365 to sync:<br />
                ✦ Planner tasks ↔ SalesOS activities<br />
                ✦ Teams channels ↔ Deal conversations<br />
                ✦ Outlook calendar ↔ SalesOS calendar
              </div>
              <button className="btn bms" onClick={() => { setMsConnected(true); toast("Microsoft 365 connected!", "Teams & Planner synced", "#3B82F6", "✅"); }}>
                <I n="link" s={13} />Connect with Microsoft 365
              </button>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
                {["planner","teams"].map(t => <button key={t} className={`chip ${msTab===t?"on":""}`} onClick={()=>setMsTab(t)} style={{ textTransform: "capitalize" }}>{t==="planner"?"📋 Planner":"💬 Teams"}</button>)}
              </div>
              {msTab === "planner" && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                    <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700 }}>Planner Tasks</div>
                    <div style={{ display:"flex", gap:6 }}>
                      <button className="btn bg bsm"><I n="refresh" s={11} />Sync</button>
                      <button className="btn bms bsm" onClick={() => setShowTaskForm(p=>!p)}><I n="plus" s={12} />New Task</button>
                    </div>
                  </div>
                  {showTaskForm && (
                    <div style={{ padding:14, background:"var(--c2)", borderRadius:8, border:"1px solid rgba(37,99,235,.25)", marginBottom:12 }}>
                      <div className="fr">
                        <div className="fg"><label>Title</label><input value={newTask.title} onChange={e=>setNewTask(p=>({...p,title:e.target.value}))} placeholder="Task…" /></div>
                        <div className="fg"><label>Bucket</label><select value={newTask.bucket} onChange={e=>setNewTask(p=>({...p,bucket:e.target.value}))}><option>Sales</option><option>Delivery</option><option>Admin</option></select></div>
                      </div>
                      <div className="fr">
                        <div className="fg"><label>Priority</label><select value={newTask.priority} onChange={e=>setNewTask(p=>({...p,priority:e.target.value}))}><option value="urgent">Urgent</option><option value="medium">Medium</option><option value="low">Low</option></select></div>
                        <div className="fg"><label>Due Date</label><input value={newTask.dueDate} onChange={e=>setNewTask(p=>({...p,dueDate:e.target.value}))} type="date" /></div>
                      </div>
                      <div style={{ display:"flex", gap:8 }}>
                        <button className="btn bg bsm" onClick={()=>setShowTaskForm(false)}>Cancel</button>
                        <button className="btn bms bsm" onClick={addMsTask}><I n="check" s={12} />Create in Planner</button>
                      </div>
                    </div>
                  )}
                  <div style={{ display:"flex", gap:10 }}>
                    {["Sales","Delivery","Admin"].map(bucket => {
                      const tasks = msTasks.filter(t => t.bucket === bucket);
                      return (
                        <div key={bucket} style={{ flex:1 }}>
                          <div style={{ fontSize:11, fontWeight:700, color:"var(--t3)", letterSpacing:".5px", textTransform:"uppercase", marginBottom:8 }}>{bucket} ({tasks.length})</div>
                          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                            {tasks.map(t => {
                              const assignee = MM[t.assignee];
                              return (
                                <div key={t.id} style={{ padding:"10px 11px", background:"var(--c2)", borderRadius:7, border:`1px solid ${t.priority==="urgent"?"rgba(244,63,94,.3)":"var(--b)"}`, borderLeft:`3px solid ${pCol2[t.priority]||"var(--t3)"}` }}>
                                  <div style={{ fontSize:12, fontWeight:600, marginBottom:5 }}>{t.title}</div>
                                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
                                    <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                                      {assignee && <Av name={assignee.name} size={18} />}
                                      <span style={{ fontSize:10, color:"var(--t2)" }}>{assignee?.name?.split(" ")[0]}</span>
                                    </div>
                                    <span style={{ fontSize:9, color:"var(--t3)", fontFamily:"var(--fm)" }}>{fmtDate(t.dueDate)}</span>
                                  </div>
                                  <div className="pb" style={{ height:3, marginBottom:3 }}>
                                    <div className="pf" style={{ width:`${t.progress}%`, background:"#3B82F6" }} />
                                  </div>
                                  <div style={{ fontSize:9, color:"var(--t3)", textAlign:"right" }}>{t.progress}%</div>
                                  <button className="btn bms bxs" style={{ width:"100%", justifyContent:"center", marginTop:5, fontSize:10 }}
                                    onClick={() => { setMsTasks(p=>p.map(x=>x.id===t.id?{...x,progress:Math.min(x.progress+25,100)}:x)); toast("Progress updated",`${t.title}`,  "#3B82F6","📊"); }}>
                                    Update Progress
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {msTab === "teams" && (
                <div>
                  <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700, marginBottom:12 }}>Teams Channels</div>
                  {[
                    { name:"Sales & Pipeline",    desc:"Deal updates, proposals, client intel",    members:4, unread:3 },
                    { name:"Delivery & Projects", desc:"Project status, site updates, tech queries", members:3, unread:1 },
                    { name:"General",             desc:"Announcements & general comms",              members:5, unread:0 },
                  ].map((ch, i) => (
                    <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", background:"var(--c2)", borderRadius:8, border:"1px solid var(--b)", marginBottom:8 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div style={{ width:34, height:34, borderRadius:8, background:"rgba(37,99,235,.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>💬</div>
                        <div><div style={{ fontSize:13, fontWeight:600 }}>{ch.name}</div><div style={{ fontSize:11, color:"var(--t2)" }}>{ch.desc}</div></div>
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        {ch.unread > 0 && <span style={{ padding:"1px 7px", borderRadius:99, background:"var(--er)", color:"#fff", fontSize:10, fontFamily:"var(--fm)" }}>{ch.unread}</span>}
                        <span style={{ fontSize:11, color:"var(--t3)" }}>{ch.members} members</span>
                        <button className="btn bms bxs" onClick={() => toast("Opening Teams…", ch.name, "#3B82F6", "💬")}>Open</button>
                      </div>
                    </div>
                  ))}
                  <button className="btn bms bsm" onClick={() => toast("Deal posted to Teams", "Marampa Network Audit → #Sales", "#3B82F6", "💬")}>
                    <I n="send" s={12} />Post Deal Update to Teams
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Other */}
      <div>
        <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700, marginBottom:10 }}>Other Integrations</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
          {[
            { name:"Google Analytics 4", desc:"Website visitor tracking",  icon:"🔍", connected:true  },
            { name:"Xero",               desc:"Accounting & invoices",      icon:"💼", connected:false },
            { name:"WhatsApp Business",  desc:"WhatsApp messaging API",     icon:"💬", connected:false },
            { name:"Slack",              desc:"Team notifications",         icon:"🔔", connected:false },
            { name:"Calendly",           desc:"Meeting scheduling",         icon:"📅", connected:false },
            { name:"Zapier",             desc:"Automation workflows",       icon:"⚡", connected:false },
          ].map((int, i) => (
            <div key={i} className="card" style={{ padding:14, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                <span style={{ fontSize:20 }}>{int.icon}</span>
                <div><div style={{ fontSize:12, fontWeight:600 }}>{int.name}</div><div style={{ fontSize:11, color:"var(--t2)" }}>{int.desc}</div></div>
              </div>
              <button className={`btn bsm ${int.connected?"bgreen":"bs"}`} onClick={() => toast(int.connected?"Disconnected":"Connecting…", int.name, int.connected?"var(--er)":"var(--ok)", int.connected?"🔌":"🔗")}>
                {int.connected?"Connected":"Connect"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: PROJECTS
════════════════════════════════════════════════ */
function Projects() {
  const { projects, setProjects, deals, currentUser, toast } = useApp();
  const [selected, setSelected] = useState(null);
  const MM = Object.fromEntries(MEMBERS_DATA.map(m => [m.id, m]));
  const myP = projects.filter(p => p.companyId === currentUser.companyId);
  const wonDeals = deals.filter(d => d.stage === "closed_won" && d.companyId === currentUser.companyId && !myP.some(p => p.dealId === d.id));
  const TASK_STATUS = ["todo","in_progress","review","done"];
  const TS_LABEL = { todo:"To Do", in_progress:"In Progress", review:"In Review", done:"Done" };
  const TS_COLOR = { todo:"var(--t3)", in_progress:"var(--ac)", review:"var(--wn)", done:"var(--ok)" };

  const updateTask = (projectId, taskId, status) => {
    setProjects(p => p.map(proj => proj.id === projectId ? { ...proj, tasks: proj.tasks.map(t => t.id === taskId ? { ...t, status } : t) } : proj));
    toast("Task updated", "", TS_COLOR[status], status === "done" ? "✅" : "→");
  };

  const createProject = d => {
    const np = { id:mkId(), name:d.name, client:d.company, dealId:d.id, status:"active", startDate:toDay(), endDate:dFrom(90), budget:d.value, spent:0, progress:0, owner:currentUser.id, team:[currentUser.id], companyId:currentUser.companyId, tasks:[{ id:mkId(), title:"Project initiation & kickoff", status:"todo", assignee:currentUser.id, due:dFrom(5), hours:8 }] };
    setProjects(p => [...p, np]); setSelected(np); toast("Project created", d.name, "var(--ok)", "🚀");
  };

  return (
    <div className="fi" style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
      <div style={{ display:"flex", gap:10, alignItems:"center", padding:"10px 14px", borderBottom:"1px solid var(--b)", flexShrink:0 }}>
        <div style={{ fontFamily:"var(--fh)", fontSize:16, fontWeight:700 }}>Projects</div>
        <span style={{ fontSize:12, color:"var(--t2)" }}>— Triggered by Closed Won deals</span>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {myP.map(p => <button key={p.id} className={`chip ${selected?.id===p.id?"on":""}`} onClick={() => setSelected(p===selected?null:p)} style={{ fontSize:11 }}>{p.name.length>22?p.name.slice(0,22)+"…":p.name}</button>)}
        </div>
      </div>

      {selected ? (
        <div style={{ flex:1, display:"flex", overflow:"hidden" }}>
          <div style={{ flex:1, overflowX:"auto", padding:"12px 14px" }}>
            <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
              {TASK_STATUS.map(status => {
                const tasks = selected.tasks.filter(t => t.status === status);
                return (
                  <div key={status} style={{ minWidth:218, flex:1, display:"flex", flexDirection:"column" }}
                    onDragOver={e => e.preventDefault()}
                    onDrop={e => { e.preventDefault(); const tid=e.dataTransfer.getData("tid"); if(tid) updateTask(selected.id,tid,status); }}>
                    <div style={{ padding:"8px 11px", background:"var(--card)", border:"1px solid var(--b)", borderRadius:"var(--r) var(--r) 0 0", borderTop:`3px solid ${TS_COLOR[status]}` }}>
                      <div style={{ fontSize:12, fontWeight:700, color:TS_COLOR[status] }}>{TS_LABEL[status]}</div>
                      <div style={{ fontSize:10, color:"var(--t3)" }}>{tasks.length} tasks</div>
                    </div>
                    <div style={{ display:"flex", flexDirection:"column", gap:6, padding:"6px 0", minHeight:60 }}>
                      {tasks.map(t => {
                        const a = MM[t.assignee];
                        return (
                          <div key={t.id} className="kcard" draggable onDragStart={e => e.dataTransfer.setData("tid", t.id)}>
                            <div style={{ fontSize:12, fontWeight:600, marginBottom:5 }}>{t.title}</div>
                            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                              <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                                {a && <Av name={a.name} size={20} />}
                                <span style={{ fontSize:10, color:"var(--t2)" }}>{a?.name?.split(" ")[0]}</span>
                              </div>
                              <span style={{ fontSize:10, color:"var(--t3)" }}>{fmtDate(t.due)}</span>
                            </div>
                            <div style={{ fontSize:10, color:"var(--t3)" }}>{t.hours}h budgeted</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ width:260, flexShrink:0, borderLeft:"1px solid var(--b)", padding:14, overflowY:"auto", background:"var(--surf)" }}>
            <button className="btn bg bxs" style={{ marginBottom:12 }} onClick={() => setSelected(null)}><I n="chevl" s={11} />All Projects</button>
            <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700, marginBottom:12 }}>{selected.name}</div>
            {[{ l:"Client",v:selected.client },{ l:"Budget",v:fmtM(selected.budget) },{ l:"Spent",v:fmtM(selected.spent) },{ l:"Progress",v:`${selected.progress}%` },{ l:"End Date",v:fmtDate(selected.endDate) }].map((m,i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"6px 8px", background:"var(--c2)", borderRadius:6, marginBottom:5 }}>
                <span style={{ fontSize:11, color:"var(--t3)" }}>{m.l}</span>
                <span style={{ fontSize:12, fontWeight:500 }}>{m.v}</span>
              </div>
            ))}
            <div className="divider" />
            <div className="pb" style={{ marginBottom:4 }}><div className="pf" style={{ width:`${selected.progress}%`, background:"var(--ok)" }} /></div>
            <div style={{ fontSize:11, color:"var(--ok)", fontFamily:"var(--fm)", marginBottom:12 }}>{selected.progress}% complete</div>
            <div style={{ fontSize:11, color:"var(--t3)", marginBottom:6 }}>Team</div>
            {selected.team.map((mid, i) => {
              const m = MM[mid];
              return m ? <div key={i} style={{ display:"flex", alignItems:"center", gap:7, marginBottom:6 }}><Av name={m.name} size={24} /><span style={{ fontSize:12 }}>{m.name}</span></div> : null;
            })}
          </div>
        </div>
      ) : (
        <div style={{ flex:1, padding:16, overflowY:"auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
            {myP.map(p => (
              <div key={p.id} className="card" style={{ padding:16, cursor:"pointer", transition:"border-color .15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor="var(--ac)"}
                onMouseLeave={e => e.currentTarget.style.borderColor="var(--b)"}
                onClick={() => setSelected(p)}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                  <div><div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700 }}>{p.name}</div><div style={{ fontSize:12, color:"var(--t2)", marginTop:2 }}>{p.client}</div></div>
                  <span className={`bdg ${p.status==="active"?"dok":"dwn"}`}>{p.status}</span>
                </div>
                <div className="pb" style={{ marginBottom:5 }}><div className="pf" style={{ width:`${p.progress}%`, background:"var(--ok)" }} /></div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12 }}>
                  <span style={{ color:"var(--ok)", fontFamily:"var(--fm)" }}>{p.progress}% done</span>
                  <span style={{ color:"var(--t2)" }}>{p.tasks.filter(t=>t.status==="done").length}/{p.tasks.length} tasks</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:8, fontSize:11, color:"var(--t2)" }}>
                  <span>Budget: {fmtM(p.budget)}</span><span>Spent: {fmtM(p.spent)}</span><span>{fmtDate(p.endDate)}</span>
                </div>
              </div>
            ))}
            {wonDeals.map(d => (
              <div key={d.id} className="card" style={{ padding:16, border:"1px dashed var(--b2)", cursor:"pointer", opacity:.75, transition:"opacity .15s" }}
                onMouseEnter={e => e.currentTarget.style.opacity="1"}
                onMouseLeave={e => e.currentTarget.style.opacity=".75"}
                onClick={() => createProject(d)}>
                <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700, marginBottom:4 }}>+ {d.name}</div>
                <div style={{ fontSize:12, color:"var(--t2)", marginBottom:6 }}>{d.company} — {fmtM(d.value,d.currency)}</div>
                <div style={{ fontSize:12, color:"var(--ac2)" }}>Click to create project from this Closed Won deal →</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: PAYMENTS
════════════════════════════════════════════════ */
function Payments() {
  const { invoices, setInvoices, contacts, currentUser, toast } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [inv, setInv] = useState({ client:"", contactId:"", currency:"ZAR", due:dFrom(30), description:"", items:[{ desc:"", amount:"" }] });
  const myInv = invoices.filter(i => i.companyId === currentUser.companyId);
  const paid = myInv.filter(i=>i.status==="Paid").reduce((a,i)=>a+i.amount,0);
  const pending = myInv.filter(i=>i.status==="Pending").reduce((a,i)=>a+i.amount,0);
  const overdue = myInv.filter(i=>i.status==="Overdue").reduce((a,i)=>a+i.amount,0);
  const total = inv.items.reduce((a,it)=>a+Number(it.amount||0),0);
  const addItem = () => setInv(p=>({...p,items:[...p.items,{desc:"",amount:""}]}));
  const updItem = (i,k,v) => setInv(p=>({...p,items:p.items.map((it,j)=>j===i?{...it,[k]:v}:it)}));
  const saveInv = () => {
    if(!inv.client.trim()) return;
    setInvoices(p=>[...p,{...inv,id:`INV-${Date.now()}`,amount:total,status:"Draft",date:toDay(),companyId:currentUser.companyId,items:inv.items.map(it=>({...it,amount:Number(it.amount)}))}]);
    toast("Invoice created",inv.description||inv.client,"var(--ok)","💰");
    setShowForm(false); setInv({client:"",contactId:"",currency:"ZAR",due:dFrom(30),description:"",items:[{desc:"",amount:""}]});
  };
  const sc = { Paid:"dok", Pending:"dwn", Draft:"dac", Overdue:"der" };
  const myContacts = contacts.filter(c=>c.companyId===currentUser.companyId);

  return (
    <div className="fi" style={{ height:"100%", overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:16 }}>
      <SH title="Payments & Invoicing" sub="Track revenue, invoices & collections" action={<button className="btn bp bsm" onClick={()=>setShowForm(true)}><I n="plus" s={12} />New Invoice</button>} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
        <SC label="Total Invoiced" value={fmtM(myInv.reduce((a,i)=>a+i.amount,0))} icon="dollar" color="var(--ac)" />
        <SC label="Paid" value={fmtM(paid)} icon="check" color="var(--ok)" />
        <SC label="Pending" value={fmtM(pending)} icon="clock" color="var(--wn)" />
        <SC label="Overdue" value={fmtM(overdue)} icon="bell" color="var(--er)" />
      </div>
      <div className="card" style={{ padding:0, overflow:"hidden" }}>
        <table className="table">
          <thead><tr><th>Invoice #</th><th>Client</th><th>Description</th><th>Amount</th><th>Status</th><th>Due</th><th>Actions</th></tr></thead>
          <tbody>
            {myInv.map(i => (
              <tr key={i.id}>
                <td style={{ fontFamily:"var(--fm)", color:"var(--ac2)", fontSize:12 }}>{i.id}</td>
                <td style={{ fontWeight:500 }}>{i.client}</td>
                <td style={{ fontSize:12, color:"var(--t2)", maxWidth:180 }}><div style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{i.description}</div></td>
                <td style={{ fontFamily:"var(--fm)", fontWeight:600 }}>{i.currency} {i.amount.toLocaleString()}</td>
                <td><span className={`bdg ${sc[i.status]||"dac"}`}>{i.status}</span></td>
                <td style={{ fontSize:12, color:i.status==="Overdue"?"var(--er)":"var(--t2)" }}>{fmtDate(i.due)}</td>
                <td>
                  <div style={{ display:"flex", gap:4 }}>
                    <button className="btn bg bxs"><I n="eye" s={11} /></button>
                    <button className="btn bg bxs"><I n="send" s={11} /></button>
                    {i.status==="Pending" && <button className="btn bgreen bxs" onClick={()=>{ setInvoices(p=>p.map(x=>x.id===i.id?{...x,status:"Paid"}:x)); toast("Marked paid",i.client,"var(--ok)","💚"); }}>Mark Paid</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showForm && (
        <Modal title="Create Invoice" onClose={()=>setShowForm(false)} size="mlg">
          <div className="fr">
            <div className="fg"><label>Contact</label><select value={inv.contactId} onChange={e=>{ const c=myContacts.find(x=>x.id===e.target.value); setInv(p=>({...p,contactId:e.target.value,client:c?.company||p.client})); }}><option value="">Select contact…</option>{myContacts.map(c=><option key={c.id} value={c.id}>{c.name} — {c.company}</option>)}</select></div>
            <div className="fg"><label>Currency</label><select value={inv.currency} onChange={e=>setInv(p=>({...p,currency:e.target.value}))}><option>ZAR</option><option>USD</option><option>EUR</option></select></div>
          </div>
          <div className="fr">
            <div className="fg"><label>Client Name</label><input value={inv.client} onChange={e=>setInv(p=>({...p,client:e.target.value}))} placeholder="Company name" /></div>
            <div className="fg"><label>Due Date</label><input value={inv.due} onChange={e=>setInv(p=>({...p,due:e.target.value}))} type="date" /></div>
          </div>
          <div className="fg"><label>Description</label><input value={inv.description} onChange={e=>setInv(p=>({...p,description:e.target.value}))} /></div>
          <div style={{ marginBottom:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:7 }}><label style={{ margin:0 }}>Line Items</label><button className="btn bg bxs" onClick={addItem}><I n="plus" s={11} />Add</button></div>
            {inv.items.map((it,i) => (
              <div key={i} style={{ display:"flex", gap:8, marginBottom:6, alignItems:"center" }}>
                <input value={it.desc} onChange={e=>updItem(i,"desc",e.target.value)} placeholder="Description" style={{ flex:3 }} />
                <input value={it.amount} onChange={e=>updItem(i,"amount",e.target.value)} placeholder="Amount" type="number" style={{ flex:1 }} />
                {inv.items.length>1 && <button className="btn bg bi bxs" onClick={()=>setInv(p=>({...p,items:p.items.filter((_,j)=>j!==i)}))}><I n="x" s={11} /></button>}
              </div>
            ))}
            <div style={{ textAlign:"right", padding:"7px 0", borderTop:"1px solid var(--b)", fontFamily:"var(--fm)", fontSize:13, fontWeight:700 }}>Total: {inv.currency} {total.toLocaleString()}</div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn bg" onClick={()=>setShowForm(false)} style={{ flex:1, justifyContent:"center" }}>Cancel</button>
            <button className="btn bp" onClick={saveInv} style={{ flex:2, justifyContent:"center" }}><I n="check" s={13} />Create Invoice</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: ADMIN
════════════════════════════════════════════════ */
function Admin() {
  const { members, setMembers, activeCompany, currentUser, toast } = useApp();
  const [tab, setTab] = useState("team");
  const [showInvite, setShowInvite] = useState(false);
  const [inv, setInv] = useState({ name:"", email:"", role:"Member", permissions:[] });
  const ROLES = ["Owner","Admin","Member","Viewer"];
  const PERMS = ["pipeline","contacts","projects","timesheets","reports","payments","admin"];
  const companyM = members.filter(m => m.companyId === activeCompany.id);
  const rCol = r => ({Owner:"var(--er)",Admin:"var(--wn)",Member:"var(--ac2)",Viewer:"var(--t2)"})[r]||"var(--t2)";

  const sendInvite = () => {
    if (!inv.name.trim() || !inv.email.trim()) return;
    const nm = { id:mkId(), name:inv.name, email:inv.email, role:inv.role, status:"invited", companyId:activeCompany.id, color:avCol(inv.name), lastLogin:null, permissions:inv.permissions.length?inv.permissions:["pipeline","contacts"] };
    setMembers(p=>[...p,nm]);
    toast("Invitation sent!",`${inv.name} <${inv.email}>`, "var(--ok)","📧");
    setShowInvite(false); setInv({name:"",email:"",role:"Member",permissions:[]});
  };

  const removeMember = m => {
    if (m.id===currentUser.id) { toast("Cannot remove yourself","","var(--er)","⚠"); return; }
    if (window.confirm(`Remove ${m.name}?`)) { setMembers(p=>p.filter(x=>x.id!==m.id)); toast("Member removed",m.name,"var(--er)","🗑"); }
  };

  const togglePerm = p => setInv(x=>({ ...x, permissions:x.permissions.includes(p)?x.permissions.filter(y=>y!==p):[...x.permissions,p] }));

  return (
    <div className="fi" style={{ height:"100%", overflowY:"auto", padding:18, display:"flex", flexDirection:"column", gap:16 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
        <SH title="Administration" sub={`Managing ${activeCompany.name}`} />
        <div style={{ display:"flex", gap:6 }}>
          {["team","roles","companies","audit"].map(t=><button key={t} className={`chip ${tab===t?"on":""}`} onClick={()=>setTab(t)} style={{ textTransform:"capitalize" }}>{t}</button>)}
        </div>
      </div>

      {tab==="team" && (
        <>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
            <SC label="Total Members" value={companyM.length} icon="users" color="var(--ac)" />
            <SC label="Active" value={companyM.filter(m=>m.status==="active").length} icon="check" color="var(--ok)" />
            <SC label="Invited Pending" value={companyM.filter(m=>m.status==="invited").length} icon="mail2" color="var(--wn)" />
            <SC label="Admins + Owners" value={companyM.filter(m=>["Owner","Admin"].includes(m.role)).length} icon="shield" color="var(--pu)" />
          </div>
          <div className="card" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 16px", borderBottom:"1px solid var(--b)" }}>
              <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700 }}>Team Members — {activeCompany.name}</div>
              <button className="btn bp bsm" onClick={()=>setShowInvite(true)}><I n="mail2" s={12} />Invite Member</button>
            </div>
            <table className="table">
              <thead><tr><th>Member</th><th>Email</th><th>Role</th><th>Status</th><th>Permissions</th><th>Last Login</th><th>Actions</th></tr></thead>
              <tbody>
                {companyM.map(m => (
                  <tr key={m.id}>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                        <Av name={m.name} color={m.color} size={30} />
                        <div style={{ fontWeight:600, fontSize:13 }}>{m.name}{m.id===currentUser.id&&<span style={{ marginLeft:5, fontSize:9, color:"var(--ac2)", fontFamily:"var(--fm)" }}>(you)</span>}</div>
                      </div>
                    </td>
                    <td style={{ fontSize:12, color:"var(--t2)" }}>{m.email}</td>
                    <td><span style={{ fontSize:11, fontWeight:700, color:rCol(m.role) }}>{m.role}</span></td>
                    <td><span className={`bdg ${m.status==="active"?"dok":"dwn"}`}>{m.status}</span></td>
                    <td>
                      <div style={{ display:"flex", gap:3, flexWrap:"wrap", maxWidth:180 }}>
                        {(m.permissions[0]==="all" ? ["All Access"] : m.permissions.slice(0,3)).map((p,i)=><span key={i} className="tag" style={{ fontSize:9 }}>{p}</span>)}
                        {m.permissions[0]!=="all" && m.permissions.length>3 && <span style={{ fontSize:9, color:"var(--t3)" }}>+{m.permissions.length-3}</span>}
                      </div>
                    </td>
                    <td style={{ fontSize:11, color:"var(--t2)" }}>{m.lastLogin?fmtDate(m.lastLogin):"Never"}</td>
                    <td>
                      <div style={{ display:"flex", gap:5 }}>
                        <button className="btn bg bxs"><I n="edit" s={11} /></button>
                        {m.id!==currentUser.id && m.role!=="Owner" && <button className="btn bd bxs" onClick={()=>removeMember(m)}><I n="trash" s={11} /></button>}
                        {m.status==="invited" && <button style={{ padding:"3px 8px", fontSize:11, background:"rgba(245,158,11,.1)", color:"var(--wn)", border:"1px solid rgba(245,158,11,.25)", borderRadius:"var(--rs)", cursor:"pointer" }} onClick={()=>toast("Invite resent",m.email,"var(--wn)","📧")}>Resend</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab==="roles" && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
          {[
            { role:"Owner",  color:"var(--er)", desc:"Full control. Manages billing, can delete company, assigns all roles.", perms:["All permissions + billing + company deletion"] },
            { role:"Admin",  color:"var(--wn)", desc:"Manages team members and all modules except billing.", perms:["All modules","Team management","Settings","Reports"] },
            { role:"Member", color:"var(--ac2)",desc:"Standard sales & delivery access. Cannot manage team.", perms:["Pipeline","Contacts","Projects","Timesheets","Calendar"] },
            { role:"Viewer", color:"var(--t2)", desc:"Read-only access. Can view but not create or edit.", perms:["View Dashboard","View Pipeline","View Reports"] },
          ].map((r,i) => (
            <div key={i} className="card" style={{ padding:16, borderLeft:`4px solid ${r.color}` }}>
              <div style={{ fontFamily:"var(--fh)", fontSize:15, fontWeight:700, color:r.color, marginBottom:6 }}>{r.role}</div>
              <div style={{ fontSize:12, color:"var(--t2)", marginBottom:10, lineHeight:1.6 }}>{r.desc}</div>
              {r.perms.map((p,j)=><div key={j} style={{ display:"flex", alignItems:"center", gap:7, fontSize:12, marginBottom:3 }}><I n="check" s={12} c="var(--ok)" />{p}</div>)}
              <div style={{ marginTop:10, fontSize:11, color:"var(--t3)" }}>{companyM.filter(m=>m.role===r.role).length} member(s)</div>
            </div>
          ))}
        </div>
      )}

      {tab==="companies" && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {COMPANIES.map(co=>(
            <div key={co.id} className="card" style={{ padding:16, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:44, height:44, borderRadius:11, background:`${co.color}22`, color:co.color, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--fh)", fontSize:14, fontWeight:800 }}>{co.logo}</div>
                <div>
                  <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700 }}>{co.name}</div>
                  <div style={{ fontSize:12, color:"var(--t2)" }}>{co.industry} · {co.currency}</div>
                  <div style={{ fontSize:11, color:"var(--t3)", marginTop:2 }}>{MEMBERS_DATA.filter(m=>m.companyId===co.id).length} members</div>
                </div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span className={`bdg ${co.plan==="Professional"?"dac":"dwn"}`}>{co.plan}</span>
                <span className={`bdg ${co.active?"dok":"der"}`}>{co.active?"Active":"Suspended"}</span>
                <button className="btn bg bsm"><I n="settings" s={12} />Manage</button>
              </div>
            </div>
          ))}
          <button className="btn bp bsm" style={{ alignSelf:"flex-start" }}><I n="plus" s={12} />Add New Company</button>
        </div>
      )}

      {tab==="audit" && (
        <div className="card" style={{ padding:0, overflow:"hidden" }}>
          <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--b)", fontFamily:"var(--fh)", fontSize:14, fontWeight:700 }}>Audit Log</div>
          <table className="table">
            <thead><tr><th>Action</th><th>User</th><th>Resource</th><th>Timestamp</th></tr></thead>
            <tbody>
              {[
                { action:"Deal stage changed",user:"AM Nemutshili",   resource:"Marampa Network Audit → Verbal Commit",    time:dAgo(0)+"T10:30:00" },
                { action:"Contact created",  user:"Shumani Nemutshili",resource:"Lungelo Dlamini (Anglo American)",         time:dAgo(1)+"T09:15:00" },
                { action:"Invoice paid",     user:"AM Nemutshili",   resource:"INV-inv4 — Royal Bafokeng R392,500",        time:dAgo(1)+"T14:00:00" },
                { action:"Member invited",   user:"AM Nemutshili",   resource:"thandi@enaleni.co.za (Member)",             time:dAgo(2)+"T11:00:00" },
                { action:"Activity logged",  user:"Owen Kofi Darko", resource:"Demo — Fleet Metrics Hub POC",              time:dAgo(3)+"T14:00:00" },
                { action:"Deal created",     user:"Shumani Nemutshili",resource:"Belt Conveyor System — R1.2M",            time:dAgo(4)+"T10:00:00" },
              ].map((log,i)=>(
                <tr key={i}>
                  <td style={{ fontWeight:500 }}>{log.action}</td>
                  <td style={{ color:"var(--t2)" }}>{log.user}</td>
                  <td style={{ fontSize:12, color:"var(--t2)", maxWidth:240 }}><div style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{log.resource}</div></td>
                  <td style={{ fontSize:11, fontFamily:"var(--fm)", color:"var(--t3)" }}>{fmtDT(log.time)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showInvite && (
        <Modal title="Invite Team Member" onClose={()=>setShowInvite(false)}>
          <div className="fr">
            <div className="fg"><label>Full Name *</label><input value={inv.name} onChange={e=>setInv(p=>({...p,name:e.target.value}))} placeholder="Jane Smith" /></div>
            <div className="fg"><label>Email *</label><input value={inv.email} onChange={e=>setInv(p=>({...p,email:e.target.value}))} placeholder="jane@company.co.za" type="email" /></div>
          </div>
          <div className="fg"><label>Role</label><select value={inv.role} onChange={e=>setInv(p=>({...p,role:e.target.value}))}>{ROLES.map(r=><option key={r}>{r}</option>)}</select></div>
          <div className="fg">
            <label>Module Access</label>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:4 }}>
              {PERMS.map(p=>(
                <button key={p} onClick={()=>togglePerm(p)} style={{ padding:"4px 10px", borderRadius:99, fontSize:12, border:`1px solid ${inv.permissions.includes(p)?"var(--ac)":"var(--b2)"}`, background:inv.permissions.includes(p)?"var(--glow)":"transparent", color:inv.permissions.includes(p)?"var(--ac2)":"var(--t2)", cursor:"pointer", textTransform:"capitalize" }}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ padding:"12px 14px", background:"rgba(14,165,233,.06)", border:"1px solid rgba(14,165,233,.2)", borderRadius:8, fontSize:12, color:"var(--t2)", lineHeight:1.7, marginBottom:14 }}>
            An invitation will be sent to <strong style={{ color:"var(--ac2)" }}>{inv.email||"the member"}</strong> to join <strong>{activeCompany.name}</strong> as <strong>{inv.role}</strong>.
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn bg" onClick={()=>setShowInvite(false)} style={{ flex:1, justifyContent:"center" }}>Cancel</button>
            <button className="btn bp" onClick={sendInvite} style={{ flex:2, justifyContent:"center" }}><I n="mail2" s={13} />Send Invitation</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: REPORTS
════════════════════════════════════════════════ */
function Reports() {
  const { deals, invoices, currentUser } = useApp();
  const [aiReport, setAiReport] = useState(""); const [loading, setLoading] = useState(false);
  const myDeals = deals.filter(d=>d.companyId===currentUser.companyId);
  const won = myDeals.filter(d=>d.stage==="closed_won");
  const lost = myDeals.filter(d=>d.stage==="closed_lost");
  const active = myDeals.filter(d=>!["closed_won","closed_lost"].includes(d.stage));
  const pipeline = active.reduce((a,d)=>a+d.value,0);
  const winRate = (won.length+lost.length)>0?Math.round((won.length/(won.length+lost.length))*100):0;
  const lb = ["AM Nemutshili","Shumani Nemutshili","Owen Kofi Darko"].map(name=>({
    name, pip:myDeals.filter(d=>d.owner===name&&!["closed_won","closed_lost"].includes(d.stage)).reduce((a,d)=>a+d.value,0),
    cnt:myDeals.filter(d=>d.owner===name).length
  })).sort((a,b)=>b.pip-a.pip);
  const getReport = async()=>{ setLoading(true); const txt=await callAI(`Professional monthly executive sales report for Enaleni Holdings. Pipeline ${fmtM(pipeline)}, Win rate ${winRate}%, ${active.length} active deals, ${won.length} won, MTD Revenue R980k vs R1.3M target. Performance summary, pipeline health, top 3 risks, 3-point action plan. Max 200 words.`,700); setAiReport(txt); setLoading(false); };
  return (
    <div className="fi" style={{ height:"100%", overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:16 }}>
      <SH title="Reports & Analytics" sub="Business intelligence & performance insights" action={<button className="btn bp bsm" onClick={getReport}>{loading?<><div className="spinner"/>Generating…</>:<><I n="ai" s={12}/>AI Report</>}</button>} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
        <SC label="MTD Revenue" value="R980k" icon="dollar" color="var(--ok)" change={-8} />
        <SC label="Win Rate" value={`${winRate}%`} icon="award" color="var(--ac)" change={5} />
        <SC label="Pipeline" value={fmtM(pipeline)} icon="funnel" color="var(--pu)" change={12} />
        <SC label="Avg Deal" value={fmtM(Math.round(pipeline/Math.max(active.length,1)))} icon="bar" color="var(--wn)" change={8} />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:14 }}>
        <div className="card" style={{ padding:16 }}>
          <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700, marginBottom:12 }}>Revenue Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REV_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--b)" />
              <XAxis dataKey="m" tick={{ fill:"var(--t2)", fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:"var(--t2)", fontSize:10 }} axisLine={false} tickLine={false} tickFormatter={v=>`R${(v/1e6).toFixed(1)}M`} />
              <Tooltip formatter={v=>[`R${v.toLocaleString()}`]} contentStyle={{ background:"var(--c2)", border:"1px solid var(--b2)", borderRadius:8, fontSize:12 }} />
              <Bar dataKey="rev" fill="var(--ac)" radius={[4,4,0,0]} name="Revenue" />
              <Bar dataKey="tgt" fill="var(--pu)" opacity={.4} radius={[4,4,0,0]} name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{ padding:16 }}>
          <div style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700, marginBottom:12 }}>Team Leaderboard</div>
          {lb.map((rep,i)=>(
            <div key={i} style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
                <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <span style={{ fontSize:12, color:"var(--t3)", fontFamily:"var(--fm)", width:16 }}>#{i+1}</span>
                  <Av name={rep.name} size={24} />
                  <span style={{ fontSize:12, fontWeight:600 }}>{rep.name.split(" ")[0]}</span>
                </div>
                <span style={{ fontSize:11, fontFamily:"var(--fm)", color:"var(--ac2)" }}>{fmtM(rep.pip)}</span>
              </div>
              <div className="pb"><div className="pf" style={{ width:`${lb[0].pip>0?(rep.pip/lb[0].pip)*100:0}%`, background:"var(--ac)" }} /></div>
            </div>
          ))}
        </div>
      </div>
      {aiReport && <AIBox title="AI Executive Report" onRefresh={getReport}>{aiReport}</AIBox>}
    </div>
  );
}

/* ════════════════════════════════════════════════
   MODULE: SETTINGS
════════════════════════════════════════════════ */
function Settings() {
  const { toast, activeCompany } = useApp();
  const [tab, setTab] = useState("profile");
  const [profile, setProfile] = useState({ name:"AM Nemutshili", email:"maxwell@enaleni.co.za", company:activeCompany.name, title:"Managing Director", phone:"+27 12 345 6789" });
  const up = k => e => setProfile(p=>({...p,[k]:e.target.value}));
  return (
    <div className="fi" style={{ height:"100%", display:"flex", overflow:"hidden" }}>
      <div style={{ width:190, flexShrink:0, borderRight:"1px solid var(--b)", padding:"14px 8px", display:"flex", flexDirection:"column", gap:2 }}>
        {[{id:"profile",label:"Profile"},{id:"notifications",label:"Notifications"},{id:"security",label:"Security"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"7px 10px", borderRadius:"var(--rs)", border:"none", background:tab===t.id?"var(--glow)":"transparent", color:tab===t.id?"var(--ac2)":"var(--t2)", fontSize:13, textAlign:"left", transition:"all .15s" }}>{t.label}</button>
        ))}
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:20 }}>
        {tab==="profile" && (
          <div style={{ maxWidth:520 }}>
            <div style={{ fontFamily:"var(--fh)", fontSize:18, fontWeight:700, marginBottom:18 }}>Profile</div>
            <div className="fr"><div className="fg"><label>Full Name</label><input value={profile.name} onChange={up("name")} /></div><div className="fg"><label>Job Title</label><input value={profile.title} onChange={up("title")} /></div></div>
            <div className="fr"><div className="fg"><label>Email</label><input value={profile.email} onChange={up("email")} /></div><div className="fg"><label>Phone</label><input value={profile.phone} onChange={up("phone")} /></div></div>
            <div className="fg"><label>Company</label><input value={profile.company} onChange={up("company")} /></div>
            <button className="btn bp" onClick={()=>toast("Settings saved","Profile updated","var(--ok)","✓")}><I n="check" s={13} />Save Changes</button>
          </div>
        )}
        {tab==="notifications" && (
          <div style={{ maxWidth:500 }}>
            <div style={{ fontFamily:"var(--fh)", fontSize:18, fontWeight:700, marginBottom:16 }}>Notifications</div>
            {[["New lead assigned","Email & SMS"],["Email opened by client","In-app"],["Deal stage changed","Email & In-app"],["Invoice overdue","Email, SMS & In-app"],["Project milestone reached","Email"],["Website lead identified","In-app"],["AI daily digest","Email"]].map(([l,ch],i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderBottom:"1px solid var(--b)" }}>
                <div><div style={{ fontSize:13, fontWeight:500 }}>{l}</div><div style={{ fontSize:11, color:"var(--t3)" }}>{ch}</div></div>
                <Sw on={i!==6} onChange={()=>{}} />
              </div>
            ))}
          </div>
        )}
        {tab==="security" && (
          <div style={{ maxWidth:500 }}>
            <div style={{ fontFamily:"var(--fh)", fontSize:18, fontWeight:700, marginBottom:16 }}>Security</div>
            <div className="fg"><label>Current Password</label><input type="password" placeholder="••••••••" /></div>
            <div className="fg"><label>New Password</label><input type="password" placeholder="••••••••" /></div>
            <div className="fg"><label>Confirm Password</label><input type="password" placeholder="••••••••" /></div>
            <div style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 0", borderTop:"1px solid var(--b)", marginBottom:12 }}>
              <Sw on={true} onChange={()=>{}} />
              <div><div style={{ fontSize:13, fontWeight:500 }}>Two-Factor Authentication</div><div style={{ fontSize:11, color:"var(--t3)" }}>Secure your account with 2FA</div></div>
            </div>
            <button className="btn bp" onClick={()=>toast("Password updated","","var(--ok)","🔐")}><I n="key" s={13} />Update Password</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════
   COMPANY SWITCHER
════════════════════════════════════════════════ */
function CompanySwitcher({ onClose, companies, activeCompany, setActiveCompany }) {
  return (
    <div style={{ position:"absolute", top:58, left:0, width:280, background:"var(--card)", border:"1px solid var(--b2)", borderRadius:12, boxShadow:"0 24px 60px rgba(0,0,0,.85)", zIndex:200, overflow:"hidden", animation:"sc .18s ease" }}>
      <div style={{ padding:"11px 14px", borderBottom:"1px solid var(--b)" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"var(--t3)", letterSpacing:".5px", textTransform:"uppercase" }}>Switch Company</div>
      </div>
      {companies.map(co=>(
        <div key={co.id} onClick={()=>{ setActiveCompany(co); onClose(); }} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", cursor:"pointer", background:activeCompany.id===co.id?"var(--glow)":"transparent", transition:"background .12s", borderBottom:"1px solid var(--b)" }}>
          <div style={{ width:36, height:36, borderRadius:9, background:`${co.color}25`, color:co.color, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--fh)", fontSize:12, fontWeight:800, flexShrink:0 }}>{co.logo}</div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:13, fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{co.name}</div>
            <div style={{ fontSize:11, color:"var(--t2)" }}>{co.industry}</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3 }}>
            {activeCompany.id===co.id && <div style={{ width:7, height:7, borderRadius:"50%", background:"var(--ok)" }} />}
            <span className={`bdg ${co.plan==="Professional"?"dac":"dwn"}`} style={{ fontSize:9 }}>{co.plan}</span>
          </div>
        </div>
      ))}
      <div style={{ padding:"10px 14px" }}>
        <button className="btn bp bsm" style={{ width:"100%", justifyContent:"center", fontSize:12 }}><I n="plus" s={11} />Add New Company</button>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════
   NAV
════════════════════════════════════════════════ */
const NAV = [
  { id:"dashboard",    label:"Dashboard",    icon:"dashboard" },
  { id:"pipeline",     label:"Pipeline",     icon:"pipeline" },
  { id:"contacts",     label:"Contacts",     icon:"contacts" },
  { id:"projects",     label:"Projects",     icon:"projects" },
  { id:"payments",     label:"Payments",     icon:"payments" },
  { id:"integrations", label:"Integrations", icon:"integrations" },
  { id:"reports",      label:"Reports",      icon:"reports" },
  { id:"admin",        label:"Admin",        icon:"admin" },
  { id:"settings",     label:"Settings",     icon:"settings" },
];

/* ════════════════════════════════════════════════
   ROOT APP
════════════════════════════════════════════════ */
export default function SalesOS() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [contacts,  setContacts]  = useState(CONTACTS_DATA);
  const [deals,     setDeals]     = useState(DEALS_DATA);
  const [activities,setActivities]= useState(ACTS_DATA);
  const [invoices,  setInvoices]  = useState(INVOICES_DATA);
  const [projects,  setProjects]  = useState(PROJECTS_DATA);
  const [members,   setMembers]   = useState(MEMBERS_DATA);
  const [companies]               = useState(COMPANIES);
  const [activeCompany, setActiveCompany] = useState(COMPANIES[0]);
  const [currentUser] = useState(MEMBERS_DATA[0]);
  const [toasts, setToasts] = useState([]);
  const [showSwitch, setShowSwitch] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);

  const toast = useCallback((title, body, color = "var(--ok)", emoji = "✓") => {
    const id = mkId();
    setToasts(p => [...p, { id, title, body, color, emoji }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4000);
  }, []);

  const ctx = { contacts, setContacts, deals, setDeals, activities, setActivities, invoices, setInvoices, projects, setProjects, members, setMembers, companies, activeCompany, currentUser, toast };

  const MODULES = {
    dashboard:    <Dashboard />,
    pipeline:     <Pipeline />,
    contacts:     <Contacts />,
    projects:     <Projects />,
    payments:     <Payments />,
    integrations: <Integrations />,
    reports:      <Reports />,
    admin:        <Admin />,
    settings:     <Settings />,
  };

  return (
    <Ctx.Provider value={ctx}>
      <div style={{ display:"flex", height:"100vh", background:"var(--ink)", overflow:"hidden" }}>

        {/* SIDEBAR */}
        <div style={{ width:collapsed?52:198, flexShrink:0, background:"var(--surf)", borderRight:"1px solid var(--b)", display:"flex", flexDirection:"column", transition:"width .22s cubic-bezier(.4,0,.2,1)", overflow:"hidden", position:"relative" }}>
          {/* Logo / Company */}
          <div style={{ padding:"12px 10px", borderBottom:"1px solid var(--b)", flexShrink:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", marginBottom:!collapsed?6:0 }} onClick={()=>setCollapsed(p=>!p)}>
              <div style={{ width:30, height:30, borderRadius:8, background:activeCompany.color, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span style={{ fontFamily:"var(--fh)", fontSize:11, fontWeight:800, color:"#fff" }}>{activeCompany.logo}</span>
              </div>
              {!collapsed && (
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontFamily:"var(--fh)", fontSize:12, fontWeight:800, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{activeCompany.name}</div>
                  <div style={{ fontSize:9, color:"var(--t3)", letterSpacing:".8px", textTransform:"uppercase" }}>SalesOS Pro</div>
                </div>
              )}
            </div>
            {!collapsed && (
              <button onClick={()=>setShowSwitch(p=>!p)} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 6px", width:"100%", background:"var(--c2)", border:"1px solid var(--b2)", borderRadius:6, cursor:"pointer", fontSize:11, color:"var(--t2)", transition:"all .15s" }}>
                <I n="swap" s={11} /><span style={{ flex:1, textAlign:"left" }}>Switch company</span><I n="chevd" s={10} />
              </button>
            )}
            {showSwitch && (
              <CompanySwitcher companies={companies} activeCompany={activeCompany} setActiveCompany={setActiveCompany} onClose={()=>setShowSwitch(false)} />
            )}
          </div>

          {/* Nav */}
          <nav style={{ flex:1, padding:"8px 6px", overflowY:"auto", display:"flex", flexDirection:"column", gap:1 }}>
            {NAV.map(item => {
              const isActive = active === item.id;
              return (
                <button key={item.id} onClick={()=>setActive(item.id)} title={collapsed?item.label:""}
                  style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 9px", borderRadius:"var(--rs)", border:"none", background:isActive?"var(--glow)":"transparent", color:isActive?"var(--ac2)":"var(--t2)", transition:"all .12s", width:"100%", textAlign:"left", borderLeft:`2px solid ${isActive?"var(--ac)":"transparent"}` }}>
                  <I n={item.icon} s={14} c={isActive?"var(--ac2)":"var(--t2)"} />
                  {!collapsed && <span style={{ fontSize:12, fontWeight:isActive?600:400, whiteSpace:"nowrap", overflow:"hidden" }}>{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {/* User */}
          <div style={{ padding:"10px 8px", borderTop:"1px solid var(--b)", flexShrink:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 4px", borderRadius:"var(--rs)", cursor:"pointer" }}>
              <Av name={currentUser.name} color={currentUser.color} size={26} />
              {!collapsed && (
                <div style={{ overflow:"hidden" }}>
                  <div style={{ fontSize:11, fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{currentUser.name}</div>
                  <div style={{ fontSize:10, color:"var(--t3)" }}>{currentUser.role}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          {/* Topbar */}
          <div style={{ height:50, background:"var(--surf)", borderBottom:"1px solid var(--b)", display:"flex", alignItems:"center", padding:"0 16px", gap:12, flexShrink:0 }}>
            <span style={{ fontFamily:"var(--fh)", fontSize:14, fontWeight:700 }}>{NAV.find(n=>n.id===active)?.label}</span>
            <div style={{ width:1, height:18, background:"var(--b)" }} />
            {/* Company pill */}
            <div style={{ display:"flex", alignItems:"center", gap:6, padding:"3px 9px", background:`${activeCompany.color}18`, border:`1px solid ${activeCompany.color}35`, borderRadius:99, cursor:"pointer" }} onClick={()=>setShowSwitch(p=>!p)}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:activeCompany.color }} />
              <span style={{ fontSize:11, fontWeight:700, color:activeCompany.color }}>{activeCompany.name}</span>
              <I n="chevd" s={9} c={activeCompany.color} />
            </div>
            <div style={{ position:"relative", flex:1, maxWidth:280 }}>
              <input placeholder="Search anything… (⌘K)" style={{ paddingLeft:30, height:30, fontSize:12 }} />
              <I n="search" s={13} c="var(--t3)" style={{ position:"absolute", left:9, top:"50%", transform:"translateY(-50%)" }} />
            </div>
            <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ display:"flex", alignItems:"center", gap:5, padding:"3px 9px", background:"var(--glow)", border:"1px solid rgba(14,165,233,.2)", borderRadius:99 }}>
                <span style={{ width:6, height:6, borderRadius:"50%", background:"var(--ok)", display:"inline-block", animation:"pu 2s infinite" }} />
                <span style={{ fontSize:10, fontFamily:"var(--fm)", color:"var(--ac2)", fontWeight:700 }}>AI ACTIVE</span>
              </div>
              <button className="btn bg bi" style={{ position:"relative" }} onClick={()=>setShowNotifs(p=>!p)}>
                <I n="bell" s={15} />
                <span style={{ position:"absolute", top:3, right:3, width:7, height:7, borderRadius:"50%", background:"var(--er)", border:"2px solid var(--surf)" }} />
              </button>
              <button className="btn bg bi" onClick={()=>setActive("admin")}><I n="admin" s={15} /></button>
              <button className="btn bg bi" onClick={()=>setActive("settings")}><I n="settings" s={15} /></button>
            </div>
          </div>

          {/* Module */}
          <div style={{ flex:1, overflow:"hidden", position:"relative" }}>
            <Ctx.Provider value={ctx}>{MODULES[active]}</Ctx.Provider>

            {/* Notifications */}
            {showNotifs && (
              <div className="sr" style={{ position:"absolute", top:0, right:0, bottom:0, width:300, background:"var(--surf)", borderLeft:"1px solid var(--b)", zIndex:50, overflowY:"auto", padding:16 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                  <div style={{ fontFamily:"var(--fh)", fontSize:15, fontWeight:700 }}>Notifications</div>
                  <button className="btn bg bi" onClick={()=>setShowNotifs(false)}><I n="x" s={14} /></button>
                </div>
                {[
                  { e:"🔐", t:"Send Marampa contract",        b:"Verbal commit — send today",              c:"var(--er)", u:true  },
                  { e:"📧", t:"Zanele Mokoena replied",        b:"Re: SIMMS Proposal breakdown",            c:"var(--ac)", u:true  },
                  { e:"💰", t:"Invoice overdue",               b:"Kenmare Moma R185,000 — 10 days",         c:"var(--wn)", u:true  },
                  { e:"👁", t:"Email opened",                  b:"Amina opened Sembehun proposal",          c:"var(--ok)", u:false },
                  { e:"🌐", t:"New website lead",              b:"Anglo American visited /services/iot",     c:"var(--pu)", u:false },
                  { e:"⚡", t:"Automation ran",                b:"Invoice reminder sent to 4 contacts",     c:"var(--tl)", u:false },
                ].map((n,i) => (
                  <div key={i} style={{ display:"flex", gap:10, padding:"10px 0", borderBottom:"1px solid var(--b)", opacity:n.u?1:.65 }}>
                    <span style={{ fontSize:17 }}>{n.e}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13, fontWeight:n.u?700:400, marginBottom:1 }}>{n.t}</div>
                      <div style={{ fontSize:11, color:"var(--t2)" }}>{n.b}</div>
                    </div>
                    {n.u && <div style={{ width:7, height:7, borderRadius:"50%", background:n.c, flexShrink:0, marginTop:4 }} />}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Toast toasts={toasts} remove={id=>setToasts(p=>p.filter(t=>t.id!==id))} />
    </Ctx.Provider>
  );
}
