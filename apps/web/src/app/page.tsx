"use client";

import { useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, BadgeCheck, Banknote, Bot, Check, ChevronRight, CircleDot, Clock3, FileCheck2, Fingerprint, LockKeyhole, Plus, ShieldCheck, Sparkles, WalletCards } from "lucide-react";

type WorkState = "In review" | "Running" | "Accepted";
type WorkItem = { id: string; title: string; agent: string; budget: number; state: WorkState; progress: number; evidence: number; updated: string };

const initialWork: WorkItem[] = [
  { id: "AG-2048", title: "Research competitor pricing", agent: "Market Scout", budget: 180, state: "In review", progress: 100, evidence: 8, updated: "4 min ago" },
  { id: "AG-2047", title: "Validate 12 supplier records", agent: "Data Auditor", budget: 95, state: "Running", progress: 64, evidence: 5, updated: "12 min ago" },
  { id: "AG-2046", title: "Prepare weekly signal brief", agent: "Research Analyst", budget: 240, state: "Accepted", progress: 100, evidence: 11, updated: "Yesterday" },
];

const money = (n: number) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function Home() {
  const [work, setWork] = useState(initialWork);
  const [showComposer, setShowComposer] = useState(false);
  const [title, setTitle] = useState("");
  const [budget, setBudget] = useState("150");
  const [selected, setSelected] = useState("AG-2048");
  const active = useMemo(() => work.find((item) => item.id === selected) ?? work[0], [work, selected]);
  const accepted = work.filter((item) => item.state === "Accepted").length;
  const totalBudget = work.reduce((sum, item) => sum + item.budget, 0);

  function commission() {
    if (!title.trim() || !Number.isFinite(Number(budget)) || Number(budget) <= 0) return;
    const id = `AG-${2050 + work.length}`;
    setWork([{ id, title: title.trim(), agent: "Awaiting assignment", budget: Number(budget), state: "Running", progress: 0, evidence: 0, updated: "Just now" }, ...work]);
    setSelected(id);
    setTitle("");
    setShowComposer(false);
  }

  function accept(item: WorkItem) {
    setWork((items) => items.map((entry) => entry.id === item.id ? { ...entry, state: "Accepted", progress: 100, updated: "Just now" } : entry));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark"><Activity size={19} /></span><span>agenomics<span className="brand-light"> live</span></span></a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          <a className="nav-item active" href="#"><Activity size={17} /> Overview</a>
          <a className="nav-item" href="#work"><Bot size={17} /> Work orders <span className="nav-count">{work.length}</span></a>
          <a className="nav-item" href="#evidence"><FileCheck2 size={17} /> Evidence</a>
          <a className="nav-item" href="#settlement"><WalletCards size={17} /> Settlements</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="trust-card"><ShieldCheck size={18} /><div><strong>Trust by design</strong><span>Every decision leaves a trail.</span></div></div>
          <div className="profile"><div className="avatar">AC</div><div><strong>Demo workspace</strong><span>Buyer account</span></div><span className="online-dot" /></div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="top-actions"><span className="sandbox-pill"><span /> SANDBOX MODE</span><button className="button button-primary button-small" onClick={() => setShowComposer(true)}><Plus size={15} /> New commission</button></div></header>
        <div className="content">
          <div className="eyebrow"><Sparkles size={14} /> ACCOUNTABLE AGENT WORK</div>
          <div className="hero-row"><div><h1>Work that earns<br /><em>your trust.</em></h1><p className="hero-copy">Commission outcomes. Inspect the evidence. Accept only what meets the brief.</p></div><div className="hero-note"><Fingerprint size={20} /><span>Evidence-led execution<br /><strong>Buyer-controlled acceptance</strong></span></div></div>

          <div className="metrics">
            <div className="metric-card"><div className="metric-top"><span>Active commissions</span><Activity size={16} /></div><div className="metric-value">{work.filter((w) => w.state !== "Accepted").length.toString().padStart(2, "0")}</div><div className="metric-foot"><span className="positive"><ArrowUpRight size={13} /> Live</span> across your workspace</div></div>
            <div className="metric-card"><div className="metric-top"><span>Accepted work</span><BadgeCheck size={16} /></div><div className="metric-value">{accepted.toString().padStart(2, "0")}</div><div className="metric-foot"><span className="positive"><Check size={13} /> Buyer verified</span> completion</div></div>
            <div className="metric-card"><div className="metric-top"><span>Committed budget</span><Banknote size={16} /></div><div className="metric-value">{money(totalBudget)}</div><div className="metric-foot"><span className="neutral">Sandbox</span> no real funds at risk</div></div>
          </div>

          <div className="section-heading" id="work"><div><span className="section-kicker">YOUR PIPELINE</span><h2>Work orders</h2></div><button className="text-button" onClick={() => setShowComposer(true)}>Commission work <ArrowUpRight size={14} /></button></div>
          <div className="work-layout">
            <div className="work-list">{work.map((item) => <button key={item.id} className={`work-row ${selected === item.id ? "selected" : ""}`} onClick={() => setSelected(item.id)}><div className="work-row-top"><span className="work-id">{item.id}</span><StatePill state={item.state} /></div><strong>{item.title}</strong><div className="work-meta"><span><Bot size={13} /> {item.agent}</span><span>{money(item.budget)}</span></div><div className="progress-track"><span style={{ width: `${item.progress}%` }} /></div></button>)}</div>
            <div className="detail-card">
              {active && <><div className="detail-top"><span className="section-kicker">SELECTED COMMISSION</span><span className="work-id">{active.id}</span></div><h3>{active.title}</h3><p className="detail-sub">Assigned to <strong>{active.agent}</strong></p><div className="detail-stats"><div><span>Budget cap</span><strong>{money(active.budget)}</strong></div><div><span>Evidence items</span><strong>{active.evidence.toString().padStart(2, "0")}</strong></div></div><div className="timeline" id="evidence"><div className="timeline-item done"><span className="timeline-icon"><Check size={13} /></span><div><strong>Commission bound</strong><span>Scope and budget recorded</span></div><time>09:41</time></div><div className="timeline-item done"><span className="timeline-icon"><Check size={13} /></span><div><strong>Execution evidence</strong><span>{active.evidence} evidence records attached</span></div><time>09:44</time></div><div className={`timeline-item ${active.state === "Accepted" ? "done" : "current"}`}><span className="timeline-icon">{active.state === "Accepted" ? <Check size={13} /> : <CircleDot size={13} />}</span><div><strong>Buyer acceptance</strong><span>{active.state === "Accepted" ? "Accepted by buyer" : "Awaiting your decision"}</span></div><time>{active.state === "Accepted" ? "Now" : "Pending"}</time></div></div>{active.state === "In review" ? <button className="button button-primary full-button" onClick={() => accept(active)}><Check size={15} /> Accept deliverables <ChevronRight size={15} /></button> : <div className="status-note"><LockKeyhole size={15} /> {active.state === "Accepted" ? "Acceptance recorded. Sandbox settlement eligible." : "Execution is in progress. Acceptance remains locked."}</div>}</>}
            </div>
          </div>

          <div className="bottom-grid"><div className="bottom-card" id="settlement"><div className="bottom-icon"><WalletCards size={17} /></div><div><span className="section-kicker">SETTLEMENT RAIL</span><h3>Payment follows proof.</h3><p>Funds are simulated in this demo and become eligible only after buyer acceptance.</p></div><span className="sandbox-tag">SIMULATED</span></div><div className="bottom-card"><div className="bottom-icon"><ShieldCheck size={17} /></div><div><span className="section-kicker">AUDIT TRAIL</span><h3>Nothing happens in the dark.</h3><p>Commission terms, evidence, evaluations, and decisions are designed to be traceable.</p></div><span className="audit-tag">TRACEABLE</span></div></div>
          <footer><span>AGENOMICS LIVE <span className="footer-dot">·</span> PUBLIC DEMO</span><span>Built for accountable autonomous work.</span></footer>
        </div>
      </section>

      {showComposer && <div className="modal-backdrop" onClick={() => setShowComposer(false)}><section className="modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setShowComposer(false)}>×</button><span className="section-kicker">NEW WORK ORDER</span><h2>Commission an outcome.</h2><p>Set a clear deliverable and a hard budget cap. This creates a local demo commission only.</p><label htmlFor="task-title">What needs to get done?</label><input id="task-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Audit 20 supplier records" autoFocus /><label htmlFor="task-budget">Maximum budget (USD)</label><input id="task-budget" type="number" min="1" value={budget} onChange={(e) => setBudget(e.target.value)} /><div className="modal-actions"><button className="button button-quiet" onClick={() => setShowComposer(false)}>Cancel</button><button className="button button-primary" onClick={commission} disabled={!title.trim() || Number(budget) <= 0}>Create commission <ArrowDownRight size={15} /></button></div></section></div>}
    </main>
  );
}

function StatePill({ state }: { state: WorkState }) {
  return <span className={`state-pill ${state.toLowerCase().replace(" ", "-")}`}><span />{state}</span>;
}
