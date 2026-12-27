import { useEffect, useMemo, useState, type DragEvent, type FormEvent } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bell, Building2, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleAlert, Clock3, Eye, FileText, Filter, Globe2, Inbox, KeyRound, LayoutDashboard,
  LockKeyhole, LogOut, MapPin, MessageCircle, MoreHorizontal, Phone, Search, Send, ShieldCheck, Smartphone,
  UserCheck, UserRound, Users, Video, X,
} from 'lucide-react';
import { verifyOtp, verifyPassword } from './auth';
import { admissionChannelStats, channelStats, counsellors, formatAuditTime, initialAudit, initialLeads, initialTimeline, leadSources, stages, timelineByChannel, PER_COUNSELLOR_CAPACITY } from './mockData';
import type { AuditAction, AuditEvent, Channel, FilterState, Lead, LeadSource, PopupConfig, Role, Session, Stage, TimelineEvent, View } from './types';
import { MetricPopup, CounsellorPicker } from './Popup';
import { AuditPage } from './AuditPage';
import { PageHeader, PanelHeading } from './PageParts';
import {
  atRiskPopup, admissionsPopup, atRisk, avgResponse, conversionPopup, counsellorWorkloadPopup, daysToAdmitPopup,
  daysInStageRows, feePopup, feeByCertainty, lateResponses, lateResponsesPopup, movedAheadPopup, stageCountsOf,
  totalPipelinePopup, unassignedPopup, workloadRows, viewsToday, revealedToday, flaggedEvents,
} from './stats';

type IconButtonProps = { icon: LucideIcon; label: string; onClick?: () => void; className?: string };

type RoleMetric = {
  label: string;
  value: string;
  comparison: string;
  trend: 'up' | 'down' | 'good' | 'neutral';
  icon: LucideIcon;
  popup: PopupConfig;
};

const stageMeta: Record<Stage, { color: string; tint: string; description: string }> = {
  Enquiry: { color: '#52718b', tint: '#eef4f8', description: 'New interest to qualify' },
  Counselling: { color: '#b96946', tint: '#fff3ed', description: 'In a live conversation' },
  Applied: { color: '#8d6f23', tint: '#fff8df', description: 'Application in progress' },
  Admitted: { color: '#2d8170', tint: '#eaf8f3', description: 'Converted students' },
};

const sourceIconMap: Record<string, LucideIcon> = {
  Website: Globe2,
  WhatsApp: MessageCircle,
  'Walk-in': Building2,
  Referral: Users,
  Instagram: Activity,
};

const ADMISSIONS_TARGET = 50;

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function maskPhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return `+91 ${digits.slice(2, 4)}••• ••${digits.slice(-2)}`;
}

function maskEmail(email: string) {
  const [name, domain] = email.split('@');
  const domainParts = domain.split('.');
  return `${name.slice(0, 1)}•••@${domainParts[0].slice(0, 1)}•••.${domainParts.slice(1).join('.')}`;
}

function initials(name: string) {
  return name.split(' ').map((part) => part[0]).join('');
}

function fmtMoney(value: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0, notation: 'compact' }).format(value);
}

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [view, setView] = useState<View>('dashboard');
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [audit, setAudit] = useState<AuditEvent[]>(initialAudit);
  const [timeline, setTimeline] = useState<TimelineEvent[]>(initialTimeline);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const [revealLead, setRevealLead] = useState<Lead | null>(null);
  const [toast, setToast] = useState('');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FilterState>({ owner: 'All', source: 'All', stage: 'All', score: 'All', today: false });
  const [page, setPage] = useState(1);
  const [pipelineOwner, setPipelineOwner] = useState('All');

  // Toasts fade on their own after a few seconds.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const currentUser = session?.name ?? '';
  const visibleBaseLeads = useMemo(() => (session?.role === 'Counsellor' ? leads.filter((lead) => lead.owner === session.name) : leads), [session?.role, session?.name, leads]);

  const filteredLeads = useMemo(() => {
    return visibleBaseLeads.filter((lead) => {
      const matchesSearch = `${lead.name} ${lead.id} ${lead.program}`.toLowerCase().includes(search.toLowerCase());
      const matchesOwner = filters.owner === 'All' || lead.owner === filters.owner;
      const matchesSource = filters.source === 'All' || lead.source === filters.source;
      const matchesStage = filters.stage === 'All' || lead.stage === filters.stage;
      const matchesScore = filters.score === 'All' || filters.score === '0–69' && lead.score < 70 || filters.score === '70–84' && lead.score >= 70 && lead.score < 85 || filters.score === '85–100' && lead.score >= 85;
      const matchesToday = !filters.today || lead.nextFollowUp.startsWith('Today');
      return matchesSearch && matchesOwner && matchesSource && matchesStage && matchesScore && matchesToday;
    });
  }, [filters, search, visibleBaseLeads]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / pageSize));
  const pagedLeads = filteredLeads.slice((page - 1) * pageSize, page * pageSize);

  const addAudit = (event: Omit<AuditEvent, 'id' | 'createdAt' | 'timestamp'>) => {
    const createdAt = Date.now();
    setAudit((current) => [{ ...event, id: createdAt, createdAt, timestamp: formatAuditTime(createdAt) }, ...current]);
  };

  const handleAuthenticated = (nextSession: Session) => {
    setSession(nextSession);
    setView('dashboard');
    const createdAt = Date.now();
    setAudit((current) => [{ id: createdAt, action: 'Signed in', target: 'Workspace', detail: 'Server accepted credentials, OTP and office access', user: nextSession.name, role: nextSession.role, createdAt, timestamp: formatAuditTime(createdAt) }, ...current]);
    setToast('Secure session started');
  };

  const navigate = (nextView: View) => {
    setView(nextView);
    if (nextView !== 'student' && session) addAudit({ action: 'Viewed', target: nextView === 'dashboard' ? 'Dashboard' : nextView === 'leads' ? 'Leads workspace' : nextView === 'pipeline' ? 'Counselling pipeline' : 'Audit log', detail: `${session.role} view opened`, user: currentUser, role: session.role });
  };

  const openStudent = (lead: Lead) => {
    if (!session) return;
    setSelectedLead(lead);
    setView('student');
    addAudit({ action: 'Viewed', target: `Lead ${lead.id}`, detail: 'Student record opened', user: currentUser, role: session.role });
  };

  // Lightest workload first — used by auto-assign and "suggest best fit".
  const autoAssignOwner = (current: Lead[]) => {
    const loads = counsellors.map((name) => ({ name, load: current.filter((lead) => lead.owner === name).length }));
    loads.sort((a, b) => a.load - b.load);
    return loads[0].name;
  };

  const assignLead = (leadId: string, owner: string) => {
    if (!session) return;
    setLeads((current) => current.map((lead) => lead.id === leadId ? { ...lead, owner, untouched: true, waitedMinutes: 0 } : lead));
    addAudit({ action: 'Allocated', target: `Lead ${leadId}`, detail: `Assigned to ${owner}`, user: currentUser, role: session.role });
    setToast(`Lead assigned to ${owner}`);
  };

  const autoAssignAll = () => {
    if (!session) return;
    setLeads((current) => {
      const waiting = current.filter((lead) => lead.owner === 'Unassigned');
      const next = [...current];
      waiting.forEach((lead) => {
        const owner = autoAssignOwner(next);
        const index = next.findIndex((item) => item.id === lead.id);
        next[index] = { ...next[index], owner, waitedMinutes: 0 };
        addAudit({ action: 'Allocated', target: `Lead ${lead.id}`, detail: `Auto-assigned to ${owner}`, user: currentUser, role: session.role });
      });
      setToast(`${waiting.length} leads auto-assigned`);
      return next;
    });
  };

  const moveLead = (leadId: string, nextStage: Stage) => {
    if (!session) return;
    const lead = leads.find((item) => item.id === leadId);
    if (!lead || lead.stage === nextStage) return;
    setLeads((current) => current.map((item) => item.id === leadId ? { ...item, stage: nextStage, stageFrom: lead.stage, stageEnteredAt: Date.now(), stuckDays: 0, lastActivity: 'Just now' } : item));
    addAudit({ action: 'Moved', target: `Lead ${leadId}`, detail: `Moved from ${lead.stage} to ${nextStage}`, before: lead.stage, after: nextStage, user: currentUser, role: session.role });
    setToast(`${lead.name} moved to ${nextStage}`);
  };

  const revealPhone = (lead: Lead, password: string, reason: string) => {
    if (!session || password !== '12345678') return false;
    setRevealed((current) => ({ ...current, [lead.id]: true }));
    addAudit({ action: 'Revealed', target: `Lead ${lead.id}`, detail: `Reason: ${reason}`, user: currentUser, role: session.role, sensitive: true });
    setRevealLead(null);
    setToast('Phone number revealed and logged');
    return true;
  };

  const addTimelineEvent = (channel: Channel) => {
    if (!selectedLead || !session) return;
    const newEvent: TimelineEvent = { id: Date.now(), channel, title: `${channel} touchpoint logged`, detail: `A new ${channel.toLowerCase()} interaction was added by ${currentUser}.`, timestamp: 'Just now', person: currentUser, outcome: 'Logged' };
    setTimeline((current) => [newEvent, ...current]);
    setToast(`${channel} interaction added to timeline`);
  };

  const resetFilters = () => {
    setFilters({ owner: 'All', source: 'All', stage: 'All', score: 'All', today: false });
    setSearch('');
    setPage(1);
  };

  if (!session) return <LoginScreen onAuthenticated={handleAuthenticated} />;

  const stageCounts = stageCountsOf(leads);
  const currentPipelineLeads = (session.role === 'Counsellor' ? leads.filter((lead) => lead.owner === session.name) : leads).filter((lead) => pipelineOwner === 'All' || lead.owner === pipelineOwner);

  return <div className="app-shell"><Sidebar session={session} view={view} onNavigate={navigate} onLogout={() => setSession(null)} leadCount={visibleBaseLeads.length} /><main className="main-area"><TopBar session={session} onNavigate={navigate} /><div className="page-wrap">
    {view === 'dashboard' && <Dashboard role={session.role} leads={leads} audit={audit} onNavigate={navigate} onOpenStudent={openStudent} onOpenList={setPopup} onAssign={assignLead} />}
    {view === 'leads' && <LeadsPage session={session} leads={pagedLeads} allLeads={visibleBaseLeads} filteredCount={filteredLeads.length} search={search} setSearch={(value) => { setSearch(value); setPage(1); }} filters={filters} setFilters={(next) => { setFilters(next); setPage(1); }} onResetFilters={resetFilters} onClearTag={(tag) => {
      setFilters((current) => ({
        ...current,
        owner: tag === current.owner ? 'All' : current.owner,
        source: tag === current.source ? 'All' : current.source,
        stage: tag === current.stage ? 'All' : current.stage,
        score: tag === `Score ${current.score}` ? 'All' : current.score,
        today: tag === "Today's follow-ups" ? false : current.today,
      }));
      setPage(1);
    }} page={page} totalPages={totalPages} onPage={setPage} onOpenStudent={openStudent} onAssign={assignLead} onOpenList={setPopup} onAutoAssign={autoAssignAll} />}
    {view === 'pipeline' && <PipelinePage session={session} leads={currentPipelineLeads} allLeads={leads} pipelineOwner={pipelineOwner} setPipelineOwner={setPipelineOwner} onMove={moveLead} onOpenStudent={openStudent} onOpenList={setPopup} onAssign={assignLead} />}
    {view === 'audit' && <AuditPage session={session} audit={audit} onOpenList={setPopup} onOpenStudent={openStudent} />}
    {view === 'student' && selectedLead && <StudentPage lead={selectedLead} timeline={timeline} phoneRevealed={Boolean(revealed[selectedLead.id])} onBack={() => navigate('leads')} onReveal={() => setRevealLead(selectedLead)} onAddTimeline={addTimelineEvent} />}
  </div></main>{toast && <Toast message={toast} onDismiss={() => setToast('')} />}{popup && <MetricPopup config={popup} onClose={() => setPopup(null)} onOpenStudent={openStudent} onAssign={assignLead} />}{revealLead && <RevealModal lead={revealLead} onClose={() => setRevealLead(null)} onReveal={revealPhone} />}</div>;
}

function LoginScreen({ onAuthenticated }: { onAuthenticated: (session: Session) => void }) {
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submitCredentials = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const result = await verifyPassword(email, password);
    setLoading(false);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }
    setMessage('');
    setStep('otp');
  };

  const submitOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const result = await verifyOtp(email, password, otp);
    setLoading(false);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }
    onAuthenticated(result.session);
  };

  return <div className="login-page"><div className="login-card"><div className="brand login-brand"><span className="brand-mark"><ShieldCheck size={19} /></span><span>Edu<span>CRM</span></span></div><div className="login-heading"><div className="eyebrow">Secure admissions workspace</div><h1>Sign in to your workspace</h1></div>{step === 'credentials' ? <form onSubmit={submitCredentials}><label className="form-label"><span>Work email</span><div className="input-shell"><UserRound size={16} /><input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@educrm.demo" required /></div></label><label className="form-label"><span>Password</span><div className="input-shell"><KeyRound size={16} /><input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /></div></label><AuthMessage message={message} /><button className="primary-button full-button" disabled={loading}>{loading ? 'Checking…' : 'Continue'} <ArrowUpRight size={17} /></button></form> : <form onSubmit={submitOtp}><div className="otp-intro"><span className="otp-icon"><ShieldCheck size={18} /></span><div><strong>Enter your six-digit OTP</strong><p>We sent a verification code to {maskEmail(email)}.</p></div></div><label className="form-label"><span>One-time password</span><input className="otp-input" inputMode="numeric" maxLength={6} pattern="[0-9]{6}" value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))} placeholder="000000" autoFocus required /></label><AuthMessage message={message} /><button className="primary-button full-button" disabled={loading}>{loading ? 'Verifying…' : 'Verify and sign in'} <ArrowUpRight size={17} /></button><button type="button" className="back-link" onClick={() => { setStep('credentials'); setMessage(''); setOtp(''); }}>Back to credentials</button></form>}<div className="login-footer"><LockKeyhole size={14} /> Every view is recorded.</div></div></div>;
}

function AuthMessage({ message }: { message: string }) { return message ? <div className={`auth-message ${message.includes('workspace') ? 'access' : ''}`}><CircleAlert size={15} />{message}</div> : null; }

function Sidebar({ session, view, onNavigate, onLogout, leadCount }: { session: Session; view: View; onNavigate: (view: View) => void; onLogout: () => void; leadCount: number }) {
  const items: Array<{ label: string; view: View; icon: LucideIcon }> = [{ label: 'Dashboard', view: 'dashboard', icon: LayoutDashboard }, { label: 'Leads', view: 'leads', icon: Inbox }, { label: 'Pipeline', view: 'pipeline', icon: Activity }, { label: 'Audit log', view: 'audit', icon: FileText }];
  return <aside className="sidebar"><div className="brand"><span className="brand-mark"><ShieldCheck size={19} /></span><span>Edu<span>CRM</span></span></div><div className="workspace-switch"><span className="workspace-avatar">N</span><span><strong>Northstar Institute</strong><small>Koramangala centre</small></span><ChevronDown size={14} /></div><nav className="side-nav"><div className="nav-label">Workspace</div>{items.map(({ label, view: itemView, icon: Icon }) => <button key={itemView} className={`nav-item ${view === itemView ? 'active' : ''}`} onClick={() => onNavigate(itemView)}><Icon size={18} /><span>{label}</span>{itemView === 'leads' && <span className="nav-count">{leadCount}</span>}</button>)}<div className="nav-label nav-label-spaced">Governance</div><div className="security-callout"><LockKeyhole size={15} /><span><strong>Workspace protected</strong><small>Server access gate active</small></span><span className="green-dot" /></div></nav><div className="sidebar-bottom"><div className="sidebar-role"><span className="avatar avatar-coral">{initials(session.name)}</span><span><strong>{session.name}</strong><small>{session.role}</small></span><span className="green-dot" /></div><button className="logout-button" onClick={onLogout}><LogOut size={16} /> Sign out</button></div></aside>;
}

function TopBar({ session, onNavigate }: { session: Session; onNavigate: (view: View) => void }) { return <header className="topbar"><div className="breadcrumb"><span>Northstar Institute</span><ChevronRight size={14} /><strong>{session.role} workspace</strong></div><div className="topbar-actions"><div className="topbar-security"><span className="pulse-dot" /> Office access approved</div><button className="icon-button has-dot" aria-label="Notifications"><Bell size={18} /><span /></button><button className="user-menu" onClick={() => onNavigate('audit')}><span className="avatar avatar-coral">{initials(session.name)}</span><span className="user-menu-copy"><strong>{session.name}</strong><small>View activity</small></span><ChevronDown size={14} /></button></div></header>; }

/* ---------- Dashboards ---------- */

function Dashboard({ role, leads, audit, onNavigate, onOpenStudent, onOpenList, onAssign }: { role: Role; leads: Lead[]; audit: AuditEvent[]; onNavigate: (view: View) => void; onOpenStudent: (lead: Lead) => void; onOpenList: (config: PopupConfig) => void; onAssign: (leadId: string, owner: string) => void }) {
  if (role === 'Counsellor') return <CounsellorDashboard leads={leads.filter((lead) => lead.owner === 'Aditi Rao')} onNavigate={onNavigate} onOpenStudent={onOpenStudent} onOpenList={onOpenList} />;
  if (role === 'Manager') return <ManagerDashboard leads={leads} audit={audit} onNavigate={onNavigate} onOpenList={onOpenList} />;
  return <TeamLeadDashboard leads={leads} onNavigate={onNavigate} onOpenList={onOpenList} />;
}

function TeamLeadDashboard({ leads, onNavigate, onOpenList }: { leads: Lead[]; onNavigate: (view: View) => void; onOpenList: (config: PopupConfig) => void }) {
  const counts = stageCountsOf(leads);
  const unassigned = leads.filter((lead) => lead.owner === 'Unassigned');
  const lateCount = lateResponses(leads).length;
  const avgFirstResponse = avgResponse(leads);
  const stats: RoleMetric[] = [
    { label: 'Active leads', value: String(leads.length), comparison: '+12 vs last month · +19 vs last year', trend: 'up', icon: Users, popup: totalPipelinePopup(leads) },
    { label: 'Awaiting allocation', value: String(unassigned.length).padStart(2, '0'), comparison: 'Needs attention today', trend: 'down', icon: Inbox, popup: unassignedPopup(leads) },
    { label: 'First response', value: `${avgFirstResponse}m`, comparison: `${avgFirstResponse <= 30 ? 'Within' : 'Over'} the 30-minute target`, trend: avgFirstResponse <= 30 ? 'good' : 'down', icon: Clock3, popup: lateResponsesPopup(leads) },
    { label: 'SLA at risk', value: String(lateCount).padStart(2, '0'), comparison: `${lateCount} leads need review`, trend: 'down', icon: CircleAlert, popup: lateResponsesPopup(leads) },
  ];
  return <><PageHeader eyebrow="Team lead overview" title={`${getGreeting()}, Riya.`} description="Keep your team moving and every response within reach." actions={<button className="primary-button" onClick={() => onOpenList(unassignedPopup(leads))}><UserCheck size={16} /> Allocate {unassigned.length} leads</button>} /><div className="metric-grid">{stats.map((metric) => <MetricCard key={metric.label} metric={metric} />)}</div><div className="dashboard-grid"><div className="panel performance-panel"><PanelHeading title="Funnel health" description={`Current centre funnel · ${leads.length} active leads`} action={<button className="quiet-button" onClick={() => onNavigate('pipeline')}>Open pipeline <ChevronRight size={15} /></button>} /><Funnel counts={stages.map((stage) => counts[stage])} max={leads.length} /></div><div className="panel channel-panel"><PanelHeading title="Channel mix" description={`${leads.length} active leads this month`} /><PieChart stats={channelStats['Team lead']} unit="leads" /></div><div className="panel team-pulse-panel"><PanelHeading title="Team pulse" description="Ownership and response health" /><div className="pulse-list">{workloadRows(leads).map((row, index) => <div className="pulse-row" key={row.name}><span className={`avatar avatar-${index % 2 === 0 ? 'coral' : 'blue'}`}>{initials(row.name)}</span><span><strong>{row.name}</strong><small>{row.owned} leads owned</small></span><span className={row.late > 0 ? 'warning-text' : 'success-text'}>{row.late} late</span></div>)}</div></div><div className="panel allocation-panel"><span className="allocation-icon"><UserCheck size={18} /></span><div><strong>Allocation queue</strong><p>{unassigned.length} new leads are waiting for an owner. Assign them before the first-response clock turns red.</p></div><button className="secondary-button" onClick={() => onNavigate('leads')}>Open queue <ChevronRight size={14} /></button></div></div></>;
}

function CounsellorDashboard({ leads, onNavigate, onOpenStudent, onOpenList }: { leads: Lead[]; onNavigate: (view: View) => void; onOpenStudent: (lead: Lead) => void; onOpenList: (config: PopupConfig) => void }) {
  const counts = stageCountsOf(leads);
  const followUps = leads.filter((lead) => lead.nextFollowUp.startsWith('Today'));
  const untouched = leads.filter((lead) => lead.untouched);
  const admitted = leads.filter((lead) => lead.stage === 'Admitted');
  const avgFirstResponse = avgResponse(leads);
  const stats: RoleMetric[] = [
    { label: 'My active leads', value: String(leads.length), comparison: '+4 vs last month · +6 vs last year', trend: 'up', icon: Users, popup: totalPipelinePopup(leads) },
    { label: 'Follow-ups today', value: String(followUps.length).padStart(2, '0'), comparison: '3 due before noon · +2 vs last year', trend: 'neutral', icon: Clock3, popup: { title: "Today's follow-ups", description: 'All follow-ups due today, in time order', leads: followUps, leadColumn: 'stage' } },
    { label: 'Admissions this month', value: String(admitted.length).padStart(2, '0'), comparison: '+1 vs last month · +2 vs last year', trend: 'up', icon: CheckCircle2, popup: admissionsPopup(leads, 8) },
    { label: 'Response SLA', value: `${avgFirstResponse}m`, comparison: `${avgFirstResponse <= 30 ? 'Within' : 'Over'} the 30-minute target`, trend: avgFirstResponse <= 30 ? 'good' : 'down', icon: Activity, popup: lateResponsesPopup(leads) },
  ];
  return <><PageHeader eyebrow="Counsellor overview" title={`${getGreeting()}, Aditi.`} description="Here is what needs your attention today." actions={<button className="secondary-button" onClick={() => onNavigate('leads')}><Inbox size={16} /> Open my leads</button>} /><div className="metric-grid">{stats.map((metric) => <MetricCard key={metric.label} metric={metric} />)}</div><div className="dashboard-grid counsellor-dashboard-grid"><div className="panel performance-panel"><PanelHeading title="My funnel health" description={`${counts.Enquiry} enquiry · ${counts.Counselling} counselling · ${counts.Applied} applied · ${counts.Admitted} admitted`} action={<button className="quiet-button" onClick={() => onNavigate('pipeline')}>Open pipeline <ChevronRight size={15} /></button>} /><Funnel counts={stages.map((stage) => counts[stage])} max={leads.length} /></div><div className="panel channel-panel"><PanelHeading title="My channel mix" description={`${leads.length} leads owned by Aditi`} /><PieChart stats={channelStats.Counsellor} unit="leads" /></div><div className="panel followup-panel"><PanelHeading title="Today’s follow-ups" description="Sorted by due time" action={<button className="quiet-button" onClick={() => onOpenList({ title: "Today's follow-ups", description: 'All follow-ups due today, in time order', leads: followUps, leadColumn: 'stage' })}>View all <ChevronRight size={15} /></button>} />{followUps.slice(0, 5).map((lead) => <FollowUpRow key={lead.id} lead={lead} onOpenStudent={onOpenStudent} />)}</div><div className="panel untouched-panel"><PanelHeading title="New leads, not yet contacted" description="Late leads are marked in red" />{untouched.slice(0, 6).map((lead) => <div className={`untouched-row ${lead.overdue ? 'late' : ''}`} key={lead.id} onClick={() => onOpenStudent(lead)}><span className="avatar avatar-blue">{lead.initials}</span><span><strong>{lead.name}</strong><small>{lead.program}</small></span><span className="wait-time">{lead.overdue ? 'Overdue' : `${lead.followUpMinutes + 18}m waiting`}</span></div>)}</div><div className="panel target-panel"><div><div className="target-label">Monthly admissions target</div><div className="target-value"><strong>{admitted.length}</strong><span>of 8 done</span></div><div className="target-track"><span style={{ width: `${admitted.length / 8 * 100}%` }} /></div><p>{8 - admitted.length} admissions left this month · <span className="success-text">1 ahead of last month</span></p></div><BarChart3 size={28} className="target-chart" /></div></div></>;
}

function ManagerDashboard({ leads, audit, onNavigate, onOpenList }: { leads: Lead[]; audit: AuditEvent[]; onNavigate: (view: View) => void; onOpenList: (config: PopupConfig) => void }) {
  const counts = stageCountsOf(leads);
  const admitted = counts.Admitted;
  const conversionRate = Math.round(admitted / leads.length * 1000) / 10;
  const late = lateResponses(leads);
  const missed = leads.filter((lead) => lead.overdue).length;
  const risk = atRisk(leads);
  const reveals = revealedToday(audit).length;
  const flagged = flaggedEvents(audit).filter((event) => event.flagged).length;
  const fees = feeByCertainty(leads);
  const stats: RoleMetric[] = [
    { label: 'Total pipeline', value: String(leads.length), comparison: '+38 vs last month · +71 vs last year', trend: 'up', icon: Users, popup: totalPipelinePopup(leads) },
    { label: 'Admissions this month', value: `${admitted} / ${ADMISSIONS_TARGET}`, comparison: admitted >= ADMISSIONS_TARGET ? 'Target met' : `${ADMISSIONS_TARGET - admitted} left · 4 ahead vs last month`, trend: 'good', icon: CheckCircle2, popup: admissionsPopup(leads, ADMISSIONS_TARGET) },
    { label: 'Conversion rate', value: `${conversionRate}%`, comparison: '+1.2% vs last month · +2.4% vs last year', trend: 'up', icon: BarChart3, popup: conversionPopup(leads) },
    { label: 'Fee potential', value: fmtMoney(fees.confirmed + fees.probable), comparison: `Confirmed ${fmtMoney(fees.confirmed)} · probable ${fmtMoney(fees.probable)}`, trend: 'up', icon: Activity, popup: feePopup(leads) },
  ];
  const daysElapsed = new Date().getDate();
  const perDay = Math.round(leads.length / Math.max(1, daysElapsed) * 10) / 10;
  const perCounsellorDay = Math.round(perDay / counsellors.length * 10) / 10;
  return <><PageHeader eyebrow="Manager overview" title={`${getGreeting()}, Nikhil.`} description="A clear view of admissions health across the centre." actions={<button className="secondary-button" onClick={() => onNavigate('audit')}><Eye size={16} /> Review security</button>} /><div className="metric-grid">{stats.map((metric) => <MetricCard key={metric.label} metric={metric} />)}</div><div className="dashboard-grid manager-dashboard-grid"><div className="panel performance-panel"><PanelHeading title="Centre funnel" description={`${leads.length} total pipeline · ${admitted} admissions`} action={<button className="quiet-button" onClick={() => onNavigate('pipeline')}>Open pipeline <ChevronRight size={15} /></button>} /><Funnel counts={stages.map((stage) => counts[stage])} max={leads.length} /></div><div className="panel channel-panel"><PanelHeading title="Admissions by channel" description="WhatsApp is converting best" /><PieChart stats={admissionChannelStats} unit="admissions" /></div><div className="panel workload-panel"><PanelHeading title="Counsellor workload" description="Owned leads and late responses — click a row for detail" />{workloadRows(leads).map((row) => <button className="workload-row" key={row.name} onClick={() => onOpenList(counsellorWorkloadPopup(leads, row.name))}><span className="avatar avatar-coral">{initials(row.name)}</span><span><strong>{row.name}</strong><small>{row.owned} leads owned · {row.avgResponse}m avg response</small></span><span className={row.late > 0 ? 'warning-text' : 'success-text'}>{row.late} late</span></button>)}</div><div className="panel security-panel"><PanelHeading title="Security status" description="Today’s access health" /><div className="security-stats"><button onClick={() => onNavigate('audit')}><strong>{String(reveals).padStart(2, '0')}</strong><span>Reveals today</span></button><button onClick={() => onNavigate('audit')}><strong className={flagged ? 'warning-text' : 'success-text'}>{String(flagged).padStart(2, '0')}</strong><span>Unusual activity</span></button><button onClick={() => onNavigate('audit')}><strong>{viewsToday(audit).length}</strong><span>Views recorded today</span></button></div><div className="privacy-note"><ShieldCheck size={15} /><span>All views accounted for — compliance is 100%.</span></div></div><div className="panel capacity-panel"><PanelHeading title="Capacity planning" description="Based on this month’s real leads and the four counsellors on the team" /><div className="capacity-grid"><div><span>Leads this month</span><strong>{leads.length}</strong></div><div><span>Counsellors today</span><strong>{counsellors.length}</strong></div><div><span>Average load per counsellor</span><strong>{Math.round(leads.length / counsellors.length)}</strong></div><div><span>Per-counsellor pace</span><strong>{perCounsellorDay}/day</strong></div></div><p className="capacity-sentence">At this pace, {counsellors.length} counsellors handle about {Math.round(perCounsellorDay * 30 * counsellors.length)} leads a month — against the {leads.length} received.</p><ScenarioSlider leads={leads} /></div></div><div className="manager-followup-strip"><span><CircleAlert size={16} /><strong>Attention needed:</strong> {late.length} late responses and {missed} missed follow-ups need a manager review.</span><button onClick={() => onOpenList(lateResponsesPopup(leads))}>Review leads <ChevronRight size={14} /></button></div></>;
}

function ScenarioSlider({ leads }: { leads: Lead[] }) {
  const [volume, setVolume] = useState(leads.length);
  const needed = Math.ceil(volume / PER_COUNSELLOR_CAPACITY);
  const perDay = Math.round(volume / counsellors.length / 30 * 10) / 10;
  return <div className="scenario-box">
    <div className="scenario-label">Scenario — drag to test a different monthly volume. This does not change real data.</div>
    <input type="range" min={20} max={500} step={10} value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Scenario volume" />
    <div className="scenario-readout"><strong>{volume} leads / month</strong><span>{needed} counsellors needed at {PER_COUNSELLOR_CAPACITY} per counsellor · {perDay}/day each</span></div>
  </div>;
}

function MetricCard({ metric }: { metric: RoleMetric }) {
  const Icon = metric.icon;
  return <button className="metric-card" onClick={() => window.dispatchEvent(new CustomEvent('open-popup'))} data-popup={metric.label} onClickCapture={(event) => { event.preventDefault(); (metric as RoleMetric & { __open?: () => void }).__open?.(); }}><PopupBridge metric={metric} /><div className="metric-card-top"><span>{metric.label}</span><span className={`metric-icon ${metric.trend}`}><Icon size={17} /></span></div><strong>{metric.value}</strong><small className={metric.trend === 'down' ? 'warning-text' : metric.trend === 'good' || metric.trend === 'up' ? 'success-text' : ''}>{metric.trend === 'up' || metric.trend === 'good' ? <ArrowUpRight size={13} /> : metric.trend === 'down' ? <ArrowDownRight size={13} /> : null}{metric.comparison}</small><span className="metric-open">Open details <ChevronRight size={13} /></span></button>;
}

// MetricCard needs the popup opener from context; a tiny context avoids threading it through every dashboard.
import { createContext, useContext } from 'react';
const OpenPopup = createContext<(config: PopupConfig) => void>(() => {});

function PopupBridge({ metric }: { metric: RoleMetric }) {
  const open = useContext(OpenPopup);
  return <button className="hidden-opener" onClick={(event) => { event.stopPropagation(); open(metric.popup); }} aria-hidden tabIndex={-1} />;
}
