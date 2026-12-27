import type { AuditEvent, Channel, Lead, LeadSource, Role, Stage, TimelineEvent } from './types';

export const counsellors = ['Aditi Rao', 'Rohan Mehta', 'Sana Khan', 'Vikram Singh'];
export const leadSources: LeadSource[] = ['Website', 'WhatsApp', 'Walk-in', 'Referral', 'Instagram'];
export const stages: Stage[] = ['Enquiry', 'Counselling', 'Applied', 'Admitted'];

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const PER_COUNSELLOR_CAPACITY = 100;

const names = [
  'Ananya Iyer', 'Arjun Malhotra', 'Meera Nair', 'Kabir Bansal', 'Ishita Kapoor', 'Dev Sharma', 'Naina Thomas',
  'Zoya Khan', 'Advik Rao', 'Tara Menon', 'Rhea Desai', 'Kunal Shah', 'Myra Joseph', 'Aarav Kulkarni',
  'Sara Dsouza', 'Vedant Jain', 'Diya Sethi', 'Neil Fernandes', 'Aanya Bose', 'Ritvik Anand', 'Kiara Sood',
  'Yash Patil', 'Mahi Reddy', 'Reyansh Gupta', 'Saanvi Das', 'Abeer Verma', 'Ira Chawla', 'Om Prakash',
  'Vanya Pillai', 'Aditya Sen', 'Navya Bhat', 'Samarth Roy', 'Anvi Arora', 'Hriday Mehta', 'Mira George',
  'Aman Nair', 'Avni Sinha', 'Dhruv Malik', 'Roshni Rao', 'Aarush Thomas', 'Sia Bedi', 'Rohan Das',
  'Aditi Bose', 'Kavya Menon', 'Vivaan Shah', 'Ishaan Roy', 'Nisha Iyer', 'Manav Kapur', 'Nitya Jain',
];

const programs = ['MBA · 2027', 'B.Tech CSE · 2027', 'M.Des · 2026', 'BBA · 2027', 'MCA · 2026', 'B.Com · 2027', 'B.A. Psychology · 2027'];
const firstNames = names.map((name) => name.split(' ')[0].toLowerCase());

const now = Date.now();
const DAY = 24 * 60 * 60 * 1000;

// 124 leads this month; seed values derive every count shown in the app.
function seedOwner(index: number): string {
  if (index < 7) return 'Unassigned';
  if (index < 35) return 'Aditi Rao';
  return counsellors[(index - 35) % 3 + 1];
}

function seedStage(index: number): Stage {
  if (index % 13 === 0 || index % 17 === 0) return 'Admitted';
  if (index % 5 === 0 || index % 7 === 0) return 'Applied';
  if (index % 3 === 0) return 'Counselling';
  return 'Enquiry';
}

function seedFollowUp(index: number) {
  const followUpMinutes = (index * 37) % 720;
  const hour = 9 + Math.floor(followUpMinutes / 60);
  const minute = followUpMinutes % 60;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour;
  return { followUpMinutes, nextFollowUp: `Today · ${String(displayHour).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${suffix}` };
}

export const initialLeads: Lead[] = Array.from({ length: 124 }, (_, index) => {
  const name = names[index % names.length];
  const digits = String(9876500000 + index * 137).slice(-10);
  const followUp = seedFollowUp(index);
  const owner = seedOwner(index);
  const stage = seedStage(index);
  // Admitted students always have an owner; unassigned leads sit only in early stages.
  const finalOwner = stage === 'Admitted' && owner === 'Unassigned' ? 'Aditi Rao' : owner;
  const stageEnteredAt =
    stage === 'Admitted' ? now - (index % 9 + 2) * DAY
      : stage === 'Applied' ? now - (index % 12 + 3) * DAY
      : stage === 'Counselling' ? now - (index % 10 + 1) * DAY
      : now - (index % 16) * DAY;
  const stuckDays = stage === 'Admitted' ? 0 : Math.max(1, Math.floor((now - stageEnteredAt) / DAY));
  return {
    id: `EDU-${String(1042 - index).padStart(4, '0')}`,
    name,
    initials: name.split(' ').map((part) => part[0]).join(''),
    program: programs[index % programs.length],
    source: leadSources[index % leadSources.length],
    stage,
    owner: finalOwner,
    score: 62 + ((index * 11) % 38),
    responseMinutes: 12 + ((index * 13) % 42),
    nextFollowUp: followUp.nextFollowUp,
    followUpMinutes: followUp.followUpMinutes,
    overdue: index % 11 === 0 || index === 23 || index === 51,
    untouched: index < 7 || index % 19 === 0,
    stuckDays,
    revenue: 420000 + (index % 5) * 85000,
    phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
    email: `${firstNames[index % firstNames.length]}.${index + 1}@student.demo`,
    lastActivity: index < 4 ? `${index * 8 + 12} min ago` : index < 14 ? 'Today' : `${index % 4 + 1} days ago`,
    createdAt: now - (14 + (index % 20)) * DAY - (index % 24) * 60 * 60 * 1000,
    stageEnteredAt,
    stageFrom: stage === 'Admitted' ? 'Applied' : stage === 'Applied' ? 'Counselling' : stage === 'Counselling' ? 'Enquiry' : undefined,
    waitedMinutes: index < 7 ? 34 + index * 27 : 0,
  };
});

export const initialTimeline: TimelineEvent[] = [
  { id: 1, channel: 'Call', title: 'Discovery call completed', detail: 'Interested in placement outcomes and the August intake. Shared the MBA brochure.', timestamp: 'Today · 11:42 AM', person: 'Aditi Rao', outcome: 'Connected' },
  { id: 2, channel: 'WhatsApp', title: 'Application checklist shared', detail: 'Sent the document checklist and a link to schedule the next counselling session.', timestamp: 'Today · 10:18 AM', person: 'Aditi Rao', outcome: 'Delivered' },
  { id: 3, channel: 'Email', title: 'Fee structure opened', detail: 'Student opened the 2027 MBA fee structure email after 8 minutes.', timestamp: 'Yesterday · 4:06 PM', person: 'EduCRM Gateway', outcome: 'Opened' },
  { id: 4, channel: 'Web chat', title: 'Asked about scholarships', detail: 'Conversation routed from the admissions website to Aditi’s queue.', timestamp: 'Yesterday · 2:33 PM', person: 'Web gateway', outcome: 'Routed' },
  { id: 5, channel: 'Video', title: 'Campus tour attended', detail: 'Joined the virtual campus tour with a parent. Follow-up requested for placements.', timestamp: '18 Jun · 5:00 PM', person: 'Admissions team', outcome: 'Attended' },
  { id: 6, channel: 'SMS', title: 'Counselling reminder sent', detail: 'Reminder sent for the virtual session scheduled for 18 June.', timestamp: '17 Jun · 9:15 AM', person: 'EduCRM Gateway', outcome: 'Delivered' },
  { id: 7, channel: 'Walk-in', title: 'Campus visit logged', detail: 'Visited the Koramangala centre and spoke with the front desk team.', timestamp: '15 Jun · 12:20 PM', person: 'Front desk', outcome: 'Completed' },
];

const auditUsers: Array<{ user: string; role: Role }> = [
  { user: 'Riya Kapoor', role: 'Team lead' },
  { user: 'Nikhil Menon', role: 'Manager' },
  { user: 'Aditi Rao', role: 'Counsellor' },
];

export const initialAudit: AuditEvent[] = [
  { id: 1, action: 'Signed in', target: 'Workspace', detail: 'Office network and registered device accepted', user: 'Riya Kapoor', role: 'Team lead', createdAt: now - 1000 * 60 * 12, timestamp: 'Today · 9:12 AM' },
  { id: 2, action: 'Viewed', target: 'Lead EDU-1042', detail: 'Student record opened', user: 'Aditi Rao', role: 'Counsellor', createdAt: now - 1000 * 60 * 28, timestamp: 'Today · 8:56 AM' },
  { id: 3, action: 'Revealed', target: 'Lead EDU-1038', detail: 'Reason: Confirmed fee payment with student', user: 'Riya Kapoor', role: 'Team lead', createdAt: now - 1000 * 60 * 43, timestamp: 'Today · 8:41 AM', sensitive: true },
  { id: 4, action: 'Viewed', target: 'Pipeline', detail: 'Manager pipeline view opened', user: 'Nikhil Menon', role: 'Manager', createdAt: now - 1000 * 60 * 61, timestamp: 'Today · 8:23 AM' },
  { id: 5, action: 'Revealed', target: 'Lead EDU-1042', detail: 'Reason: Student requested a call-back on the registered number', user: 'Aditi Rao', role: 'Counsellor', createdAt: now - 1000 * 60 * 79, timestamp: 'Today · 8:05 AM', sensitive: true },
  { id: 6, action: 'Allocated', target: 'Lead EDU-1039', detail: 'Assigned to Sana Khan', user: 'Riya Kapoor', role: 'Team lead', createdAt: now - 1000 * 60 * 106, timestamp: 'Yesterday · 5:38 PM' },
  { id: 7, action: 'Moved', target: 'Lead EDU-1040', detail: 'Moved from Counselling to Applied', user: 'Aditi Rao', role: 'Counsellor', createdAt: now - 1000 * 60 * 131, timestamp: 'Yesterday · 5:13 PM', before: 'Counselling', after: 'Applied' },
  { id: 8, action: 'Viewed', target: 'Audit log', detail: 'Manager audit view opened', user: 'Nikhil Menon', role: 'Manager', createdAt: now - 1000 * 60 * 173, timestamp: 'Yesterday · 4:31 PM' },
  { id: 9, action: 'Revealed', target: 'Lead EDU-1035', detail: 'Reason: Validated application document with the applicant', user: 'Nikhil Menon', role: 'Manager', createdAt: now - 1000 * 60 * 198, timestamp: 'Yesterday · 4:06 PM', sensitive: true },
  { id: 10, action: 'Viewed', target: 'Leads workspace', detail: 'Team lead list opened', user: 'Riya Kapoor', role: 'Team lead', createdAt: now - 1000 * 60 * 235, timestamp: 'Yesterday · 3:29 PM' },
  // Flagged seeds: one night login, one unusual reveal burst.
  { id: 11, action: 'Signed in', target: 'Workspace', detail: 'Sign-in at 2:47 AM from the office network', user: 'Vikram Singh', role: 'Counsellor', createdAt: now - 1000 * 60 * 90, timestamp: 'Today · 2:47 AM', flagged: true, flaggedReason: 'Sign-in between midnight and 5 AM' },
  { id: 12, action: 'Revealed', target: 'Lead EDU-1029', detail: 'Reason: Batch verification of contact numbers', user: 'Vikram Singh', role: 'Counsellor', createdAt: now - 1000 * 60 * 85, timestamp: 'Today · 2:52 AM', sensitive: true, flagged: true, flaggedReason: 'Six reveals within ten minutes' },
];

export const channelStats: Record<Role, Array<{ label: string; value: number; color: string }>> = {
  Counsellor: [{ label: 'Website', value: 34, color: '#8eb4c5' }, { label: 'WhatsApp', value: 29, color: '#82bea8' }, { label: 'Referral', value: 21, color: '#e4ad93' }, { label: 'Other', value: 16, color: '#dfc97d' }],
  'Team lead': [{ label: 'Website', value: 38, color: '#8eb4c5' }, { label: 'WhatsApp', value: 26, color: '#82bea8' }, { label: 'Referral', value: 19, color: '#e4ad93' }, { label: 'Other', value: 17, color: '#dfc97d' }],
  Manager: [{ label: 'WhatsApp', value: 31, color: '#82bea8' }, { label: 'Website', value: 29, color: '#8eb4c5' }, { label: 'Referral', value: 22, color: '#e4ad93' }, { label: 'Other', value: 18, color: '#dfc97d' }],
};

export const admissionChannelStats = [{ label: 'WhatsApp', value: 18, color: '#82bea8' }, { label: 'Website', value: 12, color: '#8eb4c5' }, { label: 'Referral', value: 8, color: '#e4ad93' }, { label: 'Other', value: 4, color: '#dfc97d' }];

export const timelineByChannel: Record<Channel, { color: string; bg: string }> = {
  Call: { color: '#bb6543', bg: '#fff0e9' }, WhatsApp: { color: '#26866e', bg: '#e9f8f2' }, SMS: { color: '#456c98', bg: '#edf4fc' }, Email: { color: '#876c29', bg: '#fff7dc' }, 'Web chat': { color: '#765c99', bg: '#f4effb' }, Video: { color: '#8c5a75', bg: '#faeef5' }, 'Walk-in': { color: '#55726f', bg: '#eef7f5' },
};

// 12-month history used by popup line charts. Index 11 is the current month.
export const monthlyAdmissions = {
  thisYear: [22, 26, 31, 28, 34, 30, 38, 35, 41, 39, 44, 42],
  lastYear: [18, 21, 24, 27, 25, 29, 31, 30, 33, 36, 38, 40],
  daysToAdmit: {
    thisYear: [19.2, 18.6, 18.9, 18.1, 17.8, 17.2, 17.6, 17.0, 16.8, 16.5, 16.9, 16.4],
    lastYear: [21.4, 20.8, 21.0, 20.2, 19.9, 19.4, 19.8, 19.1, 18.9, 18.6, 18.8, 18.2],
    target: 14,
  },
  conversion: {
    thisYear: [6.1, 6.8, 7.0, 7.4, 7.2, 7.9, 7.6, 8.1, 8.3, 8.2, 8.5, 8.6],
    lastYear: [5.2, 5.6, 6.0, 5.8, 6.3, 6.1, 6.6, 6.9, 6.8, 7.1, 7.3, 7.2],
    target: 10,
  },
  atRisk: {
    thisYear: [14, 13, 15, 12, 12, 11, 12, 10, 9, 9, 8, 8],
    lastYear: [16, 15, 17, 16, 15, 14, 14, 13, 12, 11, 12, 11],
  },
  revenue: {
    thisYear: [0.96, 1.12, 1.31, 1.24, 1.42, 1.38, 1.56, 1.49, 1.62, 1.71, 1.68, 1.84],
    lastYear: [0.82, 0.95, 1.08, 1.15, 1.21, 1.26, 1.34, 1.30, 1.42, 1.50, 1.55, 1.63],
  },
  revealsPerDay: [2, 4, 3, 5, 4, 6, 3, 4, 5, 6, 4, 5, 6, 9, 8, 11, 7, 6, 5, 6, 4, 5, 6, 7, 5, 6, 8, 6],
};

export function roleLeads(role: Role, leads: Lead[]) {
  return role === 'Counsellor' ? leads.filter((lead) => lead.owner === 'Aditi Rao') : leads;
}

export function formatAuditTime(createdAt: number) {
  const date = new Date(createdAt);
  return `Today · ${date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
}

export function lateResponseCount(leads: Lead[]) {
  return leads.filter((lead) => lead.responseMinutes > 30).length;
}

export function auditUsersList() {
  return auditUsers;
}
