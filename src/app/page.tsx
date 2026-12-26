"use client";

import { useMemo, useState } from "react";
import { Activity, AlertTriangle, Droplets, Gauge, LayoutDashboard, Map, Radio, Settings, ShieldCheck, Waves, Play, RotateCcw, ChevronRight, Search, Bell, Menu } from "lucide-react";

type Segment = { id: string; name: string; zone: string; flow: number; pressure: number; baseline: number; risk: number; status: "Normal" | "Watch" | "Critical"; age: string };
const initial: Segment[] = [
  { id: "PG-104", name: "Civil Lines Main", zone: "North zone", flow: 128, pressure: 3.2, baseline: 130, risk: 18, status: "Normal", age: "2 min ago" },
  { id: "PG-208", name: "Tagore Town Link", zone: "Central zone", flow: 184, pressure: 1.8, baseline: 142, risk: 87, status: "Critical", age: "Just now" },
  { id: "PG-311", name: "Naini Distribution", zone: "South zone", flow: 96, pressure: 2.7, baseline: 100, risk: 34, status: "Watch", age: "1 min ago" },
  { id: "PG-415", name: "George Town Feeder", zone: "East zone", flow: 151, pressure: 3.0, baseline: 149, risk: 12, status: "Normal", age: "3 min ago" },
  { id: "PG-509", name: "Mumfordganj Loop", zone: "West zone", flow: 172, pressure: 2.0, baseline: 136, risk: 73, status: "Watch", age: "Just now" }
];

function riskFor(s: Segment) {
  const imbalance = Math.min(100, Math.abs(s.flow - s.baseline) / Math.max(s.baseline, 1) * 180);
  const pressureDrop = Math.max(0, (3.5 - s.pressure) / 3.5 * 100);
  return Math.round(Math.min(100, imbalance * .4 + pressureDrop * .35 + (s.status === "Critical" ? 35 : 12) * .15 + 35 * .1));
}
export default function Home() {
  const [segments, setSegments] = useState(initial);
  const [scenario, setScenario] = useState("leak");
  const [selected, setSelected] = useState("PG-208");
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState("Demo environment · simulated telemetry");
  const active = segments.find(s => s.id === selected) ?? segments[0];
  const critical = segments.filter(s => s.risk >= 70 || s.status === "Critical").length;
  const avgRisk = Math.round(segments.reduce((a, s) => a + s.risk, 0) / segments.length);
  const loss = useMemo(() => segments.reduce((a, s) => a + Math.max(0, s.flow - s.baseline) * (s.risk / 100) * 0.42, 0), [segments]);
  function simulate() {
    setRunning(true);
    setSegments(old => old.map((s, i) => {
      const leak = scenario === "leak" && (s.id === "PG-208" || s.id === "PG-509");
      const fault = scenario === "fault" && s.id === "PG-311";
      const flow = scenario === "normal" ? s.baseline + (i % 2 ? 2 : -2) : leak ? s.baseline + 48 : fault ? s.flow : s.baseline + (i % 2 ? 3 : -3);
      const pressure = scenario === "normal" ? 3.2 : leak ? 1.7 : fault ? 0.2 : 3.1;
      const flowDeviation = Math.min(100, Math.abs(flow - s.baseline) / Math.max(s.baseline, 1) * 100);
      const pressureDeviation = Math.min(100, Math.max(0, (3.5 - pressure) / 3.5 * 100));
      const score = scenario === "fault" && fault ? 22 : Math.min(99, Math.round(flowDeviation * .9 + pressureDeviation * .75 + (leak ? 12 : 0)));
      return { ...s, flow, pressure, risk: score, status: score >= 70 ? "Critical" : score >= 30 ? "Watch" : "Normal", age: "Just now" };
    }));
    setNotice(`Scenario applied: ${scenario === "leak" ? "leak-like event" : scenario === "fault" ? "sensor fault" : "normal operation"} · simulated readings`);
    window.setTimeout(() => setRunning(false), 350);
  }
  function resolve() {
    setSegments(old => old.map(s => s.id === selected ? { ...s, risk: 12, status: "Normal", flow: s.baseline, pressure: 3.2 } : s));
    setNotice(`Inspection status updated for ${selected} · demo record only`);
  }
  return <main className="shell">
    <aside className="sidebar"><div className="brand"><div className="brand-mark"><Waves size={21}/></div><div><b>pipeguard<span>AI</span></b><small>WATER NETWORK INTELLIGENCE</small></div></div>
      <div className="workspace"><span className="workspace-dot"/> MUNICIPAL OPERATIONS <ChevronRight size={14}/></div>
      <p className="nav-label">WORKSPACE</p><nav><a className="active"><LayoutDashboard size={18}/> Overview</a><a><Map size={18}/> Network map <span className="nav-count">5</span></a><a><Activity size={18}/> Investigations <span className="nav-count alert">{critical}</span></a><a><Radio size={18}/> Sensors</a></nav>
      <p className="nav-label">MANAGE</p><nav><a><Droplets size={18}/> Water analytics</a><a><Settings size={18}/> Configuration</a></nav>
      <div className="sidebar-bottom"><div className="operator"><div className="avatar">OP</div><div><b>Network Operator</b><small>Demo workspace</small></div><span>•••</span></div><small className="version">PIPEGUARD AI · PROTOTYPE 0.1</small></div>
    </aside>
    <section className="main"><header className="topbar"><div className="crumb"><span>Workspace</span><b>/</b> Overview</div><div className="top-actions"><span className="live"><i/> SIMULATION MODE</span><button className="icon-btn" aria-label="Notifications"><Bell size={18}/></button><div className="avatar small">OP</div></div></header>
      <div className="content"><div className="heading-row"><div><div className="eyebrow">MONITORING CENTER <span>•</span> 26 DEC 2026</div><h1>Network overview</h1><p className="subhead">Monitor pipeline health and prioritize field inspections.</p></div><button className="outline-btn" onClick={() => {setSegments(initial);setNotice("Demo data reset to baseline");}}><RotateCcw size={15}/> Reset demo</button></div>
        <div className="notice"><ShieldCheck size={17}/><span><b>{notice}</b><small>All readings are synthetic. Risk scores are heuristic decision-support signals, not confirmed leak probabilities.</small></span></div>
        <div className="metrics">
          <Metric icon={<Waves/>} label="NETWORK FLOW" value={String(segments.reduce((sum, s) => sum + s.flow, 0))} unit="m³/h" foot="Across 5 monitored segments" tone="teal"/>
          <Metric icon={<AlertTriangle/>} label="PRIORITY SEGMENTS" value={String(critical).padStart(2,"0")} unit="/ 05" foot="Require operator review" tone="red"/>
          <Metric icon={<Gauge/>} label="AVERAGE RISK SCORE" value={String(avgRisk)} unit="/ 100" foot="Heuristic network indicator" tone="amber"/>
          <Metric icon={<Droplets/>} label="POTENTIAL EXCESS FLOW" value={loss.toFixed(1)} unit="m³/h" foot="Illustrative estimate · not measured loss" tone="blue"/>
        </div>
        <div className="section-head"><div><h2>Network status</h2><p>Segment-level overview · select a segment to investigate</p></div><span className="updated"><i/> Updated just now</span></div>
        <div className="network-layout"><div className="network-card"><div className="card-top"><div><b>Distribution network</b><small>Illustrative topology · not a geographic map</small></div><span className="map-tag"><span/> 5 SEGMENTS</span></div>
          <div className="network-visual"><svg viewBox="0 0 700 310" role="img" aria-label="Illustrative pipeline network showing five selectable segments"><defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e8eeeb" strokeWidth="1"/></pattern></defs><rect width="700" height="310" fill="url(#grid)"/><path d="M80 155 H210 L310 80 H470 L580 155 H650 M210 155 L310 235 H480 L580 155 M310 80 V235" stroke="#b8cbc5" strokeWidth="12" fill="none" strokeLinecap="round"/><path d="M80 155 H210 L310 80 H470 L580 155 H650 M210 155 L310 235 H480 L580 155 M310 80 V235" stroke="#f8fbf9" strokeWidth="3" fill="none" strokeLinecap="round"/>
          {segments.map((s,i)=>{const pts=[[145,155],[390,80],[390,235],[570,155],[310,155]][i];const color=s.risk>=70?"#dc6259":s.risk>=30?"#d99b3c":"#219b82";return <g key={s.id} onClick={()=>setSelected(s.id)} style={{cursor:"pointer"}}><circle cx={pts[0]} cy={pts[1]} r={selected===s.id?19:15} fill={color} opacity=".15"/><circle cx={pts[0]} cy={pts[1]} r="7" fill={color} stroke="white" strokeWidth="3"/><rect x={pts[0]-42} y={pts[1]+20} width="84" height="24" rx="6" fill="white" stroke={selected===s.id?color:"#e1e9e5"} strokeWidth={selected===s.id?2:1}/><text x={pts[0]} y={pts[1]+36} textAnchor="middle" fontSize="10" fontWeight="700" fill="#52645d">{s.id}</text></g>})}</svg><div className="map-legend"><span><i className="green"/> Normal</span><span><i className="yellow"/> Watch</span><span><i className="red"/> Critical</span></div></div>
          <div className="segment-list">{segments.map(s=><button key={s.id} className={selected===s.id?"segment selected":"segment"} onClick={()=>setSelected(s.id)}><span className={`status-dot ${s.risk>=70?"red":s.risk>=30?"yellow":"green"}`}/><span className="segment-name"><b>{s.name}</b><small>{s.id} · {s.zone}</small></span><span className="segment-risk"><b>{s.risk}</b><small>RISK</small></span><ChevronRight size={16}/></button>)}</div>
        </div>
        <div className="detail-card"><div className="card-top"><div><b>Segment investigation</b><small>Selected asset · {active.id}</small></div><span className={`pill ${active.risk>=70?"critical":active.risk>=30?"watch":"normal"}`}>{active.status}</span></div><h3>{active.name}</h3><p className="zone">{active.zone} · Telemetry {active.age}</p><div className="risk-meter"><div><span>HEURISTIC RISK SCORE</span><b>{active.risk}<small> / 100</small></b></div><div className="meter"><i style={{width:`${active.risk}%`}}/></div></div><div className="evidence"><div><small>FLOW RATE</small><b>{active.flow} <em>m³/h</em></b><span>Baseline {active.baseline}</span></div><div><small>PRESSURE</small><b>{active.pressure.toFixed(1)} <em>bar</em></b><span>Expected 3.5 bar</span></div></div><div className="recommend"><b>Operator guidance</b><p>{active.risk>=70?"Review pressure and flow telemetry; schedule a field inspection before classifying this as a confirmed leak.":active.risk>=30?"Continue monitoring and compare the next readings for persistent deviation.":"No immediate action indicated. Continue routine monitoring."}</p></div><button className="primary-btn" onClick={resolve}> <ShieldCheck size={16}/> Mark inspection reviewed</button><p className="fineprint">Demo action only · no work order is sent.</p></div></div>
        <div className="bottom-grid"><div className="panel"><div className="section-head compact"><div><h2>Telemetry simulator</h2><p>Generate sample operating conditions</p></div><span className="sim-badge">LOCAL DEMO</span></div><div className="scenario-row"><label htmlFor="scenario">Scenario</label><select id="scenario" value={scenario} onChange={e=>setScenario(e.target.value)}><option value="leak">Leak-like event</option><option value="normal">Normal operation</option><option value="fault">Sensor fault</option></select><button className="primary-btn run-btn" onClick={simulate} disabled={running}><Play size={14}/>{running?"Applying…":"Run simulation"}</button></div><p className="panel-note">Leak-like event introduces sustained flow imbalance and pressure drop. Sensor fault is kept distinct from leak classification.</p></div>
          <div className="panel"><div className="section-head compact"><div><h2>Inspection queue</h2><p>Suggested review order</p></div><span className="queue-count">{segments.filter(s=>s.risk>=30).length} OPEN</span></div>{segments.filter(s=>s.risk>=30).sort((a,b)=>b.risk-a.risk).slice(0,3).map(s=><button className="queue-item" key={s.id} onClick={()=>setSelected(s.id)}><span className={`status-dot ${s.risk>=70?"red":"yellow"}`}/><span><b>{s.name}</b><small>{s.id} · Review telemetry</small></span><strong>{s.risk}</strong></button>)}{segments.every(s=>s.risk<30)&&<p className="panel-note">No segments currently require priority review.</p>}</div></div>
        <footer>PIPEGUARD AI <span>Prototype for decision support · Synthetic data only</span><span>Built for smarter water infrastructure</span></footer>
      </div>
    </section>
  </main>;
}
function Metric({icon,label,value,unit,foot,tone}:{icon:React.ReactNode;label:string;value:string;unit:string;foot:string;tone:string}) {
  return <div className="metric-card"><div className={`metric-icon ${tone}`}>{icon}</div><small>{label}</small><div className="metric-value">{value}<span>{unit}</span></div><p>{foot}</p></div>;
}