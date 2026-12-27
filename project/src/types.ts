export type Role = 'Counsellor' | 'Team lead' | 'Manager';
export type View = 'dashboard' | 'leads' | 'pipeline' | 'audit' | 'student';
export type Stage = 'Enquiry' | 'Counselling' | 'Applied' | 'Admitted';
export type LeadSource = 'Website' | 'WhatsApp' | 'Walk-in' | 'Referral' | 'Instagram';
export type Channel = 'Call' | 'WhatsApp' | 'SMS' | 'Email' | 'Web chat' | 'Video' | 'Walk-in';
export type AuditAction = 'Viewed' | 'Revealed' | 'Signed in' | 'Allocated' | 'Moved';

export type Lead = {
  id: string;
  name: string;
  initials: string;
  program: string;
  source: LeadSource;
  stage: Stage;
  owner: string;
  score: number;
  responseMinutes: number;
  nextFollowUp: string;
  followUpMinutes: number;
  overdue: boolean;
  untouched: boolean;
  stuckDays: number;
  revenue: number;
  phone: string;
  email: string;
  lastActivity: string;
  createdAt: number;
  stageEnteredAt: number;
  stageFrom?: Stage;
  waitedMinutes: number;
  createdAt: number;
  stageEnteredAt: number;
  stageFrom?: Stage;
  waitedMinutes: number;
};

export type TimelineEvent = {
  id: number;
  channel: Channel;
  title: string;
  detail: string;
  timestamp: string;
  person: string;
  outcome: string;
};

export type AuditEvent = {
  id: number;
  action: AuditAction;
  target: string;
  detail: string;
  user: string;
  flagged?: boolean;
  flaggedReason?: string;
  before?: string;
  after?: string;
  role: Role;
  createdAt: number;
  timestamp: string;
  sensitive?: boolean;
  flagged?: boolean;
  flaggedReason?: string;
  before?: string;
  after?: string;
};

export type Session = {
  sessionId: string;
  name: string;
  email: string;
  role: Role;
};

export type PopupChart =
  | { kind: 'line'; labels: string[]; series: { name: string; color: string; values: number[]; dashed?: boolean }[]; target?: number; unit?: string }
  | { kind: 'bar'; labels: string[]; values: number[]; color: string; unit?: string };

export type PopupRow = { label: string; value: string; tone?: 'good' | 'bad' };
export type PopupSection = { heading: string; rows: PopupRow[] };
export type PopupConfig = {
  title: string;
  description: string;
  chart?: PopupChart;
  chartNote?: string;
  breakdowns?: PopupSection[];
  leads?: Lead[];
  leadColumn?: 'stage' | 'fee' | 'late' | 'wait' | 'stuck';
  bulkAssign?: boolean;
};

export type FilterState = {
  owner: string;
  source: LeadSource | 'All';
  stage: Stage | 'All';
  score: 'All' | '0–69' | '70–84' | '85–100';
  today: boolean;
};

export type PopupChart =
  | { kind: 'line'; labels: string[]; series: { name: string; color: string; values: number[]; dashed?: boolean }[]; target?: number; unit?: string }
  | { kind: 'bar'; labels: string[]; values: number[]; color: string; unit?: string };

export type PopupRow = { label: string; value: string; tone?: 'good' | 'bad' };
export type PopupSection = { heading: string; rows: PopupRow[] };

export type PopupConfig = {
  title: string;
  description: string;
  chart?: PopupChart;
  chartNote?: string;
  breakdowns?: PopupSection[];
  leads?: Lead[];
  leadColumn?: 'stage' | 'fee' | 'late' | 'wait' | 'stuck';
  bulkAssign?: boolean;
};
