(() => {
  'use strict';

  /* ---------- Inline SVG Icons ---------- */
  const iconPaths = {
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    shieldAlert: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    arrowDownRight: '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    userCheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    barChart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    phoneOff: '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67"/><path d="m2 2 20 20"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  };
  const ic = (name, size = 16, cls = '') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${cls ? ` class="${cls}"` : ''} aria-hidden="true">${iconPaths[name] || ''}</svg>`;
  const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /* ---------- Constants & Single-Source-of-Truth Seed Data ---------- */
  const counsellors = ['Aditi Rao', 'Rohan Mehta', 'Sana Khan', 'Vikram Singh'];
  const leadSources = ['Website', 'WhatsApp', 'Walk-in', 'Referral', 'Instagram'];
  const stages = ['Enquiry', 'Counselling', 'Applied', 'Admitted'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const RETENTION_DAYS = 365;
  const ADMISSIONS_TARGET_CENTRE = 22;
  const ADMISSIONS_TARGET_COUNSELLOR = 8;
  const SLA_TARGET_MINUTES = 30;
  const DAYS_TO_ADMIT_TARGET = 14;
  const CONVERSION_TARGET = 15;
  const DAY = 86400000;
  const HOUR = 3600000;
  const now = Date.now();

  const demoAccounts = [
    { email: 'aditi.rao@educrm.demo', password: '12345678', name: 'Aditi Rao', role: 'Counsellor' },
    { email: 'riya.kapoor@educrm.demo', password: '12345678', name: 'Riya Kapoor', role: 'Team lead' },
    { email: 'nikhil.menon@educrm.demo', password: '12345678', name: 'Nikhil Menon', role: 'Manager' },
  ];

  const firstPool = ['Ananya', 'Arjun', 'Meera', 'Kabir', 'Ishita', 'Dev', 'Naina', 'Zoya', 'Advik', 'Tara', 'Rhea', 'Kunal', 'Myra', 'Aarav', 'Sara', 'Vedant', 'Diya', 'Neil', 'Aanya', 'Ritvik', 'Kiara', 'Yash', 'Mahi', 'Reyansh', 'Saanvi', 'Abeer', 'Ira', 'Om', 'Vanya', 'Aditya', 'Navya', 'Samarth', 'Anvi', 'Hriday', 'Mira', 'Aman', 'Avni', 'Dhruv', 'Roshni', 'Aarush', 'Sia', 'Pranav', 'Kavya', 'Vivaan', 'Ishaan', 'Nisha', 'Manav', 'Nitya', 'Raghav', 'Tanvi', 'Siddharth', 'Bhavna', 'Harsh', 'Sneha', 'Gaurav', 'Pooja', 'Nikhil', 'Shreya', 'Rishabh', 'Pallavi', 'Varun', 'Divya'];
  const lastPool = ['Iyer', 'Malhotra', 'Nair', 'Bansal', 'Kapoor', 'Sharma', 'Thomas', 'Khan', 'Rao', 'Menon', 'Desai', 'Shah', 'Joseph', 'Kulkarni', 'Dsouza', 'Jain', 'Sethi', 'Fernandes', 'Bose', 'Anand', 'Sood', 'Patil', 'Reddy', 'Gupta', 'Das', 'Verma', 'Chawla', 'Prakash', 'Pillai', 'Sen', 'Bhat', 'Roy'];
  const programs = ['MBA · 2027', 'B.Tech CSE · 2027', 'M.Des · 2026', 'BBA · 2027', 'MCA · 2026', 'B.Com · 2027', 'B.A. Psychology · 2027'];
  const channels = ['WhatsApp', 'Web chat', 'Call', 'Email', 'Walk-in'];
  const followUpReasons = ['Discuss scholarship eligibility', 'Share placement outcomes PDF', 'Confirm virtual campus tour', 'Follow up on fee installment plan', 'Verify 12th mark sheet upload', 'Answer hostel & transport query', 'Schedule parent counselling call', 'Review SOP draft feedback'];
  const interactionNotes = ['Asked about August intake dates and EMI options.', 'Requested placement stats for 2025 batch.', 'Confirmed parent will join the next session.', 'Reviewed brochure; waiting for fee comparison.', 'Submitted enquiry form after webinar.', 'Needed help uploading transfer certificate.', 'Interested in merit scholarship cutoff.', 'Asked about lab facilities and electives.'];
  const docPool = ['10th/12th marksheet', 'ID proof (Aadhaar)', 'Passport photo', 'Statement of Purpose', 'Graduation transcript', 'Transfer certificate'];
  const riskReasons = ['No response for days', 'Missed follow-up', 'Stuck on fees'];
  const channelColors = { WhatsApp: '#82bea8', Website: '#8eb4c5', Referral: '#e4ad93', 'Walk-in': '#b8c4bc', Instagram: '#dfc97d' };
  const stageMeta = {
    Enquiry: { color: '#52718b', tint: '#eef4f8', description: 'New interest to qualify', bar: 'blue' },
    Counselling: { color: '#b96946', tint: '#fff3ed', description: 'In a live conversation', bar: 'coral' },
    Applied: { color: '#8d6f23', tint: '#fff8df', description: 'Application in progress', bar: 'gold' },
    Admitted: { color: '#2d8170', tint: '#eaf8f3', description: 'Converted students', bar: 'mint' },
  };
  const sourceIcon = { Website: 'globe', WhatsApp: 'message', 'Walk-in': 'building', Referral: 'users', Instagram: 'activity' };
  const chanIcon = { Call: 'phone', WhatsApp: 'message', SMS: 'smartphone', Email: 'mail', 'Web chat': 'message', Video: 'video', 'Walk-in': 'building' };
  const timelineByChannel = {
    Call: { color: '#bb6543', bg: '#fff0e9' }, WhatsApp: { color: '#26866e', bg: '#e9f8f2' }, SMS: { color: '#456c98', bg: '#edf4fc' },
    Email: { color: '#876c29', bg: '#fff7dc' }, 'Web chat': { color: '#765c99', bg: '#f4effb' }, Video: { color: '#8c5a75', bg: '#faeef5' }, 'Walk-in': { color: '#55726f', bg: '#eef7f5' },
  };

  function fmtDT(ts) {
    const d = new Date(ts);
    return `${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · ${d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
  }
  function fmtWait(min) {
    if (min < 60) return `${min} min waiting`;
    const h = Math.round(min / 60);
    return `${h} ${h === 1 ? 'hour' : 'hours'} waiting`;
  }
  function fmtCompact(v) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, notation: 'compact' }).format(v); }
  function fmtINR(v) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v); }
  function initials(n) { return n.split(' ').map((p) => p[0]).join(''); }
  function maskPhone(p) { const d = p.replace(/\D/g, ''); return `+91 ${d.slice(2, 4)}••• ••${d.slice(-2)}`; }
  function maskEmail(e) { const [n, dom] = e.split('@'); const dp = dom.split('.'); return `${n.slice(0, 1)}•••@${dp[0].slice(0, 1)}•••.${dp.slice(1).join('.')}`; }
  function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; }
  function scoreTone(s) { return s >= 85 ? 'high' : s >= 70 ? 'medium' : 'low'; }
  function startOfToday() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function daysLeftInMonth() { const d = new Date(); return Math.max(1, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() - d.getDate()); }

  function leadName(i) { return `${firstPool[i % firstPool.length]} ${lastPool[(i * 7 + Math.floor(i / firstPool.length) * 13) % lastPool.length]}`; }
  function seedStage(i) { return i % 13 === 0 || i % 17 === 0 ? 'Admitted' : i % 5 === 0 || i % 7 === 0 ? 'Applied' : i % 3 === 0 ? 'Counselling' : 'Enquiry'; }
  function seedOwner(i, st) { return i < 8 && (st === 'Enquiry' || st === 'Counselling') ? 'Unassigned' : i < 36 ? 'Aditi Rao' : counsellors[(i - 36) % 3 + 1]; }

  const initialLeads = Array.from({ length: 124 }, (_, i) => {
    const name = leadName(i);
    const stage = seedStage(i);
    const owner = seedOwner(i, stage);
    const digits = String(9876500000 + i * 137).slice(-10);
    const fMin = (i * 37) % 720;
    const hr = 9 + Math.floor(fMin / 60);
    const min = fMin % 60;
    const nextFollowUp = `Today · ${String(hr > 12 ? hr - 12 : hr).padStart(2, '0')}:${String(min).padStart(2, '0')} ${hr >= 12 ? 'PM' : 'AM'}`;
    const source = leadSources[i % leadSources.length];
    const responseChannel = channels[i % channels.length];
    const createdAt = now - (14 + (i % 22)) * DAY - (i % 18) * HOUR;
    let stageEnteredAt, admittedAt, stuckDays;
    if (stage === 'Admitted') {
      admittedAt = Math.min(now - (i % 5) * DAY, createdAt + (8 + (i % 13)) * DAY);
      stageEnteredAt = admittedAt;
      stuckDays = 0;
    } else {
      const inSt = stage === 'Applied' ? (i % 10) + 1 : stage === 'Counselling' ? (i % 9) + 1 : (i % 12) + 1;
      stageEnteredAt = now - inSt * DAY;
      stuckDays = inSt;
    }
    const untouched = owner === 'Unassigned' || (i % 23 === 0 && stage === 'Enquiry');
    const overdue = stage !== 'Admitted' && (i % 11 === 0 || i === 23 || i === 51);
    const movedFrom = stage === 'Admitted' ? 'Applied' : stage === 'Applied' ? 'Counselling' : stage === 'Counselling' ? 'Enquiry' : undefined;
    const lastDay = i < 6 ? 'Today' : i < 20 ? 'Yesterday' : `${(i % 5) + 2} days ago`;
    const applicationDueDays = stage === 'Counselling' || stage === 'Applied' ? (i % 7) : undefined;
    return {
      id: `EDU-${String(1042 - i).padStart(4, '0')}`, name, initials: initials(name), program: programs[i % programs.length], source, stage, owner,
      score: 62 + ((i * 11) % 38),
      responseMinutes: untouched ? 45 + (i % 12) * 38 : 9 + ((i * 13) % 44),
      responseChannel, nextFollowUp, followUpMinutes: fMin,
      followUpReason: followUpReasons[i % followUpReasons.length],
      followUpStatus: stage === 'Admitted' ? 'done' : overdue ? 'overdue' : 'pending',
      daysLate: overdue ? (i % 4) + 1 : 0, overdue, untouched, stuckDays,
      atRiskReason: stage !== 'Admitted' && stuckDays >= 4 ? riskReasons[i % riskReasons.length] : undefined,
      applicationDueDays, missingDocs: applicationDueDays !== undefined ? docPool.slice(i % 3, (i % 3) + 1 + (i % 2)) : undefined,
      revenue: 420000 + (i % 5) * 85000, phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}.${i + 1}@student.demo`,
      lastActivity: i < 4 ? `${i * 8 + 12} min ago` : i < 14 ? 'Today' : `${(i % 4) + 1} days ago`,
      lastInteraction: untouched ? 'Not contacted yet' : `${lastDay} on ${responseChannel}`,
      lastInteractionNote: interactionNotes[i % interactionNotes.length],
      createdAt, stageEnteredAt, admittedAt, stageFrom: movedFrom, movedAt: movedFrom ? stageEnteredAt : undefined,
      waitedMinutes: untouched ? 120 + (i % 11) * 75 : 0,
    };
  });

  const initialTimeline = [
    { id: 1, channel: 'Call', title: 'Discovery call completed', detail: 'Interested in placement outcomes and August intake. Shared brochure.', timestamp: fmtDT(now - 2 * HOUR), person: 'Aditi Rao', outcome: 'Connected' },
    { id: 2, channel: 'WhatsApp', title: 'Application checklist shared', detail: 'Sent document checklist and link to schedule counselling session.', timestamp: fmtDT(now - 4 * HOUR), person: 'Aditi Rao', outcome: 'Delivered' },
    { id: 3, channel: 'Email', title: 'Fee structure opened', detail: 'Student opened the 2027 fee structure email after 8 minutes.', timestamp: fmtDT(now - DAY - 3 * HOUR), person: 'EduCRM Gateway', outcome: 'Opened' },
    { id: 4, channel: 'Web chat', title: 'Asked about scholarships', detail: 'Conversation routed from admissions website to assigned queue.', timestamp: fmtDT(now - DAY - 5 * HOUR), person: 'Web gateway', outcome: 'Routed' },
    { id: 5, channel: 'Video', title: 'Campus tour attended', detail: 'Joined virtual campus tour with a parent.', timestamp: fmtDT(now - 3 * DAY), person: 'Admissions team', outcome: 'Attended' },
    { id: 6, channel: 'SMS', title: 'Counselling reminder sent', detail: 'Reminder sent for virtual session.', timestamp: fmtDT(now - 4 * DAY), person: 'EduCRM Gateway', outcome: 'Delivered' },
    { id: 7, channel: 'Walk-in', title: 'Campus visit logged', detail: 'Visited Koramangala centre and spoke with front desk.', timestamp: fmtDT(now - 6 * DAY), person: 'Front desk', outcome: 'Completed' },
  ];

  function aud(idx, action, detail, user, role, offset, extra = {}) {
    const l = initialLeads[idx];
    const createdAt = now - offset;
    return { id: 100 + idx * 10 + (Math.floor(offset / 1000) % 9), action, target: l ? `Lead ${l.id}` : 'Workspace', leadId: l ? l.id : undefined, leadName: l ? l.name : undefined, detail, user, role, createdAt, timestamp: fmtDT(createdAt), ...extra };
  }
  const initialAudit = [
    { id: 1, action: 'Signed in', target: 'Workspace', detail: 'Office network and registered device accepted', user: 'Riya Kapoor', role: 'Team lead', createdAt: now - 12 * 60000, timestamp: fmtDT(now - 12 * 60000) },
    aud(0, 'Viewed', 'Student record opened', 'Aditi Rao', 'Counsellor', 28 * 60000),
    aud(8, 'Viewed', 'Student record opened', 'Aditi Rao', 'Counsellor', 36 * 60000),
    aud(4, 'Revealed', 'Reason: Confirmed fee payment with student', 'Riya Kapoor', 'Team lead', 43 * 60000, { sensitive: true }),
    aud(12, 'Viewed', 'Student record opened', 'Rohan Mehta', 'Counsellor', 55 * 60000),
    aud(0, 'Revealed', 'Reason: Student requested a call-back on registered number', 'Aditi Rao', 'Counsellor', 79 * 60000, { sensitive: true }),
    aud(14, 'Revealed', 'Reason: Parent asked for fee breakdown call', 'Sana Khan', 'Counsellor', 92 * 60000, { sensitive: true }),
    aud(19, 'Allocated', 'Assigned to Sana Khan', 'Riya Kapoor', 'Team lead', 106 * 60000),
    aud(15, 'Moved', 'Moved from Counselling to Applied', 'Aditi Rao', 'Counsellor', 131 * 60000, { before: 'Counselling', after: 'Applied' }),
    aud(21, 'Moved', 'Moved from Enquiry to Counselling', 'Rohan Mehta', 'Counsellor', DAY + 2 * HOUR, { before: 'Enquiry', after: 'Counselling' }),
    aud(7, 'Revealed', 'Reason: Validated application document with applicant', 'Nikhil Menon', 'Manager', DAY + 4 * HOUR, { sensitive: true }),
    aud(10, 'Viewed', 'Student record opened', 'Nikhil Menon', 'Manager', DAY + 5 * HOUR),
    { id: 901, action: 'Signed in', target: 'Workspace', detail: 'Sign-in at 2:47 AM from unregistered device EDU-LT-889', user: 'Vikram Singh', role: 'Counsellor', createdAt: now - 3 * HOUR, timestamp: fmtDT(now - 3 * HOUR), flagged: true, flaggedReason: 'Sign-in between midnight and 5 AM' },
    aud(29, 'Revealed', 'Reason: Batch verification of contact numbers', 'Vikram Singh', 'Counsellor', 2 * HOUR + 50 * 60000, { sensitive: true, flagged: true, flaggedReason: 'Six reveals within ten minutes' }),
  ];

  const liveAdmitted = initialLeads.filter((l) => l.stage === 'Admitted').length;
  const liveConv = Math.round((liveAdmitted / initialLeads.length) * 1000) / 10;
  const liveRisk = initialLeads.filter((l) => l.stage !== 'Admitted' && l.stuckDays >= 4).length;
  const daysToAdmitOf = (l) => Math.max(1, Math.round(((l.admittedAt || l.stageEnteredAt) - l.createdAt) / DAY));
  const liveDTA = Math.round((initialLeads.filter((l) => l.stage === 'Admitted').reduce((s, l) => s + daysToAdmitOf(l), 0) / Math.max(1, liveAdmitted)) * 10) / 10;
  const liveFeeCr = Math.round((initialLeads.filter((l) => l.stage === 'Admitted' || l.stage === 'Applied').reduce((s, l) => s + l.revenue, 0) / 1e7) * 100) / 100;

  const monthlyHistory = {
    admissions: { thisYear: [9, 11, 13, 12, 14, 13, 15, 14, 16, 15, 16, liveAdmitted], lastYear: [8, 9, 10, 11, 11, 12, 13, 12, 13, 14, 14, Math.max(1, liveAdmitted - 2)] },
    activePipeline: { thisYear: [96, 102, 108, 105, 112, 110, 118, 115, 120, 119, 121, 124], lastYear: [82, 86, 91, 90, 95, 98, 101, 99, 104, 107, 109, 112] },
    counsellorActive6m: [21, 22, 24, 23, 25, initialLeads.filter((l) => l.owner === 'Aditi Rao' && l.stage !== 'Admitted').length],
    daysToAdmit: { thisYear: [18.8, 18.2, 18.5, 17.7, 17.4, 16.9, 17.1, 16.4, 16.0, 15.8, 15.2, liveDTA], lastYear: [21.0, 20.4, 20.8, 19.9, 19.5, 19.1, 19.3, 18.8, 18.4, 18.2, 17.9, Math.round((liveDTA + 1.8) * 10) / 10] },
    conversion: { thisYear: [9.4, 10.1, 10.5, 10.8, 11.2, 11.5, 11.8, 12.1, 12.6, 13.0, 13.2, liveConv], lastYear: [8.2, 8.6, 9.0, 8.9, 9.3, 9.5, 9.8, 10.1, 10.5, 10.8, 11.2, Math.round((liveConv - 1.4) * 10) / 10] },
    atRisk: { thisYear: [liveRisk + 14, liveRisk + 12, liveRisk + 15, liveRisk + 11, liveRisk + 10, liveRisk + 8, liveRisk + 9, liveRisk + 6, liveRisk + 5, liveRisk + 4, liveRisk + 2, liveRisk], lastYear: [liveRisk + 19, liveRisk + 17, liveRisk + 18, liveRisk + 16, liveRisk + 15, liveRisk + 14, liveRisk + 13, liveRisk + 12, liveRisk + 11, liveRisk + 9, liveRisk + 8, liveRisk + 6] },
    revenueCr: {
      thisYear: [0.62, 0.66, 0.71, 0.69, 0.75, 0.78, 0.83, 0.85, 0.89, 0.91, 0.94, 1].map((f) => Math.round(liveFeeCr * f * 100) / 100),
      lastYear: [0.52, 0.55, 0.60, 0.59, 0.64, 0.67, 0.70, 0.73, 0.76, 0.79, 0.82, 0.86].map((f) => Math.round(liveFeeCr * f * 100) / 100),
    },
    reveals7d: [2, 3, 2, 4, 3, 2, 4],
    followUps7dDue: [11, 9, 12, 10, 14, 8, 12],
    followUps7dDone: [9, 8, 10, 9, 12, 7, 10],
    sla14d: [28, 31, 29, 27, 26, 25, 29, 24, 26, 23, 25, 24, 22, 21],
  };

  /* ---------- Stats Helpers ---------- */
  const stageCountsOf = (list) => { const c = { Enquiry: 0, Counselling: 0, Applied: 0, Admitted: 0 }; list.forEach((l) => { c[l.stage] += 1; }); return c; };
  const sourceCountsOf = (list) => leadSources.map((s) => ({ source: s, count: list.filter((l) => l.source === s).length }));
  function propChannelStats(list) {
    const total = list.length || 1;
    const raw = sourceCountsOf(list).filter((r) => r.count > 0).sort((a, b) => b.count - a.count)
      .map((r) => { const ex = (r.count / total) * 100; return { label: r.source, count: r.count, color: channelColors[r.source] || '#8eb4c5', floor: Math.floor(ex), rem: ex - Math.floor(ex) }; });
    const rem = 100 - raw.reduce((s, r) => s + r.floor, 0);
    [...raw].sort((a, b) => b.rem - a.rem).slice(0, rem).forEach((r) => { r.floor += 1; });
    return raw.map((r) => ({ label: r.label, count: r.count, pct: r.floor, color: r.color }));
  }
  const lateResponses = (list) => list.filter((l) => l.responseMinutes > SLA_TARGET_MINUTES);
  const avgResponse = (list) => (list.length ? Math.round(list.reduce((s, l) => s + l.responseMinutes, 0) / list.length) : 0);
  const activeLeadsOf = (list) => list.filter((l) => l.stage !== 'Admitted');
  const atRisk = (list) => list.filter((l) => l.stage !== 'Admitted' && l.stuckDays >= 4);
  const movedAheadLeads = (list) => list.filter((l) => l.stageFrom && l.movedAt);
  const appsDueThisWeek = (list) => list.filter((l) => l.applicationDueDays !== undefined && l.stage !== 'Admitted');
  const feeByCertainty = (list) => {
    const sum = (a) => a.reduce((t, l) => t + l.revenue, 0);
    return { confirmed: sum(list.filter((l) => l.stage === 'Admitted')), probable: sum(list.filter((l) => l.stage === 'Applied')), estimated: sum(list.filter((l) => l.stage === 'Enquiry' || l.stage === 'Counselling')) };
  };
  const avgDaysToAdmit = (list) => {
    const a = list.filter((l) => l.stage === 'Admitted');
    return a.length ? Math.round((a.reduce((s, l) => s + daysToAdmitOf(l), 0) / a.length) * 10) / 10 : 0;
  };
  function stageConversionSteps(list) {
    const c = stageCountsOf(list);
    const enqP = list.length, counP = c.Counselling + c.Applied + c.Admitted, appP = c.Applied + c.Admitted;
    const steps = [
      { label: 'Enquiry → Counselling', pct: enqP ? Math.round((counP / enqP) * 100) : 0 },
      { label: 'Counselling → Applied', pct: counP ? Math.round((appP / counP) * 100) : 0 },
      { label: 'Applied → Admitted', pct: appP ? Math.round((c.Admitted / appP) * 100) : 0 },
    ];
    const min = Math.min(...steps.map((s) => s.pct));
    return steps.map((s) => ({ ...s, drop: s.pct === min }));
  }
  function daysInStageRows(list) {
    const rows = stages.filter((s) => s !== 'Admitted').map((stage) => {
      const inS = list.filter((l) => l.stage === stage);
      return { stage, avg: inS.length ? Math.round((inS.reduce((s, l) => s + l.stuckDays, 0) / inS.length) * 10) / 10 : 0, count: inS.length };
    });
    const max = rows.reduce((b, r) => (r.avg > b.avg ? r : b), rows[0]);
    return rows.map((r) => ({ ...r, slowest: r.stage === max.stage }));
  }
  function workloadRows(list) {
    return counsellors.map((name) => {
      const o = list.filter((l) => l.owner === name);
      return { name, owned: o.length, late: o.filter((l) => l.responseMinutes > SLA_TARGET_MINUTES).length, missed: o.filter((l) => l.overdue).length, avg: avgResponse(o), admitted: o.filter((l) => l.stage === 'Admitted').length, dta: avgDaysToAdmit(o) };
    });
  }
  const revToday = (a) => { const s = startOfToday(); return a.filter((e) => e.action === 'Revealed' && e.createdAt >= s); };
  const revYest = (a) => { const s = startOfToday(); return a.filter((e) => e.action === 'Revealed' && e.createdAt >= s - DAY && e.createdAt < s); };
  const viewsToday = (a) => { const s = startOfToday(); return a.filter((e) => e.action === 'Viewed' && e.target.startsWith('Lead ') && e.createdAt >= s); };
  const flaggedEvents = (a) => a.filter((e) => e.flagged);

  /* ---------- App State ---------- */
  const state = {
    session: null, view: 'dashboard', leads: initialLeads, audit: initialAudit, timeline: initialTimeline,
    selectedLeadId: null, revealed: {}, popup: null, popupPage: 1, popupSelected: new Set(), popupPickerFor: null, popupDone: '',
    revealLeadId: null, revealError: '', callLeadId: null, callSec: 0, callNote: '', msgLeadId: null, msgChan: 'WhatsApp', msgText: '',
    toast: '', search: '', showFilters: false, filters: { owner: 'All', source: 'All', stage: 'All', score: 'All', today: false },
    page: 1, leadPickerFor: null, pipelineOwner: 'All', pipelineMode: 'board', pipelineStageChip: 'All', pipelinePickerFor: null,
    auditFilter: { person: 'All', range: 'All', action: 'All' }, showAllFollowUps: false, scenarioVolume: initialLeads.length,
    login: { step: 'credentials', email: '', password: '', otp: '', message: '' },
  };
  let toastTimer = null;
  let callTimer = null;
  let draggedId = null;

  function showToast(msg) { state.toast = msg; if (toastTimer) clearTimeout(toastTimer); toastTimer = setTimeout(() => { state.toast = ''; render(); }, 3500); }
  function addAudit(ev) { const createdAt = Date.now(); state.audit = [{ ...ev, id: createdAt + Math.floor(Math.random() * 1000), createdAt, timestamp: fmtDT(createdAt) }, ...state.audit]; }
  function visibleBase() { return state.session && state.session.role === 'Counsellor' ? state.leads.filter((l) => l.owner === state.session.name) : state.leads; }
  function filteredList() {
    const f = state.filters, q = state.search.toLowerCase();
    return visibleBase().filter((l) =>
      `${l.name} ${l.id} ${l.program}`.toLowerCase().includes(q) &&
      (f.owner === 'All' || l.owner === f.owner) &&
      (f.source === 'All' || l.source === f.source) &&
      (f.stage === 'All' || l.stage === f.stage) &&
      (f.score === 'All' || (f.score === '0–69' && l.score < 70) || (f.score === '70–84' && l.score >= 70 && l.score < 85) || (f.score === '85–100' && l.score >= 85)) &&
      (!f.today || l.nextFollowUp.startsWith('Today'))
    );
  }
  function autoAssignOwner(list) { const loads = counsellors.map((n) => ({ n, c: list.filter((l) => l.owner === n).length })); loads.sort((a, b) => a.c - b.c); return loads[0].n; }

  /* ---------- Popup Builders ---------- */
  const popups = {
    totalPipeline(list) {
      const c = stageCountsOf(list), stuck = atRisk(list).length, lm = monthlyHistory.activePipeline.thisYear[10], ly = monthlyHistory.activePipeline.lastYear[11];
      return { title: 'Total pipeline', description: `${list.length} leads · ${stuck} stuck 4+ days · ${list.filter((l) => l.owner === 'Unassigned').length} unassigned exceptions`,
        headline: `${list.length} leads`, headlineNote: `${list.length - lm >= 0 ? '+' : ''}${list.length - lm} vs last month (${lm}) · vs last year (${ly})`, headlineTone: 'good',
        chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#bf6d4d', values: [...monthlyHistory.activePipeline.thisYear.slice(0, 11), list.length] }, { name: 'Last year', color: '#94b6c7', values: monthlyHistory.activePipeline.lastYear }], highlightDots: true },
        chartSummary: `Pipeline is ${list.length >= lm ? 'above' : 'below'} last month by ${Math.abs(list.length - lm)} leads.`,
        breakdowns: [{ heading: 'Leads by stage', rows: stages.map((s) => ({ label: s, value: String(c[s]) })) }, { heading: 'Leads by source', rows: sourceCountsOf(list).map((r) => ({ label: r.source, value: String(r.count) })) }],
        leads: list, leadColumn: 'stage', bulkAssign: true };
    },
    admissions(list, target = ADMISSIONS_TARGET_CENTRE) {
      const adm = list.filter((l) => l.stage === 'Admitted'), lm = monthlyHistory.admissions.thisYear[10], ly = monthlyHistory.admissions.lastYear[11];
      return { title: 'Admissions this month', description: `${adm.length} of ${target} target · every admitted lead has an owner`,
        headline: `${adm.length} / ${target}`, headlineNote: `${adm.length - lm >= 0 ? '+' : ''}${adm.length - lm} vs last month (${lm}) · vs last year (${ly})`, headlineTone: adm.length >= lm ? 'good' : 'bad',
        chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#2d8874', values: [...monthlyHistory.admissions.thisYear.slice(0, 11), adm.length] }, { name: 'Last year', color: '#94b6c7', values: monthlyHistory.admissions.lastYear }], target, targetLabel: `Target ${target}`, highlightDots: true },
        chartSummary: adm.length >= target ? 'Monthly target reached.' : `${target - adm.length} admissions remaining to reach target.`,
        breakdowns: [{ heading: 'Admissions by source', rows: sourceCountsOf(adm).filter((r) => r.count > 0).map((r) => ({ label: r.source, value: String(r.count) })) }],
        leads: adm, leadColumn: 'daysToAdmit' };
    },
    conversion(list) {
      const c = stageCountsOf(list), rate = list.length ? Math.round((c.Admitted / list.length) * 1000) / 10 : 0, lm = monthlyHistory.conversion.thisYear[10], ly = monthlyHistory.conversion.lastYear[11];
      const steps = stageConversionSteps(list);
      return { title: 'Conversion rate', description: `${rate}% of all ${list.length} leads reached Admitted`,
        headline: `${rate}%`, headlineNote: `${rate >= lm ? '+' : ''}${Math.round((rate - lm) * 10) / 10}% vs last month (${lm}%) · vs last year (${ly}%)`, headlineTone: rate >= lm ? 'good' : 'bad',
        chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#2d8874', values: [...monthlyHistory.conversion.thisYear.slice(0, 11), rate] }, { name: 'Last year', color: '#94b6c7', values: monthlyHistory.conversion.lastYear }], target: CONVERSION_TARGET, targetLabel: `Target ${CONVERSION_TARGET}%`, unit: '%', highlightDots: true },
        chartSummary: rate >= lm ? 'Rising line is good — conversion is improving.' : 'Conversion dipped below last month.',
        breakdowns: [
          { heading: 'Funnel stage conversion (biggest drop-off in red)', rows: steps.map((s) => ({ label: s.label, value: `${s.pct}%`, tone: s.drop ? 'bad' : undefined })) },
          { heading: 'By counsellor (leads per admission)', rows: counsellors.map((n) => { const o = list.filter((l) => l.owner === n), ac = o.filter((l) => l.stage === 'Admitted').length; return { label: n, value: ac ? `${Math.round((o.length / ac) * 10) / 10} : 1` : '—' }; }) },
          { heading: 'By source', rows: leadSources.map((s) => { const sl = list.filter((l) => l.source === s), sa = sl.filter((l) => l.stage === 'Admitted').length; return { label: s, value: sl.length ? `${Math.round((sa / sl.length) * 1000) / 10}% (${sa}/${sl.length})` : '—' }; }) },
        ],
        leads: list.filter((l) => l.stage === 'Applied' && l.stuckDays >= 4).sort((a, b) => b.stuckDays - a.stuckDays), leadColumn: 'stuck', showFollowUpBtn: true };
    },
    fee(list) {
      const f = feeByCertainty(list), cov = list.filter((l) => l.stage === 'Admitted' || l.stage === 'Applied').length;
      const curCr = Math.round(((f.confirmed + f.probable) / 1e7) * 100) / 100, lmCr = monthlyHistory.revenueCr.thisYear[10], lyCr = monthlyHistory.revenueCr.lastYear[11];
      const pctMo = lmCr ? Math.round(((curCr - lmCr) / lmCr) * 100) : 0;
      const byProg = [...new Set(list.map((l) => l.program.split(' · ')[0]))].map((p) => ({ label: p, value: fmtCompact(list.filter((l) => l.program.startsWith(p) && (l.stage === 'Admitted' || l.stage === 'Applied')).reduce((s, l) => s + l.revenue, 0)) }));
      return { title: 'Potential fee revenue', description: `${fmtCompact(f.confirmed + f.probable)} confirmed + probable (${cov} students)`,
        headline: fmtCompact(f.confirmed + f.probable), headlineNote: `${pctMo >= 0 ? '+' : ''}${pctMo}% vs last month (₹${lmCr} Cr) · vs last year (₹${lyCr} Cr)`, headlineTone: pctMo >= 0 ? 'good' : 'bad',
        chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#a58232', values: [...monthlyHistory.revenueCr.thisYear.slice(0, 11), curCr] }, { name: 'Last year', color: '#94b6c7', values: monthlyHistory.revenueCr.lastYear }], unit: ' Cr', highlightDots: true },
        chartSummary: `${pctMo >= 0 ? `${pctMo}% above` : `${Math.abs(pctMo)}% below`} last month.`,
        breakdowns: [
          { heading: 'By certainty (kept separate)', rows: [{ label: `Confirmed (Admitted · ${list.filter((l) => l.stage === 'Admitted').length})`, value: fmtCompact(f.confirmed), tone: 'good' }, { label: `Probable (Applied · ${list.filter((l) => l.stage === 'Applied').length})`, value: fmtCompact(f.probable) }, { label: `Estimated (Enquiry + Counselling · ${list.filter((l) => l.stage === 'Enquiry' || l.stage === 'Counselling').length})`, value: fmtCompact(f.estimated) }] },
          { heading: 'By programme (confirmed + probable)', rows: byProg },
        ],
        leads: [...list].sort((a, b) => b.revenue - a.revenue), leadColumn: 'fee' };
    },
    daysToAdmit(list) {
      const avg = avgDaysToAdmit(list), lm = monthlyHistory.daysToAdmit.thisYear[10], ly = monthlyHistory.daysToAdmit.lastYear[11];
      return { title: 'Avg. time to admit', description: `${avg} days from lead creation to admission`,
        headline: `${avg} days`, headlineNote: `${avg <= lm ? '' : '+'}${Math.round((avg - lm) * 10) / 10}d vs last month (${lm}d) · vs last year (${ly}d)`, headlineTone: avg <= lm ? 'good' : 'bad',
        chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#2d8874', values: [...monthlyHistory.daysToAdmit.thisYear.slice(0, 11), avg] }, { name: 'Last year', color: '#94b6c7', values: monthlyHistory.daysToAdmit.lastYear }], target: DAYS_TO_ADMIT_TARGET, targetLabel: `Target ${DAYS_TO_ADMIT_TARGET}d`, unit: 'd', highlightDots: true },
        chartSummary: avg <= lm ? 'Falling line is good — fewer days to admit.' : 'Admissions taking longer than last month.',
        breakdowns: [
          { heading: 'Average days in stage (longest in red)', rows: daysInStageRows(list).map((r) => ({ label: r.stage, value: `${r.avg} days`, tone: r.slowest ? 'bad' : undefined })) },
          { heading: 'By counsellor (fastest first)', rows: workloadRows(list).sort((a, b) => a.dta - b.dta).map((r) => ({ label: r.name, value: r.admitted ? `${r.dta} days` : '—' })) },
        ],
        leads: [...list].filter((l) => l.stage !== 'Admitted').sort((a, b) => b.stuckDays - a.stuckDays).slice(0, 10), leadColumn: 'stuck', showFollowUpBtn: true };
    },
    atRisk(list) {
      const risk = atRisk(list), lm = monthlyHistory.atRisk.thisYear[10], ly = monthlyHistory.atRisk.lastYear[11];
      return { title: 'At-risk leads', description: `${risk.length} active leads stuck 4+ days · Admitted never included`,
        headline: `${risk.length} leads`, headlineNote: `${risk.length <= lm ? '' : '+'}${risk.length - lm} vs last month (${lm}) · vs last year (${ly})`, headlineTone: risk.length <= lm ? 'good' : 'bad',
        chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#2d8874', values: [...monthlyHistory.atRisk.thisYear.slice(0, 11), risk.length] }, { name: 'Last year', color: '#94b6c7', values: monthlyHistory.atRisk.lastYear }], highlightDots: true },
        chartSummary: risk.length <= lm ? 'Falling line is good — fewer stuck leads.' : 'At-risk leads increased vs last month.',
        breakdowns: [
          { heading: 'Reasons', rows: riskReasons.map((r) => ({ label: r, value: String(risk.filter((l) => l.atRiskReason === r).length) })) },
          { heading: 'By stage', rows: stages.filter((s) => s !== 'Admitted').map((s) => ({ label: s, value: String(risk.filter((l) => l.stage === s).length) })) },
        ],
        leads: [...risk].sort((a, b) => b.stuckDays - a.stuckDays), leadColumn: 'risk', bulkAssign: true, showFollowUpBtn: true };
    },
    late(list) {
      const late = lateResponses(list);
      return { title: 'Late responses', description: `${late.length} leads took > ${SLA_TARGET_MINUTES}m for first response`,
        headline: `${late.length} late`, headlineNote: `Includes ${late.filter((l) => l.owner === 'Unassigned').length} unassigned exceptions`, headlineTone: late.length ? 'bad' : 'good',
        breakdowns: [{ heading: 'By owner (exact match to workload)', rows: [...counsellors, 'Unassigned'].map((n) => ({ label: n, value: String(late.filter((l) => l.owner === n).length), tone: late.some((l) => l.owner === n) ? 'bad' : undefined })) }],
        leads: [...late].sort((a, b) => b.responseMinutes - a.responseMinutes), leadColumn: 'late', bulkAssign: true };
    },
    unassigned(list) {
      const w = list.filter((l) => l.owner === 'Unassigned').sort((a, b) => b.waitedMinutes - a.waitedMinutes);
      return { title: 'Unassigned exceptions', description: `${w.length} leads waiting · Enquiry & early Counselling only`, leads: w, leadColumn: 'wait', bulkAssign: true };
    },
    moved(list) {
      const m = movedAheadLeads(list).sort((a, b) => (b.movedAt || 0) - (a.movedAt || 0));
      return { title: 'Moved ahead', description: `${m.length} leads progressed stages`, breakdowns: [{ heading: 'By stage reached', rows: ['Counselling', 'Applied', 'Admitted'].map((s) => ({ label: `→ ${s}`, value: String(m.filter((l) => l.stage === s).length) })) }], leads: m, leadColumn: 'moved' };
    },
    workload(list, name) {
      const o = list.filter((l) => l.owner === name), p = o.filter((l) => l.responseMinutes > SLA_TARGET_MINUTES || l.overdue);
      return { title: name, description: `${o.length} owned · ${o.filter((l) => l.responseMinutes > SLA_TARGET_MINUTES).length} late · ${o.filter((l) => l.overdue).length} missed follow-ups · ${avgResponse(o)}m avg`,
        breakdowns: [{ heading: 'Summary', rows: [{ label: 'Leads owned', value: String(o.length) }, { label: 'Late responses', value: String(o.filter((l) => l.responseMinutes > SLA_TARGET_MINUTES).length), tone: 'bad' }, { label: 'Missed follow-ups', value: String(o.filter((l) => l.overdue).length), tone: 'bad' }, { label: 'Avg response', value: `${avgResponse(o)}m` }] }],
        leads: p, leadColumn: 'workload', showReassign: true, bulkAssign: true };
    },
    cActive(list) {
      const act = activeLeadsOf(list).sort((a, b) => b.stuckDays - a.stuckDays), c = stageCountsOf(act);
      return { title: 'My active leads', description: `${act.length} active (Admitted students excluded)`,
        headline: `${act.length} active`, headlineNote: `${act.length - 25 >= 0 ? '+' : ''}${act.length - 25} vs last month (25)`, headlineTone: 'good',
        chart: { kind: 'line', labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], series: [{ name: 'Active leads', color: '#bf6d4d', values: [...monthlyHistory.counsellorActive6m.slice(0, 5), act.length] }], highlightDots: true },
        breakdowns: [{ heading: 'Split by stage', rows: ['Enquiry', 'Counselling', 'Applied'].map((s) => ({ label: s, value: String(c[s]) })) }],
        leads: act, leadColumn: 'stage', showCallMessage: true };
    },
    cFollowUps(list) {
      const fu = list.filter((l) => l.stage !== 'Admitted' && l.nextFollowUp.startsWith('Today')).sort((a, b) => (a.overdue === b.overdue ? a.followUpMinutes - b.followUpMinutes : a.overdue ? -1 : 1));
      const ov = fu.filter((l) => l.overdue).length, bn = fu.filter((l) => l.followUpMinutes < 180).length, dn = list.filter((l) => l.followUpStatus === 'done').length;
      return { title: 'Follow-ups today', description: `${fu.length} due today · ${bn} before noon · overdue on top`,
        headline: `${fu.length} today`, headlineNote: `${ov} overdue · ${bn} before noon`, headlineTone: ov ? 'bad' : 'good',
        chart: { kind: 'bar', labels: ['6d', '5d', '4d', '3d', '2d', 'Yest', 'Today'], values: [...monthlyHistory.followUps7dDue.slice(0, 6), fu.length], secondaryValues: [...monthlyHistory.followUps7dDone.slice(0, 6), dn], primaryLabel: 'Due', secondaryLabel: 'Completed', color: '#e4ad93', secondaryColor: '#2d8874' },
        breakdowns: [{ heading: 'Split', rows: [{ label: 'Overdue', value: String(ov), tone: ov ? 'bad' : 'good' }, { label: 'Pending', value: String(fu.length - ov) }, { label: 'Done', value: String(dn), tone: 'good' }] }],
        leads: fu, leadColumn: 'followup', showCallMessage: true };
    },
    cAdmissions(list) {
      const adm = list.filter((l) => l.stage === 'Admitted'), dl = daysLeftInMonth(), rem = Math.max(0, ADMISSIONS_TARGET_COUNSELLOR - adm.length);
      return { title: 'Admissions this month', description: `${adm.length} of ${ADMISSIONS_TARGET_COUNSELLOR} target · ${dl} days left`,
        headline: `${adm.length} / ${ADMISSIONS_TARGET_COUNSELLOR}`, headlineNote: rem ? `${rem} left — about 1 every ${Math.max(1, Math.round(dl / rem))} days` : 'Target met!', headlineTone: rem ? 'neutral' : 'good',
        chart: { kind: 'line', labels: ['D1', 'D4', 'D8', 'D12', 'D16', 'D20', 'D24', `D${new Date().getDate()}`], series: [{ name: 'Admitted', color: '#2d8874', values: [0, 0, 1, 1, 1, 2, 2, adm.length] }], target: ADMISSIONS_TARGET_COUNSELLOR, targetLabel: `Target ${ADMISSIONS_TARGET_COUNSELLOR}`, highlightDots: true },
        breakdowns: [{ heading: 'Closest 5 Applied leads', rows: list.filter((l) => l.stage === 'Applied').sort((a, b) => b.score - a.score).slice(0, 5).map((l) => ({ label: `${l.name} · ${l.program}`, value: `Score ${l.score}` })) }],
        leads: adm, leadColumn: 'daysToAdmit' };
    },
    cSla(list) {
      const avg = avgResponse(list);
      return { title: 'Response SLA', description: `${avg}m average against ${SLA_TARGET_MINUTES}m target`,
        headline: `${avg}m`, headlineNote: avg <= SLA_TARGET_MINUTES ? 'Within target' : `${avg - SLA_TARGET_MINUTES}m slower than target`, headlineTone: avg <= SLA_TARGET_MINUTES ? 'good' : 'bad',
        chart: { kind: 'line', labels: monthlyHistory.sla14d.map((_, i) => `D-${13 - i}`), series: [{ name: 'Avg response', color: '#2d8874', values: [...monthlyHistory.sla14d.slice(0, 13), avg] }], target: SLA_TARGET_MINUTES, targetLabel: 'Target 30m', unit: 'm', highlightDots: true },
        chartSummary: 'Lower is better — falling line is green.',
        breakdowns: [{ heading: 'By channel (slowest first)', rows: ['Website', 'WhatsApp', 'Referral'].map((s) => ({ src: s, a: avgResponse(list.filter((l) => l.source === s)) })).sort((a, b) => b.a - a.a).map((r, i) => ({ label: r.src, value: `${r.a} min`, tone: i === 0 && r.a > 30 ? 'bad' : undefined })) }],
        leads: [...list].filter((l) => l.stage !== 'Admitted').sort((a, b) => b.responseMinutes - a.responseMinutes).slice(0, 12), leadColumn: 'late', showCallMessage: true };
    },
    cOverdue(list) { return { title: 'Overdue follow-ups', description: 'Most late first, in red', leads: list.filter((l) => l.overdue && l.stage !== 'Admitted').sort((a, b) => b.daysLate - a.daysLate), leadColumn: 'overdue', showCallMessage: true }; },
    cAppsDue(list) { return { title: 'Applications due this week', description: 'Deadline and missing documents', leads: appsDueThisWeek(list).sort((a, b) => a.applicationDueDays - b.applicationDueDays), leadColumn: 'appDue', showCallMessage: true }; },
    untouched(list) { return { title: 'New untouched leads', description: 'Oldest waiting leads first', leads: list.filter((l) => l.untouched).sort((a, b) => b.waitedMinutes - a.waitedMinutes), leadColumn: 'untouched', showCallMessage: true }; },
    cpConv(list) {
      const c = stageCountsOf(list), tot = list.length;
      return { title: 'My conversion funnel', description: `${c.Admitted} admitted out of ${tot} leads (${tot ? Math.round((c.Admitted / tot) * 1000) / 10 : 0}%)`,
        funnel: [
          { label: 'Total enquiries', count: tot },
          { label: 'Counselling+', count: c.Counselling + c.Applied + c.Admitted, pct: tot ? Math.round(((c.Counselling + c.Applied + c.Admitted) / tot) * 100) : 0 },
          { label: 'Applied+', count: c.Applied + c.Admitted, pct: (c.Counselling + c.Applied + c.Admitted) ? Math.round(((c.Applied + c.Admitted) / (c.Counselling + c.Applied + c.Admitted)) * 100) : 0 },
          { label: 'Admitted', count: c.Admitted, pct: (c.Applied + c.Admitted) ? Math.round((c.Admitted / (c.Applied + c.Admitted)) * 100) : 0 },
        ], hideRecordCount: true };
    },
    cpDta(list) { const adm = list.filter((l) => l.stage === 'Admitted'); return { title: 'My avg. time to admit', description: `${avgDaysToAdmit(list)} days average across ${adm.length} admitted students`, leads: adm, leadColumn: 'daysToAdmit', hideRecordCount: true }; },
    cpRisk(list) { const r = atRisk(list).sort((a, b) => b.stuckDays - a.stuckDays); return { title: 'My at-risk leads', description: `${r.length} active leads stuck 4+ days`, leads: r, leadColumn: 'risk', hideRecordCount: true }; },
  };

  /* ---------- Actions ---------- */
  const popupReg = [];
  const regP = (fn) => popupReg.push(fn) - 1;
  const openPopup = (cfg) => { state.popup = cfg; state.popupPage = 1; state.popupSelected = new Set(); state.popupPickerFor = null; state.popupDone = ''; render(); };
  function navigate(view) { state.view = view; state.leadPickerFor = null; state.pipelinePickerFor = null; render(); } // NO navigation logging!
  function openStudent(id) {
    const l = state.leads.find((x) => x.id === id);
    if (!l) return;
    if (state.session.role === 'Counsellor' && l.owner !== state.session.name) { showToast('Access denied: assigned to another counsellor'); render(); return; }
    state.selectedLeadId = id; state.view = 'student'; state.popup = null;
    addAudit({ action: 'Viewed', target: `Lead ${id}`, leadId: id, leadName: l.name, detail: 'Student record opened', user: state.session.name, role: state.session.role });
    render();
  }
  function assignLead(id, owner) {
    const m = state.leads.find((l) => l.id === id);
    state.leads = state.leads.map((l) => (l.id === id ? { ...l, owner, untouched: true, waitedMinutes: 0 } : l));
    if (state.popup && state.popup.leads) state.popup.leads = state.popup.leads.map((l) => (l.id === id ? { ...l, owner, untouched: true, waitedMinutes: 0 } : l));
    addAudit({ action: 'Allocated', target: `Lead ${id}`, leadId: id, leadName: m ? m.name : '', detail: `Assigned to ${owner}`, before: m ? m.owner : '', after: owner, user: state.session.name, role: state.session.role });
    showToast(`Lead assigned to ${owner}`); render();
  }
  function autoAssignAll() {
    const w = state.leads.filter((l) => l.owner === 'Unassigned');
    if (!w.length) return;
    const next = [...state.leads];
    w.forEach((l) => {
      const ow = autoAssignOwner(next);
      const idx = next.findIndex((i) => i.id === l.id);
      next[idx] = { ...next[idx], owner: ow, waitedMinutes: 0 };
      addAudit({ action: 'Allocated', target: `Lead ${l.id}`, leadId: l.id, leadName: l.name, detail: `Auto-assigned to ${ow}`, before: 'Unassigned', after: ow, user: state.session.name, role: state.session.role });
    });
    state.leads = next; showToast(`${w.length} exception leads auto-assigned`); render();
  }
  function moveLead(id, stage) {
    const l = state.leads.find((x) => x.id === id);
    if (!l || l.stage === stage) return;
    const t = Date.now();
    state.leads = state.leads.map((x) => (x.id === id ? { ...x, stage, stageFrom: l.stage, stageEnteredAt: t, movedAt: t, admittedAt: stage === 'Admitted' ? t : x.admittedAt, stuckDays: 0, atRiskReason: undefined, lastActivity: 'Just now' } : x));
    addAudit({ action: 'Moved', target: `Lead ${id}`, leadId: id, leadName: l.name, detail: `Moved from ${l.stage} to ${stage}`, before: l.stage, after: stage, user: state.session.name, role: state.session.role });
    showToast(`${l.name} moved to ${stage}`); render();
  }
  function startCall(id) {
    state.callLeadId = id; state.callSec = 0; state.callNote = '';
    if (callTimer) clearInterval(callTimer);
    callTimer = setInterval(() => {
      state.callSec += 1;
      const el = document.getElementById('call-clock');
      if (el) el.textContent = `Masked bridge call · ${String(Math.floor(state.callSec / 60)).padStart(2, '0')}:${String(state.callSec % 60).padStart(2, '0')}`;
    }, 1000);
    render();
  }
  function endCall() { if (callTimer) { clearInterval(callTimer); callTimer = null; } state.callLeadId = null; render(); }

  /* ---------- UI Fragments ---------- */
  const metricCard = (m) => `<button class="metric-card" data-open-popup="${regP(m.popup)}"><div class="metric-card-top"><span>${esc(m.label)}</span><span class="metric-icon ${m.trend}">${ic(m.icon, 17)}</span></div><strong>${esc(m.value)}</strong><small class="${m.trend === 'down' ? 'warning-text' : m.trend === 'good' || m.trend === 'up' ? 'success-text' : ''}">${m.trend === 'up' || m.trend === 'good' ? ic('arrowUpRight', 13) : m.trend === 'down' ? ic('arrowDownRight', 13) : ''}${esc(m.comparison)}</small><span class="metric-open">Open details ${ic('chevronRight', 13)}</span></button>`;
  const sparkline = (vals, color = '#bf6d4d') => { const mx = Math.max(...vals, 1), mn = Math.min(...vals, 0), sp = mx - mn || 1; const pts = vals.map((v, i) => `${(i / Math.max(1, vals.length - 1)) * 100},${21 - ((v - mn) / sp) * 18}`).join(' '); return `<svg viewBox="0 0 100 24" class="sparkline"><polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg>`; };

  function renderFunnel(counts, list, highlightWorst = false) {
    const max = Math.max(1, ...counts), conv = stageConversionSteps(list);
    return `<div class="funnel">${stages.map((st, i) => {
      const m = stageMeta[st], sc = i > 0 ? conv[i - 1] : null;
      return `<div class="funnel-row"><div class="funnel-label"><strong>${st}</strong><span>${counts[i]} leads${sc ? ` · <em class="${highlightWorst && sc.drop ? 'warning-text' : ''}">${sc.pct}% conv</em>` : ''}</span></div><div class="funnel-track"><div class="funnel-fill ${highlightWorst && sc && sc.drop ? 'coral-alert' : m.bar}" style="width:${Math.max(5, (counts[i] / max) * 100)}%"></div></div></div>`;
    }).join('')}</div>`;
  }

  function renderPie(stats, unit, total) {
    const sum = stats.reduce((s, i) => s + i.count, 0) || 1, cx = 74, cy = 74, r = 56;
    let ang = -Math.PI / 2;
    const slices = stats.map((item) => {
      const sa = (item.count / sum) * Math.PI * 2, st = ang, en = ang + sa, mid = (st + en) / 2; ang = en;
      const d = `M ${cx} ${cy} L ${cx + r * Math.cos(st)} ${cy + r * Math.sin(st)} A ${r} ${r} 0 ${sa > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(en)} ${cy + r * Math.sin(en)} Z`;
      return { ...item, d, tx: Math.cos(mid) * 6, ty: Math.sin(mid) * 6 };
    });
    return `<div class="pie-wrap" data-pie-root>
      <div class="svg-pie-box">
        <svg viewBox="0 0 148 148" class="svg-pie" role="img">
          ${slices.map((s) => `<path d="${s.d}" fill="${s.color}" stroke="white" stroke-width="1.5" class="pie-slice" data-pie-slice data-label="${esc(s.label)}" data-count="${s.count}" data-pct="${s.pct}" data-unit="${esc(unit)}" data-tx="${s.tx}" data-ty="${s.ty}"/>`).join('')}
        </svg>
        <div class="pie-tooltip" style="display:none"></div>
      </div>
      <div class="pie-legend">
        ${stats.map((i) => `<div class="legend-item" data-pie-legend="${esc(i.label)}"><span class="legend-dot" style="background:${i.color}"></span><span>${esc(i.label)}</span><strong>${i.pct}%</strong></div>`).join('')}
        <div class="pie-total"><strong>${total}</strong><span>${esc(unit)}</span></div>
      </div>
    </div>`;
  }

  function renderPicker(list, target, ctx) {
    return `<div class="picker-panel" data-stop-prop="1"><div class="picker-head"><strong>Assign to counsellor</strong><button data-close-picker="${ctx}">${ic('x', 14)}</button></div>
      <button class="picker-suggest" data-pick-best="${esc(target)}" data-pick-ctx="${ctx}">Suggest best fit (lightest workload)</button>
      ${counsellors.map((n) => { const o = list.filter((l) => l.owner === n); return `<button class="picker-row" data-pick-owner="${esc(n)}" data-pick-target="${esc(target)}" data-pick-ctx="${ctx}"><span class="avatar avatar-blue">${initials(n)}</span><span class="picker-copy"><strong>${esc(n)}</strong><small>${o.length} leads · ${o.filter((l) => l.responseMinutes > 30).length} late</small></span>${ic('chevronRight', 14)}</button>`; }).join('')}
    </div>`;
  }

  /* ---------- Views ---------- */
  function renderLogin() {
    const { step, email, password, otp, message } = state.login;
    return `<div class="login-page"><div class="login-card">
      <div class="brand login-brand"><span class="brand-mark">${ic('shieldCheck', 19)}</span><span>Edu<span>CRM</span></span></div>
      <div class="login-heading"><div class="eyebrow">Secure admissions workspace</div><h1>Sign in to your workspace</h1></div>
      ${step === 'credentials' ? `<form id="login-form">
        <label class="form-label"><span>Work email</span><div class="input-shell">${ic('user', 16)}<input id="login-email" type="email" value="${esc(email)}" placeholder="you@educrm.demo" required /></div></label>
        <label class="form-label"><span>Password</span><div class="input-shell">${ic('key', 16)}<input id="login-password" type="password" value="${esc(password)}" placeholder="Enter your password" required /></div></label>
        ${message ? `<div class="auth-message ${message.includes('workspace') ? 'access' : ''}">${ic('alert', 15)}${esc(message)}</div>` : ''}
        <button class="primary-button full-button" type="submit">Continue ${ic('arrowUpRight', 17)}</button>
      </form>` : `<form id="otp-form">
        <div class="otp-intro"><span class="otp-icon">${ic('shieldCheck', 18)}</span><div><strong>Enter your six-digit OTP</strong><p>We sent a verification code to ${esc(maskEmail(email))}.</p></div></div>
        <label class="form-label"><span>One-time password</span><input id="login-otp" class="otp-input" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" value="${esc(otp)}" placeholder="000000" required /></label>
        ${message ? `<div class="auth-message">${ic('alert', 15)}${esc(message)}</div>` : ''}
        <button class="primary-button full-button" type="submit">Verify and sign in ${ic('arrowUpRight', 17)}</button>
        <button type="button" class="back-link" id="back-to-creds">Back to credentials</button>
      </form>`}
      <div class="login-footer">${ic('lock', 14)} Every student view and reveal is recorded.</div>
    </div></div>`;
  }

  function renderDashboard() {
    const role = state.session.role, all = state.leads;
    if (role === 'Counsellor') {
      const leads = all.filter((l) => l.owner === 'Aditi Rao');
      const act = activeLeadsOf(leads), c = stageCountsOf(leads), adm = leads.filter((l) => l.stage === 'Admitted');
      const fu = leads.filter((l) => l.stage !== 'Admitted' && l.nextFollowUp.startsWith('Today')).sort((a, b) => (a.overdue === b.overdue ? a.followUpMinutes - b.followUpMinutes : a.overdue ? -1 : 1));
      const unt = leads.filter((l) => l.untouched).sort((a, b) => b.waitedMinutes - a.waitedMinutes);
      const avgFR = avgResponse(leads), dl = daysLeftInMonth(), rem = Math.max(0, ADMISSIONS_TARGET_COUNSELLOR - adm.length);
      const shownFu = state.showAllFollowUps ? fu : fu.slice(0, 5), hiddenFu = Math.max(0, fu.length - shownFu.length);
      const ms = [
        { label: 'My active leads', value: String(act.length), comparison: 'Excludes Admitted students', trend: 'up', icon: 'users', popup: () => popups.cActive(leads) },
        { label: 'Follow-ups today', value: String(fu.length).padStart(2, '0'), comparison: `${fu.filter((l) => l.overdue).length} overdue · ${fu.filter((l) => l.followUpMinutes < 180).length} before noon`, trend: fu.some((l) => l.overdue) ? 'down' : 'neutral', icon: 'clock', popup: () => popups.cFollowUps(leads) },
        { label: 'Admissions this month', value: `${adm.length} / ${ADMISSIONS_TARGET_COUNSELLOR}`, comparison: rem ? `${rem} left in ${dl} days` : 'Target reached!', trend: adm.length >= 3 ? 'good' : 'up', icon: 'checkCircle', popup: () => popups.cAdmissions(leads) },
        { label: 'Response SLA', value: `${avgFR}m`, comparison: `${avgFR <= 30 ? 'Within' : 'Over'} the 30m target`, trend: avgFR <= 30 ? 'good' : 'down', icon: 'activity', popup: () => popups.cSla(leads) },
      ];
      return `<div class="page-header"><div><div class="eyebrow">Counsellor overview</div><h1>${greeting()}, Aditi.</h1><p>Your active students, today’s follow-ups, and response SLA.</p></div><div class="page-actions"><button class="secondary-button" data-nav="leads">${ic('inbox', 16)} Open my leads</button></div></div>
        <div class="metric-grid">${ms.map(metricCard).join('')}</div>
        <div class="dashboard-grid counsellor-dashboard-grid">
          <div class="panel performance-panel"><div class="panel-heading"><div><h2>My funnel health</h2><p>${c.Enquiry} enquiry · ${c.Counselling} counselling · ${c.Applied} applied · ${c.Admitted} admitted</p></div><button class="quiet-button" data-nav="pipeline">Open my pipeline ${ic('chevronRight', 15)}</button></div>${renderFunnel(stages.map((s) => c[s]), leads, true)}</div>
          <div class="panel channel-panel"><div class="panel-heading"><div><h2>My channel mix</h2><p>${leads.length} leads owned by Aditi (hover a slice)</p></div></div>${renderPie(propChannelStats(leads), 'leads', leads.length)}</div>
          <div class="panel followup-panel"><div class="panel-heading"><div><h2>Today’s follow-ups</h2><p>Overdue on top in red, sorted by due time</p></div><button class="quiet-button" data-open-popup="${regP(() => popups.cFollowUps(leads))}">Expand popup ${ic('chevronRight', 15)}</button></div>
            ${shownFu.map((l) => `<div class="followup-row ${l.overdue ? 'overdue-row' : ''}"><span class="time-pill ${l.overdue ? 'overdue' : ''}">${l.overdue ? 'Overdue' : esc(l.nextFollowUp.replace('Today · ', ''))}</span><div class="followup-copy" style="cursor:pointer" data-open-student="${l.id}"><strong>${esc(l.name)}</strong><small>${esc(l.followUpReason)} · ${l.stage}</small></div><button class="row-action call" data-call="${l.id}">${ic('phone', 11)} Call</button><button class="row-action message" data-msg="${l.id}">${ic('message', 11)} Message</button></div>`).join('')}
            ${hiddenFu ? `<button class="quiet-button view-more-btn" id="show-all-fu">View ${hiddenFu} more follow-ups ${ic('chevronDown', 14)}</button>` : ''}
          </div>
          <div class="panel untouched-panel"><div class="panel-heading"><div><h2>New leads, not yet contacted</h2><p>Oldest waiting leads on top</p></div></div>
            ${unt.length === 0 ? `<p class="empty-inline">All assigned leads have been contacted.</p>` : unt.slice(0, 6).map((l) => `<div class="untouched-row ${l.waitedMinutes >= 120 ? 'late' : ''}"><span class="avatar avatar-blue" data-open-student="${l.id}">${l.initials}</span><span data-open-student="${l.id}"><strong>${esc(l.name)}</strong><small>${l.source} · ${esc(l.program)}</small></span><span class="wait-time">${fmtWait(l.waitedMinutes)}</span><button class="row-action call" data-call="${l.id}">${ic('phone', 11)} Call</button></div>`).join('')}
          </div>
          <div class="panel target-panel"><div><div class="target-label">Monthly admissions target · ${dl} days left in the month</div><div class="target-value"><strong>${adm.length}</strong><span>of ${ADMISSIONS_TARGET_COUNSELLOR} done</span></div><div class="target-track"><span style="width:${Math.min(100, (adm.length / ADMISSIONS_TARGET_COUNSELLOR) * 100)}%"></span></div><p>${rem ? `You need about one admission every ${Math.max(1, Math.round(dl / rem))} days to reach your target.` : 'You have met your monthly admissions target!'}</p></div>${ic('barChart', 28, 'target-chart')}</div>
        </div>`;
    }

    if (role === 'Manager') {
      const c = stageCountsOf(all), adm = all.filter((l) => l.stage === 'Admitted'), conv = Math.round((adm.length / all.length) * 1000) / 10;
      const late = lateResponses(all), aLate = late.filter((l) => l.owner !== 'Unassigned').length, uLate = late.filter((l) => l.owner === 'Unassigned').length;
      const f = feeByCertainty(all), de = Math.max(1, new Date().getDate()), pcd = Math.round((all.length / de / counsellors.length) * 10) / 10, cap = Math.round(pcd * 30 * counsellors.length);
      const pcp = Math.max(1, Math.round(all.length / counsellors.length)), need = Math.max(1, Math.ceil(state.scenarioVolume / pcp));
      const ms = [
        { label: 'Total pipeline', value: String(all.length), comparison: `${c.Admitted} admitted · ${all.length - c.Admitted} active`, trend: 'up', icon: 'users', popup: () => popups.totalPipeline(all) },
        { label: 'Admissions this month', value: `${adm.length} / ${ADMISSIONS_TARGET_CENTRE}`, comparison: `${Math.max(0, ADMISSIONS_TARGET_CENTRE - adm.length)} remaining`, trend: 'good', icon: 'checkCircle', popup: () => popups.admissions(all) },
        { label: 'Conversion rate', value: `${conv}%`, comparison: `${adm.length} of ${all.length} leads admitted`, trend: 'up', icon: 'barChart', popup: () => popups.conversion(all) },
        { label: 'Fee potential', value: fmtCompact(f.confirmed + f.probable), comparison: `Confirmed ${fmtCompact(f.confirmed)} · probable ${fmtCompact(f.probable)}`, trend: 'up', icon: 'activity', popup: () => popups.fee(all) },
      ];
      return `<div class="page-header"><div><div class="eyebrow">Manager overview</div><h1>${greeting()}, Nikhil.</h1><p>Every metric below is calculated live from the 124-lead seed dataset and audit log.</p></div><div class="page-actions"><button class="secondary-button" data-nav="audit">${ic('eye', 16)} Review security</button></div></div>
        <div class="metric-grid">${ms.map(metricCard).join('')}</div>
        <div class="dashboard-grid manager-dashboard-grid">
          <div class="panel performance-panel"><div class="panel-heading"><div><h2>Centre funnel</h2><p>${all.length} total pipeline · ${adm.length} admissions</p></div><button class="quiet-button" data-nav="pipeline">Open pipeline ${ic('chevronRight', 15)}</button></div>${renderFunnel(stages.map((s) => c[s]), all, true)}</div>
          <div class="panel channel-panel"><div class="panel-heading"><div><h2>Admissions by channel</h2><p>${adm.length} admitted students · hover a slice for count & %</p></div></div>${renderPie(propChannelStats(adm), 'admissions', adm.length)}</div>
          <div class="panel workload-panel"><div class="panel-heading"><div><h2>Counsellor workload</h2><p>4 real counsellors · ${aLate} late (+${uLate} unassigned)</p></div></div>
            ${workloadRows(all).map((r) => `<button class="workload-row" style="width:100%;border:0;background:transparent;text-align:left" data-open-popup="${regP(() => popups.workload(all, r.name))}"><span class="avatar avatar-coral">${initials(r.name)}</span><span><strong>${esc(r.name)}</strong><small>${r.owned} leads · ${r.missed} missed follow-ups · ${r.avg}m avg</small></span><span class="${r.late ? 'warning-text' : 'success-text'}">${r.late} late</span></button>`).join('')}
          </div>
          <div class="panel security-panel"><div class="panel-heading"><div><h2>Security status</h2><p>Synced directly with the Audit log</p></div></div>
            <div class="security-stats">
              <button data-nav="audit"><strong>${String(revToday(state.audit).length).padStart(2, '0')}</strong><span>Sensitive data opened</span></button>
              <button data-nav="audit"><strong class="${flaggedEvents(state.audit).length ? 'warning-text' : 'success-text'}">${String(flaggedEvents(state.audit).length).padStart(2, '0')}</strong><span>Suspicious activity</span></button>
              <button data-nav="audit"><strong>${viewsToday(state.audit).length}</strong><span>Student views today</span></button>
            </div>
            <div class="privacy-note">${ic('shieldCheck', 15)}<span>Single source of truth — counts match the Audit log 1:1.</span></div>
          </div>
          <div class="panel capacity-panel"><div class="panel-heading"><div><h2>Capacity planning</h2><p>Based on ${all.length} real leads and the 4 real counsellors</p></div></div>
            <div class="capacity-grid"><div><span>Leads in pipeline</span><strong>${all.length}</strong></div><div><span>Counsellors</span><strong>4</strong></div><div><span>Avg load / counsellor</span><strong>${Math.round(all.length / 4)}</strong></div><div><span>Actual pace / day</span><strong class="${pcd <= 2 ? 'success-text' : ''}">${pcd}/day</strong></div></div>
            <p class="capacity-sentence">At this pace (${pcd} leads/day each), the 4 counsellors can handle about <strong>${cap}</strong> leads a month — compared with ${all.length} currently in the pipeline (${cap >= all.length ? 'on track' : 'above pace'}).</p>
            <div class="scenario-box"><div class="scenario-label">What-if scenario — drag to test a different monthly volume. Does not change real data.</div><input id="scenario-slider" type="range" min="40" max="360" step="10" value="${state.scenarioVolume}" /><div class="scenario-readout"><strong id="sc-vol">${state.scenarioVolume} leads / month</strong><span id="sc-det">~${need} counsellors at current load (${pcp}/counsellor)</span></div></div>
          </div>
        </div>
        <div class="manager-followup-strip"><span>${ic('alert', 16)}<strong>Attention needed:</strong> ${late.length} total late responses (${aLate} across counsellors + ${uLate} unassigned exceptions).</span><button data-open-popup="${regP(() => popups.late(all))}">Review leads ${ic('chevronRight', 14)}</button></div>`;
    }

    const c = stageCountsOf(all), un = all.filter((l) => l.owner === 'Unassigned'), late = lateResponses(all), avgFR = avgResponse(all);
    const ms = [
      { label: 'Active leads', value: String(all.length), comparison: 'Across all 4 stages', trend: 'up', icon: 'users', popup: () => popups.totalPipeline(all) },
      { label: 'Unassigned exceptions', value: String(un.length).padStart(2, '0'), comparison: 'Enquiry & early Counselling only', trend: un.length ? 'down' : 'good', icon: 'inbox', popup: () => popups.unassigned(all) },
      { label: 'First response', value: `${avgFR}m`, comparison: `${avgFR <= 30 ? 'Within' : 'Over'} the 30-min target`, trend: avgFR <= 30 ? 'good' : 'down', icon: 'clock', popup: () => popups.late(all) },
      { label: 'Late responses', value: String(late.length).padStart(2, '0'), comparison: `${late.filter((l) => l.owner === 'Unassigned').length} unassigned · ${late.filter((l) => l.owner !== 'Unassigned').length} assigned`, trend: late.length ? 'down' : 'good', icon: 'alert', popup: () => popups.late(all) },
    ];
    return `<div class="page-header"><div><div class="eyebrow">Team lead overview</div><h1>${greeting()}, Riya.</h1><p>Auto-assign routes new leads automatically; review exceptions and SLA health here.</p></div><div class="page-actions"><button class="primary-button" data-open-popup="${regP(() => popups.unassigned(all))}">${ic('userCheck', 16)} Review ${un.length} exceptions</button></div></div>
      <div class="metric-grid">${ms.map(metricCard).join('')}</div>
      <div class="dashboard-grid">
        <div class="panel performance-panel"><div class="panel-heading"><div><h2>Funnel health</h2><p>Current centre funnel · ${all.length} total leads</p></div><button class="quiet-button" data-nav="pipeline">Open pipeline ${ic('chevronRight', 15)}</button></div>${renderFunnel(stages.map((s) => c[s]), all)}</div>
        <div class="panel channel-panel"><div class="panel-heading"><div><h2>Channel mix</h2><p>${all.length} leads in pipeline</p></div></div>${renderPie(propChannelStats(all), 'leads', all.length)}</div>
        <div class="panel team-pulse-panel"><div class="panel-heading"><div><h2>Team pulse</h2><p>Ownership and late responses (exact seed counts)</p></div></div>
          <div class="pulse-list">${workloadRows(all).map((r, i) => `<button class="workload-row" style="width:100%;border:0;background:transparent;text-align:left" data-open-popup="${regP(() => popups.workload(all, r.name))}"><span class="avatar avatar-${i % 2 === 0 ? 'coral' : 'blue'}">${initials(r.name)}</span><span><strong>${esc(r.name)}</strong><small>${r.owned} leads · ${r.avg}m avg</small></span><span class="${r.late ? 'warning-text' : 'success-text'}">${r.late} late</span></button>`).join('')}</div>
        </div>
        <div class="panel allocation-panel"><span class="allocation-icon">${ic('userCheck', 18)}</span><div><strong>Auto-assign exceptions</strong><p>${un.length} leads stayed unassigned and need review before hitting the 30-minute SLA.</p></div><button class="secondary-button" data-nav="leads">Open queue ${ic('chevronRight', 14)}</button></div>
      </div>`;
  }

  function renderLeads() {
    const isC = state.session.role === 'Counsellor', base = visibleBase(), filtered = filteredList();
    const ps = 9, tp = Math.max(1, Math.ceil(filtered.length / ps)); if (state.page > tp) state.page = tp;
    const paged = filtered.slice((state.page - 1) * ps, state.page * ps);
    const f = state.filters;
    const tags = [f.owner !== 'All' ? { k: 'owner', l: f.owner } : null, f.source !== 'All' ? { k: 'source', l: f.source } : null, f.stage !== 'All' ? { k: 'stage', l: f.stage } : null, f.score !== 'All' ? { k: 'score', l: `Score ${f.score}` } : null, f.today ? { k: 'today', l: "Today's follow-ups" } : null].filter(Boolean);
    const un = base.filter((l) => l.owner === 'Unassigned').length, unt = base.filter((l) => l.untouched);
    const ms = isC
      ? [
          { label: "Today's follow-ups", value: String(base.filter((l) => l.stage !== 'Admitted' && l.nextFollowUp.startsWith('Today')).length).padStart(2, '0'), comparison: 'Sorted by due time', trend: 'neutral', icon: 'clock', popup: () => popups.cFollowUps(base) },
          { label: 'Overdue follow-ups', value: String(base.filter((l) => l.overdue && l.stage !== 'Admitted').length).padStart(2, '0'), comparison: 'Most late first', trend: 'down', icon: 'alert', popup: () => popups.cOverdue(base) },
          { label: 'Applications due this week', value: String(appsDueThisWeek(base).length).padStart(2, '0'), comparison: 'With missing documents', trend: 'neutral', icon: 'fileText', popup: () => popups.cAppsDue(base) },
          { label: 'My first response', value: `${avgResponse(base)}m`, comparison: 'Target 30m · slowest first', trend: avgResponse(base) <= 30 ? 'good' : 'down', icon: 'phone', popup: () => popups.cSla(base) },
        ]
      : [
          { label: 'Total leads', value: String(base.length), comparison: `${filtered.length} matching filter`, trend: 'up', icon: 'users', popup: () => popups.totalPipeline(base) },
          { label: 'Unassigned', value: String(un).padStart(2, '0'), comparison: 'Exceptions only', trend: un ? 'down' : 'good', icon: 'inbox', popup: () => popups.unassigned(base) },
          { label: 'Late responses', value: String(lateResponses(base).length).padStart(2, '0'), comparison: 'Over 30m from arrival', trend: 'down', icon: 'clock', popup: () => popups.late(base) },
          { label: 'Moved ahead', value: String(movedAheadLeads(base).length).padStart(2, '0'), comparison: 'With stage from → to & date', trend: 'good', icon: 'checkCircle', popup: () => popups.moved(base) },
        ];
    const sp = Math.max(1, Math.min(state.page - 2, tp - 4)), pNums = Array.from({ length: Math.min(tp, 5) }, (_, i) => sp + i);
    return `<div class="page-header"><div><div class="eyebrow">Admissions workspace</div><h1>${isC ? 'My leads' : 'Leads workspace'}</h1><p>${isC ? 'Your assigned leads only. Call and message actions never expose raw phone numbers.' : 'New leads auto-assign on arrival (lightest workload). Response timer starts on arrival.'}</p></div>
      ${!isC ? `<div class="page-actions"><button class="secondary-button" data-open-popup="${regP(() => popups.unassigned(base))}">${ic('userCheck', 15)} Exceptions (${un})</button><button class="primary-button" id="auto-assign-btn"${un === 0 ? ' disabled' : ''}>Auto-assign (${un})</button></div>` : ''}
    </div>
    <div class="metric-grid lead-metrics">${ms.map(metricCard).join('')}</div>
    ${isC && unt.length ? `<button class="untouched-banner" data-open-popup="${regP(() => popups.untouched(base))}">${ic('alert', 16)}<span><strong>${unt.length} new leads nobody has touched.</strong> Click to open the list (oldest waiting first).</span>${ic('chevronRight', 15)}</button>` : ''}
    <div class="panel leads-panel">
      <div class="table-toolbar">
        <div class="search-shell">${ic('search', 15)}<input id="lead-search" value="${esc(state.search)}" placeholder="Search by student, ID, or programme…" /></div>
        <div class="toolbar-filters">
          <button class="filter-button ${state.showFilters || tags.length ? 'active' : ''}" id="toggle-filters">${ic('filter', 14)} Filters${tags.length ? ` <span class="filter-count">${tags.length}</span>` : ''}</button>
          <select id="q-stage"><option value="All"${f.stage === 'All' ? ' selected' : ''}>All stages</option>${stages.map((s) => `<option value="${s}"${f.stage === s ? ' selected' : ''}>${s}</option>`).join('')}</select>
          ${(tags.length || state.search) ? `<button class="clear-filter" id="clear-filters">Clear</button>` : ''}
        </div>
      </div>
      ${state.showFilters ? `<div class="filter-panel">
        ${!isC ? `<label>Owner<select id="f-owner"><option value="All">All owners</option><option value="Unassigned"${f.owner === 'Unassigned' ? ' selected' : ''}>Unassigned</option>${counsellors.map((n) => `<option value="${esc(n)}"${f.owner === n ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : ''}
        <label>Source<select id="f-source"><option value="All">All sources</option>${leadSources.map((s) => `<option value="${s}"${f.source === s ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
        <label>Score range<select id="f-score"><option value="All">All scores</option><option value="85–100"${f.score === '85–100' ? ' selected' : ''}>85–100 (Hot)</option><option value="70–84"${f.score === '70–84' ? ' selected' : ''}>70–84 (Warm)</option><option value="0–69"${f.score === '0–69' ? ' selected' : ''}>0–69 (Cool)</option></select></label>
        <label class="check-filter"><input id="f-today" type="checkbox"${f.today ? ' checked' : ''} /> Today’s follow-ups only</label>
      </div>` : ''}
      ${tags.length ? `<div class="active-filter-tags">${tags.map((t) => `<span>${esc(t.l)}<button data-clear-tag="${t.k}">${ic('x', 11)}</button></span>`).join('')}</div>` : ''}
      <div class="table-scroll"><table>
        <thead><tr><th>Student</th><th>Source</th><th>Stage</th>${isC ? '<th>Last interaction</th>' : '<th>Owner</th>'}<th>Response</th><th>Score</th><th>Next follow-up</th><th>${isC ? 'Actions' : ''}</th></tr></thead>
        <tbody>${paged.map((l) => {
          const m = stageMeta[l.stage], rc = l.responseMinutes > 30 ? 'warning-text' : l.responseMinutes <= 20 ? 'success-text' : '';
          return `<tr data-open-student="${l.id}">
            <td><div class="table-student"><span class="avatar avatar-blue">${l.initials}</span><span><strong>${esc(l.name)}</strong><small>${l.id} · ${esc(l.program)}</small></span></div></td>
            <td><span class="source-cell">${ic(sourceIcon[l.source], 13)}${l.source}</span></td>
            <td><span class="stage-pill" style="color:${m.color};background:${m.tint}">${l.stage}</span></td>
            ${isC ? `<td class="last-activity">${esc(l.lastInteraction)}</td>` : `<td data-stop-prop="1"><div class="owner-cell" style="position:relative">${l.owner === 'Unassigned' ? `<span class="unassigned-dot">?</span><span class="warning-text">Unassigned</span><button class="assign-button" data-lead-assign="${l.id}">Assign</button>${state.leadPickerFor === l.id ? renderPicker(base, l.id, 'leads') : ''}` : `<span class="mini-avatar">${initials(l.owner)}</span><span>${esc(l.owner)}</span>`}</div></td>`}
            <td><strong class="${rc}">${l.responseMinutes}m</strong></td>
            <td><span class="numeric-score"><span class="score-ring ${scoreTone(l.score)}"></span>${l.score}</span></td>
            <td class="${l.overdue ? 'late-followup' : ''}">${l.overdue ? `Overdue (${l.daysLate}d)` : esc(l.nextFollowUp)}</td>
            <td data-stop-prop="1">${isC ? `<div class="row-actions"><button class="row-action call" data-call="${l.id}">${ic('phone', 11)} Call</button><button class="row-action message" data-msg="${l.id}">${ic('message', 11)} Message</button></div>` : `<div class="row-actions"><button class="icon-button" data-open-student="${l.id}">${ic('chevronRight', 15)}</button></div>`}</td>
          </tr>`;
        }).join('')}</tbody>
      </table></div>
      <div class="table-footer"><span>Showing ${paged.length} of ${filtered.length} leads · Page ${state.page} of ${tp}</span><div>
        <button class="pagination-button" data-page="${state.page - 1}"${state.page === 1 ? ' disabled' : ''}>${ic('chevronLeft', 14)}</button>
        ${pNums.map((n) => `<button class="pagination-button ${state.page === n ? 'active' : ''}" data-page="${n}">${n}</button>`).join('')}
        <button class="pagination-button" data-page="${state.page + 1}"${state.page === tp ? ' disabled' : ''}>${ic('chevronRight', 14)}</button>
      </div></div>
    </div>
    <div class="privacy-strip">${ic('shieldCheck', 17)}<span><strong>Server access gate active.</strong> Every record open and contact reveal is written to the audit trail. Contact details stay masked by default.</span></div>`;
  }

  function renderPipeline() {
    const isC = state.session.role === 'Counsellor', isM = state.session.role === 'Manager';
    const visible = (isC ? state.leads.filter((l) => l.owner === state.session.name) : state.leads).filter((l) => state.pipelineOwner === 'All' || l.owner === state.pipelineOwner);
    const c = stageCountsOf(visible), f = feeByCertainty(visible), risk = atRisk(visible).length, conv = visible.length ? Math.round((c.Admitted / visible.length) * 1000) / 10 : 0;
    const steps = stageConversionSteps(visible), maxS = Math.max(1, ...stages.map((s) => c[s]));
    const tbl = visible.filter((l) => state.pipelineStageChip === 'All' || l.stage === state.pipelineStageChip).sort((a, b) => b.stuckDays - a.stuckDays);
    const admitAvg = avgDaysToAdmit(visible), feeCr = Math.round(((f.confirmed + f.probable) / 1e7) * 100) / 100;
    const lmFee = monthlyHistory.revenueCr.thisYear[10], lyFee = monthlyHistory.revenueCr.lastYear[11];
    const lmDta = monthlyHistory.daysToAdmit.thisYear[10], lyDta = monthlyHistory.daysToAdmit.lastYear[11];
    const lmConv = monthlyHistory.conversion.thisYear[10], lyConv = monthlyHistory.conversion.lastYear[11];
    const lmRisk = monthlyHistory.atRisk.thisYear[10], lyRisk = monthlyHistory.atRisk.lastYear[11];
    const feeOk = feeCr >= lmFee, dtaOk = admitAvg <= lmDta, convOk = conv >= lmConv, riskOk = risk <= lmRisk;
    return `<div class="page-header"><div><div class="eyebrow">Admissions funnel</div><h1>${isC ? 'My pipeline' : 'Counselling pipeline'}</h1><p>${isC ? 'Your assigned leads only. Drag cards between stages.' : 'Drag cards between stages or switch to table view. No Add lead button — new leads auto-allocate from Leads.'}</p></div></div>
      <div class="pipeline-kpi-strip ${isM ? 'four-col' : 'three-col'}">
        ${isM ? `<button class="pipeline-kpi" data-open-popup="${regP(() => popups.fee(visible))}"><span>Potential fee revenue</span><strong class="${feeOk ? 'success-text' : 'warning-text'}">${fmtCompact(f.confirmed + f.probable)}</strong><small class="${feeOk ? 'success-text' : 'warning-text'}">${c.Admitted + c.Applied} students · vs ₹${lmFee}Cr LM / ₹${lyFee}Cr LY</small></button>` : ''}
        <button class="pipeline-kpi" data-open-popup="${regP(() => (isC ? popups.cpDta(visible) : popups.daysToAdmit(visible)))}"><span>Avg. time to admit</span><strong class="${dtaOk ? 'success-text' : 'warning-text'}">${admitAvg}d</strong><small class="${dtaOk ? 'success-text' : 'warning-text'}">vs ${lmDta}d LM · ${lyDta}d LY</small></button>
        <button class="pipeline-kpi" data-open-popup="${regP(() => (isC ? popups.cpConv(visible) : popups.conversion(visible)))}"><span>${isC ? 'My conversion' : 'Conversion rate'}</span><strong class="${convOk ? 'success-text' : 'warning-text'}">${conv}%</strong><small class="${convOk ? 'success-text' : 'warning-text'}">${c.Admitted}/${visible.length} · vs ${lmConv}% LM · ${lyConv}% LY</small></button>
        <button class="pipeline-kpi" data-open-popup="${regP(() => (isC ? popups.cpRisk(visible) : popups.atRisk(visible)))}"><span>At-risk leads</span><strong class="${riskOk ? 'success-text' : 'warning-text'}">${risk}</strong><small class="${riskOk ? 'success-text' : 'warning-text'}">vs ${lmRisk} LM · ${lyRisk} LY</small></button>
      </div>
      <div class="panel pipeline-card-shell">
        <div class="pipeline-shell-head"><div><h2>${isC ? 'Stage breakdown' : 'Centre pipeline board'}</h2><p>Horizontal funnel widths reflect real lead counts; conversion percentages sit between stages.</p></div>
          <div class="view-toggle"><button class="${state.pipelineMode === 'board' ? 'active' : ''}" data-pmode="board">Board</button><button class="${state.pipelineMode === 'table' ? 'active' : ''}" data-pmode="table">Table</button></div>
        </div>
        ${!isC ? `<div class="owner-pills"><button class="pill-btn ${state.pipelineOwner === 'All' ? 'active' : ''}" data-powner="All">All (${state.leads.length})</button>${counsellors.map((n) => `<button class="pill-btn ${state.pipelineOwner === n ? 'active' : ''}" data-powner="${esc(n)}">${n.split(' ')[0]} (${state.leads.filter((l) => l.owner === n).length})</button>`).join('')}</div>` : ''}
        <div class="h-funnel">${stages.map((s, i) => { const m = stageMeta[s], sc = i > 0 ? steps[i - 1] : null; return `<div class="h-funnel-seg" style="flex-grow:${Math.max(0.45, c[s] / maxS)}">${sc ? `<span class="h-funnel-conv ${sc.drop ? 'warning-text' : ''}">→ ${sc.pct}%</span>` : ''}<button class="h-funnel-bar" style="background:${m.tint};color:${m.color};border-color:${m.color}" data-pchip="${s}"><strong>${s}</strong><span>${c[s]}</span></button></div>`; }).join('')}</div>
        ${state.pipelineMode === 'table' ? `
          <div class="stage-chips">${['All', ...stages].map((s) => `<button class="pill-btn ${state.pipelineStageChip === s ? 'active' : ''}" data-pchip="${s}">${s} (${s === 'All' ? visible.length : c[s]})</button>`).join('')}</div>
          <div class="table-scroll"><table><thead><tr><th>Student</th><th>Programme</th>${!isC ? '<th>Counsellor</th>' : ''}<th>Stage</th><th>Days in stage</th><th>Next follow-up</th>${!isC ? '<th></th>' : ''}</tr></thead><tbody>
            ${tbl.map((l) => { const m = stageMeta[l.stage]; return `<tr data-open-student="${l.id}"><td><strong>${esc(l.name)}</strong> <small style="color:#9aa6a7">${l.id}</small></td><td>${esc(l.program)}</td>${!isC ? `<td>${esc(l.owner)}</td>` : ''}<td><span class="stage-pill" style="color:${m.color};background:${m.tint}">${l.stage}</span></td><td class="${l.stage !== 'Admitted' && l.stuckDays >= 4 ? 'warning-text' : ''}"><strong>${l.stage === 'Admitted' ? '—' : `${l.stuckDays}d`}</strong></td><td>Follow-up: ${esc(l.nextFollowUp)}</td>${!isC ? `<td data-stop-prop="1" style="position:relative"><button class="assign-button" data-passign="${l.id}">${l.owner === 'Unassigned' ? 'Assign' : 'Reassign'}</button>${state.pipelinePickerFor === l.id ? renderPicker(state.leads, l.id, 'pipeline') : ''}</td>` : ''}</tr>`; }).join('')}
          </tbody></table></div>` : `
          <div class="pipeline-board">${stages.map((s, sIdx) => {
            const col = visible.filter((l) => l.stage === s).sort((a, b) => b.stuckDays - a.stuckDays), m = stageMeta[s], next = stages[sIdx + 1];
            return `<div class="pipeline-column" data-drop-stage="${s}"><div class="column-heading"><div><span class="column-color" style="background:${m.color}"></span><h2>${s}</h2></div><span class="column-count">${col.length}</span></div><p class="column-description">${m.description}</p><div class="column-cards">
              ${col.slice(0, 12).map((l) => `<div class="pipeline-card" draggable="true" data-drag-lead="${l.id}" data-open-student="${l.id}">
                <div class="pipeline-card-top">${l.stage !== 'Admitted' && l.stuckDays >= 4 ? `<span class="stuck-mark">${ic('clock', 10)} ${l.stuckDays}d in stage</span>` : `<span class="stage-pill" style="color:${m.color};background:${m.tint}">${l.stage === 'Admitted' ? 'Admitted' : `${l.stuckDays}d in stage`}</span>`}<button class="icon-button card-more" data-open-student="${l.id}">${ic('more', 14)}</button></div>
                <strong>${esc(l.name)}</strong><span class="pipeline-program">${esc(l.program)}</span>
                <div class="pipeline-card-meta"><span>${ic(sourceIcon[l.source], 11)} ${l.source}</span><span class="numeric-score"><span class="score-ring ${scoreTone(l.score)}"></span>${l.score}</span></div>
                <div class="pipeline-followup-label">Follow-up: ${esc(l.nextFollowUp)}</div>
                <div class="pipeline-card-footer" style="position:relative">${!isC ? `<span class="${l.owner === 'Unassigned' ? 'unassigned-dot' : 'mini-avatar'}">${l.owner === 'Unassigned' ? '?' : initials(l.owner)}</span><span>${esc(l.owner)}</span><button class="assign-button card-assign" data-passign="${l.id}">${l.owner === 'Unassigned' ? 'Assign' : 'Reassign'}</button>${state.pipelinePickerFor === l.id ? renderPicker(state.leads, l.id, 'pipeline') : ''}` : `<span>Stage progress</span>`}${next ? `<button class="move-button" data-move-lead="${l.id}" data-move-stage="${next}">${ic('chevronRight', 13)}</button>` : ''}</div>
              </div>`).join('')}
              ${col.length > 12 ? `<div class="popup-more">+${col.length - 12} more in ${s}</div>` : ''}
            </div></div>`;
          }).join('')}</div>`}
      </div>`;
  }

  function renderStudent() {
    const l = state.leads.find((x) => x.id === state.selectedLeadId); if (!l) return renderLeads();
    const m = stageMeta[l.stage], isRev = Boolean(state.revealed[l.id]);
    return `<div class="student-breadcrumb"><button class="back-button" data-nav="leads">${ic('chevronLeft', 14)} Leads</button>${ic('chevronRight', 13)}<span>${l.id}</span></div>
      <div class="student-heading"><div class="student-identity"><div class="student-avatar">${l.initials}</div><div><div class="eyebrow">Student record · ${l.id}</div><h1>${esc(l.name)}</h1><p><span class="stage-pill" style="color:${m.color};background:${m.tint}">${l.stage}</span><span>·</span>${esc(l.program)}<span>·</span>Owner: ${esc(l.owner)}</p></div></div>
        <div class="student-actions"><button class="secondary-button" data-msg="${l.id}">${ic('message', 15)} Message</button><button class="primary-button" data-call="${l.id}">${ic('phone', 15)} Call</button></div>
      </div>
      <div class="student-layout">
        <div class="panel timeline-panel"><div class="panel-heading timeline-heading"><div><h2>Interaction timeline</h2><p>All omnichannel touchpoints with ${esc(l.name)}</p></div></div>
          <div class="timeline-list">${state.timeline.map((ev) => { const st = timelineByChannel[ev.channel] || { color: '#55726f', bg: '#eef7f5' }; return `<div class="timeline-row"><span class="timeline-line"></span><span class="timeline-icon" style="color:${st.color};background:${st.bg}">${ic(chanIcon[ev.channel] || 'message', 15)}</span><div class="timeline-content"><div class="timeline-top"><div><strong>${esc(ev.title)}</strong><span class="timeline-channel" style="color:${st.color};background:${st.bg}">${ev.channel}</span></div><span class="timeline-time">${esc(ev.timestamp)}</span></div><p>${esc(ev.detail)}</p><div class="timeline-bottom"><span class="timeline-person"><span class="mini-avatar">${initials(ev.person)}</span>${esc(ev.person)}</span><span class="outcome-pill">${ic('checkCircle', 11)} ${esc(ev.outcome)}</span></div></div></div>`; }).join('')}</div>
        </div>
        <aside class="student-sidebar">
          <div class="panel contact-panel"><div class="panel-heading"><div><h2>Protected contact</h2><p>Masked by default</p></div></div>
            <div class="contact-field"><div class="contact-label">${ic('phone', 12)} Phone number</div><div class="masked-value"><strong>${isRev ? esc(l.phone) : esc(maskPhone(l.phone))}</strong>${isRev ? `<span class="revealed-label">${ic('checkCircle', 12)} Revealed</span>` : `<button id="open-reveal-btn">${ic('eye', 12)} Reveal</button>`}</div></div>
            <div class="contact-field"><div class="contact-label">${ic('mail', 12)} Email address</div><strong>${isRev ? esc(l.email) : esc(maskEmail(l.email))}</strong></div>
            <div class="privacy-note">${ic('lock', 14)}<span>Revealing contact requires your password and written reason, permanently logged.</span></div>
          </div>
          <div class="panel details-panel"><div class="panel-heading"><div><h2>Lead details</h2><p>Admissions snapshot</p></div></div>
            <div class="detail-row"><span>Programme</span><strong>${esc(l.program)}</strong></div><div class="detail-row"><span>Source</span><strong>${l.source}</strong></div><div class="detail-row"><span>Lead score</span><strong>${l.score} / 100</strong></div><div class="detail-row"><span>First response</span><strong class="${l.responseMinutes > 30 ? 'warning-text' : 'success-text'}">${l.responseMinutes} min</strong></div><div class="detail-row"><span>Next follow-up</span><strong>${esc(l.nextFollowUp)}</strong></div><div class="detail-row"><span>Days in stage</span><strong>${l.stage === 'Admitted' ? '—' : `${l.stuckDays} days`}</strong></div><div class="detail-row"><span>Fee potential</span><strong>${fmtINR(l.revenue)}</strong></div>
          </div>
          <div class="panel consent-panel"><span class="consent-icon">${ic('shieldCheck', 15)}</span><div><strong>DPDP consent verified</strong><p>Opted into WhatsApp and call updates for 2027 cycle.</p></div></div>
        </aside>
      </div>`;
  }

  function renderAudit() {
    const isC = state.session.role === 'Counsellor';
    const scoped = isC ? state.audit.filter((e) => e.user === state.session.name && ((e.action === 'Viewed' && e.target.startsWith('Lead ')) || e.action === 'Revealed')) : state.audit;
    const sot = startOfToday(), revs = revToday(scoped), revY = revYest(scoped).length, vt = viewsToday(scoped), fAll = flaggedEvents(scoped), fToday = fAll.filter((e) => e.createdAt >= sot);
    const perC = counsellors.map((n) => { const m = scoped.filter((e) => e.user === n && e.createdAt >= sot); return { n, op: m.filter((e) => e.action === 'Viewed' && e.target.startsWith('Lead ')).length, as: m.filter((e) => e.action === 'Allocated').length, mv: m.filter((e) => e.action === 'Moved').length, rv: m.filter((e) => e.action === 'Revealed').length }; });
    const busiest = [...perC].sort((a, b) => (b.op + b.as + b.mv) - (a.op + a.as + a.mv))[0], topRev = [...perC].sort((a, b) => b.rv - a.rv)[0];
    const af = state.auditFilter;
    const vis = scoped.filter((e) => (af.action === 'All' || e.action === af.action) && (isC || af.person === 'All' || e.user === af.person) && (af.range === 'All' || (af.range === 'Today' ? e.createdAt >= sot : e.createdAt >= Date.now() - 7 * DAY))).sort((a, b) => b.createdAt - a.createdAt);
    const aIc = (a) => (a === 'Revealed' ? 'eye' : a === 'Allocated' ? 'userCheck' : 'shieldCheck');
    const targetCell = (e) => (e.leadId ? `<button class="quiet-button" data-open-student="${e.leadId}">${esc(e.leadName ? `${e.leadName} (${e.leadId})` : e.target)}</button>` : esc(e.target));

    if (isC) {
      return `<div class="page-header"><div><div class="eyebrow">My activity</div><h1>Audit log</h1><p>Your own student record opens and contact reveals only.</p></div><div class="page-actions"><div class="retention-label">${ic('lock', 13)} Retained for ${RETENTION_DAYS} days</div></div></div>
        <div class="panel audit-panel"><div class="audit-toolbar"><div><h2>Activity history</h2><p>Only student opens and reveals appear here, with full date and time.</p></div>
          <div class="audit-filters"><select id="af-range"><option value="All"${af.range === 'All' ? ' selected' : ''}>All dates</option><option value="Today"${af.range === 'Today' ? ' selected' : ''}>Today</option><option value="7 days"${af.range === '7 days' ? ' selected' : ''}>Last 7 days</option></select><select id="af-action"><option value="All"${af.action === 'All' ? ' selected' : ''}>All events</option><option value="Viewed"${af.action === 'Viewed' ? ' selected' : ''}>Views</option><option value="Revealed"${af.action === 'Revealed' ? ' selected' : ''}>Reveals</option></select></div></div>
          <div class="table-scroll"><div class="audit-table three-col"><div class="audit-table-head"><span>Event</span><span>Student</span><span>Date & time</span></div>
            ${vis.map((e) => `<div class="audit-row"><span><span class="audit-action-icon ${e.action.toLowerCase()}">${ic(aIc(e.action), 15)}</span><span class="audit-event-copy"><strong>${e.action}${e.sensitive ? ' · sensitive' : ''}</strong><small>${esc(e.detail)}</small></span></span><span class="audit-target">${targetCell(e)}</span><span class="audit-time">${esc(e.timestamp)}</span></div>`).join('')}
          </div></div></div>
        <div class="privacy-strip">${ic('lock', 17)}<span><strong>Audit integrity.</strong> Reveals always include your written reason, retained for ${RETENTION_DAYS} days.</span></div>`;
    }
    const ok = fToday.length === 0, spark = [...monthlyHistory.reveals7d.slice(0, 6), revs.length];
    return `<div class="page-header"><div><div class="eyebrow">Governance</div><h1>Audit log</h1><p>Every student view, reveal, allocation, and stage change across the workspace.</p></div>
      <div class="page-actions"><div class="audit-header-badges"><div class="retention-label">${ic('lock', 13)} Retained for ${RETENTION_DAYS} days</div><div class="audit-status"><span class="pulse-dot"></span> Recording all activity</div></div></div></div>
      <div class="metric-grid audit-metrics">
        <button class="metric-card" data-open-popup="${regP(() => ({ title: ok ? "Today's status" : 'Items needing review', description: ok ? 'All normal' : `${fToday.length} flagged events`, auditItems: fToday }))}"><div class="metric-card-top"><span>Today’s Status</span><span class="metric-icon ${ok ? 'good' : 'down'}">${ic('shieldCheck', 16)}</span></div><strong class="${ok ? 'success-text' : 'warning-text'}">${ok ? 'All normal' : `${fToday.length} need review`}</strong><small>${esc(ok ? 'No flagged events' : (fAll[0] && fAll[0].flaggedReason) || 'Review items')}</small></button>
        <button class="metric-card" data-open-popup="${regP(() => ({ title: 'Sensitive Data Opened', description: `${revs.length} reveals today · ${vt.length} student views today`, chart: { kind: 'bar', labels: ['6d', '5d', '4d', '3d', '2d', 'Yest', 'Today'], values: spark, color: '#bf6d4d' }, auditItems: revs }))}"><div class="metric-card-top"><span>Sensitive Data Opened</span><span class="metric-icon ${revs.length > revY ? 'down' : 'good'}">${ic('eye', 16)}</span></div><div class="metric-spark-row"><strong>${revs.length}</strong>${sparkline(spark)}</div><small class="${revs.length > revY ? 'warning-text' : 'success-text'}">${revs.length > revY ? 'Up' : revs.length < revY ? 'Down' : 'Flat'} vs yesterday (${revY})</small></button>
        <button class="metric-card" data-open-popup="${regP(() => ({ title: 'Counsellor Activity', description: `Top revealer: ${topRev.n} (${topRev.rv} reveals)`, breakdowns: [{ heading: 'Per counsellor today', rows: perC.map((r) => ({ label: r.n, value: `${r.op} opened · ${r.as} assigned · ${r.mv} moved · ${r.rv} reveals` })) }], auditItems: scoped.filter((e) => e.user === topRev.n && e.action === 'Revealed') }))}"><div class="metric-card-top"><span>Counsellor Activity</span><span class="metric-icon">${ic('userCheck', 16)}</span></div><strong>${esc(busiest.n)}</strong><small>${busiest.op + busiest.as + busiest.mv} actions · Top revealer: ${topRev.n.split(' ')[0]} (${topRev.rv})</small></button>
        <button class="metric-card" data-open-popup="${regP(() => ({ title: 'Suspicious Activity', description: 'Night logins, bulk reveals, unregistered devices', auditItems: fAll }))}"><div class="metric-card-top"><span>Suspicious Activity</span><span class="metric-icon ${fAll.length ? 'down' : 'good'}">${ic('shieldAlert', 16)}</span></div><strong class="${fAll.length ? 'warning-text' : 'success-text'}">${fAll.length}</strong><small>${esc(fAll[0] ? `${fAll[0].user} · ${fAll[0].flaggedReason}` : 'Nothing flagged')}</small></button>
      </div>
      <div class="panel audit-panel"><div class="audit-toolbar"><div><h2>Activity history</h2><p>Full team log showing before and after values. ${vt.length} student views today.</p></div>
        <div class="audit-filters"><select id="af-person"><option value="All">All counsellors</option>${counsellors.map((n) => `<option value="${esc(n)}"${af.person === n ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select><select id="af-range"><option value="All"${af.range === 'All' ? ' selected' : ''}>All dates</option><option value="Today"${af.range === 'Today' ? ' selected' : ''}>Today</option><option value="7 days"${af.range === '7 days' ? ' selected' : ''}>Last 7 days</option></select><select id="af-action"><option value="All"${af.action === 'All' ? ' selected' : ''}>All events</option><option value="Viewed"${af.action === 'Viewed' ? ' selected' : ''}>Views</option><option value="Revealed"${af.action === 'Revealed' ? ' selected' : ''}>Reveals</option><option value="Allocated"${af.action === 'Allocated' ? ' selected' : ''}>Allocations</option><option value="Moved"${af.action === 'Moved' ? ' selected' : ''}>Stage moves</option></select></div></div>
        <div class="table-scroll"><div class="audit-table"><div class="audit-table-head"><span>Event</span><span>Target</span><span>Performed by</span><span>Date & time</span></div>
          ${vis.map((e) => `<div class="audit-row ${e.flagged ? 'flagged-row' : ''}"><span>${e.flagged ? ic('shieldAlert', 13, 'flag-mark') : ''}<span class="audit-action-icon ${e.action.toLowerCase().replace(' ', '')}">${ic(aIc(e.action), 15)}</span><span class="audit-event-copy"><strong>${e.action}${e.sensitive ? ' · sensitive' : ''}</strong><small>${esc(e.detail)}</small>${e.before && e.after ? `<small class="change-note">${esc(e.before)} → ${esc(e.after)}</small>` : ''}</span></span><span class="audit-target">${targetCell(e)}</span><span class="audit-user"><span class="mini-avatar">${initials(e.user)}</span>${esc(e.user)}</span><span class="audit-time">${esc(e.timestamp)}</span></div>`).join('')}
        </div></div></div>
      <div class="privacy-strip">${ic('lock', 17)}<span><strong>Audit integrity.</strong> Reveals always include their written reason, retained for ${RETENTION_DAYS} days.</span></div>`;
  }

  function renderPopup() {
    const cfg = state.popup; if (!cfg) return '';
    const leads = cfg.leads || [], ps = 9, tp = Math.max(1, Math.ceil(leads.length / ps)), paged = leads.slice((state.popupPage - 1) * ps, state.popupPage * ps);
    const lineSvg = (ch) => {
      const w = 500, h = 165, p = { t: 16, r: 16, b: 26, l: 40 }, all = ch.series.flatMap((s) => s.values).concat(ch.target !== undefined ? [ch.target] : []);
      const mn = Math.min(...all), mx = Math.max(...all), sp = mx - mn || 1, x = (i) => p.l + (i / Math.max(1, ch.labels.length - 1)) * (w - p.l - p.r), y = (v) => p.t + (1 - (v - mn) / sp) * (h - p.t - p.b), u = ch.unit || '';
      return `<div class="popup-chart"><svg viewBox="0 0 ${w} ${h}">${ch.target !== undefined ? `<line x1="${p.l}" x2="${w - p.r}" y1="${y(ch.target)}" y2="${y(ch.target)}" stroke="#b35f4c" stroke-dasharray="4 4"/>` : ''}${[0, .5, 1].map((f) => `<text x="${p.l - 7}" y="${y(mx - f * sp) + 3}" text-anchor="end" font-size="8.5" fill="#9ba5a7">${Math.round((mx - f * sp) * 10) / 10}${u}</text>`).join('')}${ch.labels.map((lb, i) => (ch.labels.length <= 8 || i % 2 === 0 || i === ch.labels.length - 1 ? `<text x="${x(i)}" y="${h - 7}" text-anchor="middle" font-size="8.5" fill="#9ba5a7">${lb}</text>` : '')).join('')}${ch.series.map((s, si) => `<polyline fill="none" stroke="${s.color}" stroke-width="2.2" points="${s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/><circle cx="${x(s.values.length - 1)}" cy="${y(s.values[s.values.length - 1])}" r="${si === 0 ? 5 : 4}" fill="${s.color}" stroke="white" stroke-width="2"/>`).join('')}</svg><div class="popup-chart-legend">${ch.series.map((s) => `<span><span class="legend-line" style="background:${s.color}"></span>${esc(s.name)}</span>`).join('')}${ch.target !== undefined ? `<span><span class="legend-line dashed"></span>${esc(ch.targetLabel || `Target ${ch.target}${u}`)}</span>` : ''}</div></div>`;
    };
    const barSvg = (ch) => {
      const mx = Math.max(...ch.values, ...(ch.secondaryValues || []), 1), u = ch.unit || '';
      return `<div class="popup-chart"><div class="bar-chart">${ch.values.map((v, i) => `<div class="bar-col"><span class="bar-value">${ch.secondaryValues ? `${v}/${ch.secondaryValues[i]}` : `${v}${u}`}</span><div class="bar-pair"><div class="bar-fill" style="height:${Math.max(6, (v / mx) * 100)}%;background:${ch.color}"></div>${ch.secondaryValues ? `<div class="bar-fill" style="height:${Math.max(6, (ch.secondaryValues[i] / mx) * 100)}%;background:${ch.secondaryColor || '#2d8874'}"></div>` : ''}</div><span class="bar-label">${esc(ch.labels[i])}</span></div>`).join('')}</div>${ch.primaryLabel ? `<div class="popup-chart-legend"><span><span class="legend-line" style="background:${ch.color}"></span>${esc(ch.primaryLabel)}</span><span><span class="legend-line" style="background:${ch.secondaryColor}"></span>${esc(ch.secondaryLabel)}</span></div>` : ''}</div>`;
    };
    const ctxVal = (l) => {
      const col = cfg.leadColumn;
      if (col === 'stage') return `<span class="stage-pill">${l.stage}</span>`;
      if (col === 'fee') return `<span class="kv-value">${fmtINR(l.revenue)}</span>`;
      if (col === 'late') return `<span class="kv-value ${l.responseMinutes > 30 ? 'warning-text' : 'success-text'}">${l.responseMinutes > 30 ? `+${l.responseMinutes - 30}m late` : `${l.responseMinutes}m`}</span>`;
      if (col === 'wait' || col === 'untouched') return `<span class="kv-value warning-text">${fmtWait(l.waitedMinutes)}</span>`;
      if (col === 'stuck' || col === 'risk') return `<span class="kv-value warning-text">${l.stuckDays}d stuck</span>`;
      if (col === 'daysToAdmit') return `<span class="kv-value success-text">${daysToAdmitOf(l)} days</span>`;
      if (col === 'appDue') return `<span class="kv-value warning-text">${l.applicationDueDays === 0 ? 'Due today' : `In ${l.applicationDueDays}d`}</span>`;
      if (col === 'followup') return `<span class="kv-value ${l.overdue ? 'warning-text' : ''}">${l.overdue ? 'Overdue' : esc(l.nextFollowUp.replace('Today · ', ''))}</span>`;
      if (col === 'overdue') return `<span class="kv-value warning-text">${l.daysLate}d late</span>`;
      if (col === 'moved') return `<span class="stage-pill">${l.stageFrom || 'Enquiry'} → ${l.stage}</span>`;
      return `<span class="kv-value">${l.responseMinutes}m</span>`;
    };
    return `<div class="modal-backdrop" id="popup-backdrop"><div class="list-modal wide-modal" data-stop-prop="1">
      <button class="modal-close" id="popup-close">${ic('x', 17)}</button>
      <div class="list-modal-header"><div class="eyebrow">Metric detail</div><h2>${esc(cfg.title)}</h2><p>${esc(cfg.description)}</p>${cfg.headline ? `<div class="popup-headline"><strong class="${cfg.headlineTone === 'good' ? 'success-text' : cfg.headlineTone === 'bad' ? 'warning-text' : ''}">${esc(cfg.headline)}</strong><span>${esc(cfg.headlineNote || '')}</span></div>` : ''}</div>
      ${cfg.chartSummary ? `<p class="chart-summary">${esc(cfg.chartSummary)}</p>` : ''}
      ${cfg.chart ? (cfg.chart.kind === 'line' ? lineSvg(cfg.chart) : barSvg(cfg.chart)) : ''}
      ${cfg.chartNote ? `<p class="chart-note">${esc(cfg.chartNote)}</p>` : ''}
      ${cfg.funnel ? `<div class="popup-funnel">${cfg.funnel.map((s, i) => `<div class="funnel-row"><div class="funnel-label"><strong>${esc(s.label)}</strong><span>${s.count} leads${s.pct !== undefined ? ` · ${s.pct}%` : ''}</span></div><div class="funnel-track"><div class="funnel-fill ${['blue', 'coral', 'gold', 'mint'][i] || 'blue'}" style="width:${Math.max(4, (s.count / Math.max(1, cfg.funnel[0].count)) * 100)}%"></div></div></div>`).join('')}</div>` : ''}
      ${(cfg.breakdowns || []).map((s) => `<div class="popup-section"><strong>${esc(s.heading)}</strong>${s.rows.map((r) => `<div class="popup-kv"><span>${esc(r.label)}</span><strong class="${r.tone === 'good' ? 'success-text' : r.tone === 'bad' ? 'warning-text' : ''}">${esc(r.value)}</strong></div>`).join('')}</div>`).join('')}
      ${(cfg.auditItems || []).length ? `<div class="popup-section"><strong>Records (${cfg.auditItems.length})</strong><div class="popup-audit-list">${cfg.auditItems.map((e) => `<div class="popup-audit-row ${e.flagged ? 'flagged-row' : ''}"><span class="popup-audit-title">${e.flagged ? ic('shieldAlert', 13, 'flag-mark') : ''}<strong>${esc(e.user)}</strong> · ${e.action} · ${esc(e.leadName || e.target)}</span><small>${esc(e.detail)}</small><span class="audit-time">${esc(e.timestamp)}</span></div>`).join('')}</div></div>` : ''}
      ${leads.length ? `${!cfg.hideRecordCount ? `<div class="popup-list-head" style="position:relative"><strong>${cfg.bulkAssign && state.popupSelected.size ? `${state.popupSelected.size} selected` : `Records · ${leads.length}`}</strong>${cfg.bulkAssign && state.popupSelected.size ? `<button class="row-action call" id="popup-bulk-btn">Assign selected</button>` : ''}${state.popupPickerFor === 'bulk' ? renderPicker(state.leads, 'bulk', 'popup') : ''}</div>` : ''}
        <div class="popup-list">${paged.map((l) => `<div class="popup-row ${cfg.leadColumn === 'fee' && l.revenue >= 590000 && (l.stage === 'Applied' || l.stage === 'Counselling') ? 'high-fee-row' : ''}">
          ${cfg.bulkAssign ? `<input type="checkbox" data-popup-check="${l.id}"${state.popupSelected.has(l.id) ? ' checked' : ''} />` : ''}
          <button class="popup-row-main" data-open-student="${l.id}"><span class="avatar avatar-blue">${l.initials}</span><span><strong>${esc(l.name)}</strong><small>${esc(cfg.leadColumn === 'appDue' ? `${l.program} · Missing: ${(l.missingDocs || []).join(', ')}` : cfg.leadColumn === 'risk' ? `${l.stage} · ${l.atRiskReason} · ${l.owner}` : cfg.leadColumn === 'late' ? `${l.owner} · ${l.responseChannel} · ${l.program}` : `${l.id} · ${l.program} · ${l.owner}`)}</small></span>${ctxVal(l)}</button>
          ${cfg.showCallMessage ? `<div class="popup-row-actions"><button class="row-action call" data-call="${l.id}">${ic('phone', 11)} Call</button><button class="row-action message" data-msg="${l.id}">${ic('message', 11)} Msg</button></div>` : ''}
          ${cfg.showFollowUpBtn ? `<button class="row-action call" data-call="${l.id}">${ic('phone', 11)} Follow up</button>` : ''}
          ${state.popupPickerFor === l.id ? renderPicker(state.leads, l.id, 'popup') : (cfg.showReassign || (cfg.bulkAssign && l.owner === 'Unassigned') ? `<button class="assign-button" data-popup-assign="${l.id}">${l.owner === 'Unassigned' ? 'Assign' : 'Reassign'}</button>` : '')}
        </div>`).join('')}</div>
        ${tp > 1 ? `<div class="popup-pager"><button data-popup-page="${state.popupPage - 1}"${state.popupPage === 1 ? ' disabled' : ''}>${ic('chevronLeft', 13)}</button><span>Page ${state.popupPage} of ${tp} · showing ${paged.length} of ${leads.length}</span><button data-popup-page="${state.popupPage + 1}"${state.popupPage === tp ? ' disabled' : ''}>${ic('chevronRight', 13)}</button></div>` : ''}` : ''}
      ${state.popupDone ? `<div class="popup-done">${ic('check', 14)} ${esc(state.popupDone)}</div>` : ''}
    </div></div>`;
  }

  function renderModals() {
    let html = '';
    if (state.revealLeadId) {
      const l = state.leads.find((x) => x.id === state.revealLeadId);
      if (l) html += `<div class="modal-backdrop" id="reveal-backdrop"><div class="reveal-modal" data-stop-prop="1"><button class="modal-close" id="reveal-close">${ic('x', 17)}</button><div class="modal-icon">${ic('lock', 18)}</div><div class="eyebrow">Sensitive action</div><h2>Reveal contact details</h2><p>Logged permanently with your name, date, time, and reason.</p><div class="modal-student"><span class="avatar avatar-blue">${l.initials}</span><span><strong>${esc(l.name)}</strong><small>${l.id} · ${esc(l.program)}</small></span></div><form id="reveal-form"><label class="form-label"><span>Confirm password</span><div class="input-shell">${ic('key', 15)}<input id="reveal-password" type="password" required /></div></label><label class="field-label">Reason for access</label><textarea id="reveal-reason" rows="3" placeholder="e.g. Student requested a call-back" required></textarea>${state.revealError ? `<div class="form-error">${ic('alert', 14)}${esc(state.revealError)}</div>` : ''}<div class="modal-actions"><button type="button" class="secondary-button" id="reveal-cancel">Cancel</button><button type="submit" class="primary-button">${ic('eye', 15)} Reveal & log</button></div></form></div></div>`;
    }
    if (state.callLeadId) {
      const l = state.leads.find((x) => x.id === state.callLeadId);
      if (l) html += `<div class="modal-backdrop" id="call-backdrop"><div class="reveal-modal call-modal" data-stop-prop="1"><button class="modal-close" id="call-close">${ic('x', 17)}</button><div class="call-pulse">${ic('phone', 24)}</div><div class="eyebrow" id="call-clock">Masked bridge call · ${String(Math.floor(state.callSec / 60)).padStart(2, '0')}:${String(state.callSec % 60).padStart(2, '0')}</div><h2>Calling ${esc(l.name)}</h2><p>${esc(l.program)} · Connected via ${esc(maskPhone(l.phone))} (raw number hidden)</p><label class="field-label">Call outcome note</label><textarea id="call-note" rows="3" placeholder="e.g. Discussed scholarship & fee installment dates"></textarea><div class="modal-actions"><button class="secondary-button" id="call-end">${ic('phoneOff', 15)} End</button><button class="primary-button" id="call-log">${ic('checkCircle', 15)} Log & end call</button></div></div></div>`;
    }
    if (state.msgLeadId) {
      const l = state.leads.find((x) => x.id === state.msgLeadId);
      if (l) html += `<div class="modal-backdrop" id="msg-backdrop"><div class="reveal-modal" data-stop-prop="1"><button class="modal-close" id="msg-close">${ic('x', 17)}</button><div class="modal-icon">${ic('message', 18)}</div><div class="eyebrow">Secure messaging</div><h2>Message ${esc(l.name)}</h2><p>Sent via masked gateway — raw number stays hidden.</p><div class="owner-pills" style="margin-bottom:14px">${['WhatsApp', 'SMS', 'Email'].map((c) => `<button type="button" class="pill-btn ${state.msgChan === c ? 'active' : ''}" data-mchan="${c}">${c}</button>`).join('')}</div><label class="field-label">Message</label><textarea id="msg-body" rows="4">${esc(state.msgText)}</textarea><div class="modal-actions"><button class="secondary-button" id="msg-cancel">Cancel</button><button class="primary-button" id="msg-send">${ic('send', 14)} Send via ${state.msgChan}</button></div></div></div>`;
    }
    return html;
  }

  function render() {
    popupReg.length = 0;
    const root = document.getElementById('root');
    if (!state.session) { root.innerHTML = renderLogin(); bind(); return; }
    const cnt = visibleBase().length;
    const nav = [{ l: 'Dashboard', v: 'dashboard', i: 'dashboard' }, { l: 'Leads', v: 'leads', i: 'inbox' }, { l: 'Pipeline', v: 'pipeline', i: 'activity' }, { l: 'Audit log', v: 'audit', i: 'fileText' }];
    const body = state.view === 'dashboard' ? renderDashboard() : state.view === 'leads' ? renderLeads() : state.view === 'pipeline' ? renderPipeline() : state.view === 'audit' ? renderAudit() : renderStudent();
    root.innerHTML = `<div class="app-shell">
      <aside class="sidebar"><div class="brand"><span class="brand-mark">${ic('shieldCheck', 19)}</span><span>Edu<span>CRM</span></span></div><div class="workspace-switch"><span class="workspace-avatar">N</span><span><strong>Northstar Institute</strong><small>Koramangala centre</small></span>${ic('chevronDown', 14)}</div>
        <nav class="side-nav"><div class="nav-label">Workspace</div>${nav.map((it) => `<button class="nav-item ${state.view === it.v || (state.view === 'student' && it.v === 'leads') ? 'active' : ''}" data-nav="${it.v}">${ic(it.i, 18)}<span>${it.l}</span>${it.v === 'leads' ? `<span class="nav-count">${cnt}</span>` : ''}</button>`).join('')}<div class="nav-label nav-label-spaced">Governance</div><div class="security-callout"><span>${ic('lock', 15)}</span><span><strong>Workspace protected</strong><small>Server access gate active</small></span><span class="green-dot"></span></div></nav>
        <div class="sidebar-bottom"><div class="sidebar-role"><span class="avatar avatar-coral">${initials(state.session.name)}</span><span><strong>${esc(state.session.name)}</strong><small>${state.session.role}</small></span><span class="green-dot"></span></div><button class="logout-button" id="logout-btn">${ic('logout', 16)} Sign out</button></div>
      </aside>
      <main class="main-area"><header class="topbar"><div class="breadcrumb"><span>Northstar Institute</span>${ic('chevronRight', 14)}<strong>${state.session.role} workspace</strong></div><div class="topbar-actions"><div class="topbar-security"><span class="pulse-dot"></span> Office access approved</div><button class="icon-button has-dot" data-nav="audit">${ic('bell', 18)}<span></span></button><button class="user-menu" data-nav="audit"><span class="avatar avatar-coral">${initials(state.session.name)}</span><span class="user-menu-copy"><strong>${esc(state.session.name)}</strong><small>View activity</small></span>${ic('chevronDown', 14)}</button></div></header><div class="page-wrap">${body}</div></main>
      ${state.toast ? `<div class="toast" role="status">${ic('checkCircle', 16)}<span>${esc(state.toast)}</span><button id="toast-close">${ic('x', 14)}</button></div>` : ''}
      ${renderPopup()}${renderModals()}
    </div>`;
    bind();
  }

  function bind() {
    const q = (id) => document.getElementById(id);
    const qa = (sel) => document.querySelectorAll(sel);
    if (q('login-form')) q('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.login.email = q('login-email').value.trim(); state.login.password = q('login-password').value;
      const params = new URLSearchParams(window.location.search);
      if (params.get('access') === 'hotspot' || params.get('device') === 'unregistered') { state.login.message = 'This workspace opens only from the office network on a registered device.'; render(); return; }
      const acc = demoAccounts.find((a) => a.email === state.login.email.toLowerCase());
      if (!acc || acc.password !== state.login.password) { state.login.message = 'Email or password is incorrect.'; render(); return; }
      state.login.message = ''; state.login.step = 'otp'; render(); if (q('login-otp')) q('login-otp').focus();
    });
    if (q('otp-form')) {
      q('login-otp').addEventListener('input', () => { q('login-otp').value = q('login-otp').value.replace(/\D/g, ''); state.login.otp = q('login-otp').value; });
      q('otp-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const acc = demoAccounts.find((a) => a.email === state.login.email.toLowerCase());
        if (!acc || acc.password !== state.login.password || q('login-otp').value !== '123456') { state.login.message = 'OTP is incorrect.'; render(); return; }
        state.session = { sessionId: `local-${Date.now()}`, name: acc.name, email: acc.email, role: acc.role };
        state.login = { step: 'credentials', email: '', password: '', otp: '', message: '' };
        state.view = 'dashboard'; addAudit({ action: 'Signed in', target: 'Workspace', detail: 'Office network and registered device verified', user: acc.name, role: acc.role }); showToast('Secure session started'); render();
      });
    }
    if (q('back-to-creds')) q('back-to-creds').addEventListener('click', () => { state.login.step = 'credentials'; state.login.otp = ''; state.login.message = ''; render(); });
    if (q('logout-btn')) q('logout-btn').addEventListener('click', () => { state.session = null; state.popup = null; endCall(); state.msgLeadId = null; state.revealLeadId = null; render(); });
    qa('[data-stop-prop]').forEach((el) => { el.addEventListener('click', (e) => e.stopPropagation()); el.addEventListener('mousedown', (e) => e.stopPropagation()); });
    qa('[data-nav]').forEach((el) => el.addEventListener('click', () => navigate(el.dataset.nav)));
    qa('[data-open-popup]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); openPopup(popupReg[Number(el.dataset.openPopup)]()); }));
    qa('[data-open-student]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); openStudent(el.dataset.openStudent); }));
    qa('[data-call]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); startCall(el.dataset.call); }));
    qa('[data-msg]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); const l = state.leads.find((x) => x.id === el.dataset.msg); state.msgLeadId = el.dataset.msg; state.msgChan = 'WhatsApp'; state.msgText = l ? `Hi ${l.name.split(' ')[0]}, following up on your ${l.program} enquiry at Northstar Institute.` : ''; render(); }));
    if (q('show-all-fu')) q('show-all-fu').addEventListener('click', () => { state.showAllFollowUps = true; render(); });
    if (q('lead-search')) q('lead-search').addEventListener('input', () => { const p = q('lead-search').selectionStart; state.search = q('lead-search').value; state.page = 1; render(); const n = q('lead-search'); if (n) { n.focus(); n.setSelectionRange(p, p); } });
    if (q('toggle-filters')) q('toggle-filters').addEventListener('click', () => { state.showFilters = !state.showFilters; render(); });
    if (q('q-stage')) q('q-stage').addEventListener('change', () => { state.filters.stage = q('q-stage').value; state.page = 1; render(); });
    if (q('f-owner')) q('f-owner').addEventListener('change', () => { state.filters.owner = q('f-owner').value; state.page = 1; render(); });
    if (q('f-source')) q('f-source').addEventListener('change', () => { state.filters.source = q('f-source').value; state.page = 1; render(); });
    if (q('f-score')) q('f-score').addEventListener('change', () => { state.filters.score = q('f-score').value; state.page = 1; render(); });
    if (q('f-today')) q('f-today').addEventListener('change', () => { state.filters.today = q('f-today').checked; state.page = 1; render(); });
    if (q('clear-filters')) q('clear-filters').addEventListener('click', () => { state.filters = { owner: 'All', source: 'All', stage: 'All', score: 'All', today: false }; state.search = ''; state.page = 1; render(); });
    qa('[data-clear-tag]').forEach((el) => el.addEventListener('click', () => { const k = el.dataset.clearTag; state.filters[k] = k === 'today' ? false : 'All'; state.page = 1; render(); }));
    qa('[data-page]').forEach((el) => el.addEventListener('click', () => { if (!el.disabled) { state.page = Number(el.dataset.page); render(); } }));
    if (q('auto-assign-btn')) q('auto-assign-btn').addEventListener('click', autoAssignAll);
    qa('[data-lead-assign]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); state.leadPickerFor = state.leadPickerFor === el.dataset.leadAssign ? null : el.dataset.leadAssign; render(); }));
    qa('[data-pmode]').forEach((el) => el.addEventListener('click', () => { state.pipelineMode = el.dataset.pmode; render(); }));
    qa('[data-powner]').forEach((el) => el.addEventListener('click', () => { state.pipelineOwner = el.dataset.powner; render(); }));
    qa('[data-pchip]').forEach((el) => el.addEventListener('click', () => { state.pipelineStageChip = el.dataset.pchip; state.pipelineMode = 'table'; render(); }));
    qa('[data-passign]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); state.pipelinePickerFor = state.pipelinePickerFor === el.dataset.passign ? null : el.dataset.passign; render(); }));
    qa('[data-move-lead]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); moveLead(el.dataset.moveLead, el.dataset.moveStage); }));
    qa('[data-drag-lead]').forEach((c) => { c.addEventListener('dragstart', (e) => { draggedId = c.dataset.dragLead; e.dataTransfer.setData('text/plain', draggedId); }); c.addEventListener('dragend', () => { draggedId = null; qa('.drag-over').forEach((x) => x.classList.remove('drag-over')); }); });
    qa('[data-drop-stage]').forEach((col) => { col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('drag-over'); }); col.addEventListener('dragleave', () => col.classList.remove('drag-over')); col.addEventListener('drop', (e) => { e.preventDefault(); col.classList.remove('drag-over'); const id = e.dataTransfer.getData('text/plain') || draggedId; if (id) moveLead(id, col.dataset.dropStage); }); });
    if (q('af-person')) q('af-person').addEventListener('change', () => { state.auditFilter.person = q('af-person').value; render(); });
    if (q('af-range')) q('af-range').addEventListener('change', () => { state.auditFilter.range = q('af-range').value; render(); });
    if (q('af-action')) q('af-action').addEventListener('change', () => { state.auditFilter.action = q('af-action').value; render(); });
    if (q('scenario-slider')) q('scenario-slider').addEventListener('input', () => { state.scenarioVolume = Number(q('scenario-slider').value); const pcp = Math.max(1, Math.round(state.leads.length / 4)); q('sc-vol').textContent = `${state.scenarioVolume} leads / month`; q('sc-det').textContent = `~${Math.max(1, Math.ceil(state.scenarioVolume / pcp))} counsellors at current load (${pcp}/counsellor)`; });
    if (q('popup-backdrop')) q('popup-backdrop').addEventListener('mousedown', () => { state.popup = null; render(); });
    if (q('popup-close')) q('popup-close').addEventListener('click', () => { state.popup = null; render(); });
    qa('[data-popup-page]').forEach((el) => el.addEventListener('click', () => { if (!el.disabled) { state.popupPage = Number(el.dataset.popupPage); render(); } }));
    qa('[data-popup-check]').forEach((el) => el.addEventListener('change', () => { const id = el.dataset.popupCheck; if (el.checked) state.popupSelected.add(id); else state.popupSelected.delete(id); render(); }));
    if (q('popup-bulk-btn')) q('popup-bulk-btn').addEventListener('click', () => { state.popupPickerFor = state.popupPickerFor === 'bulk' ? null : 'bulk'; render(); });
    qa('[data-popup-assign]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); state.popupPickerFor = el.dataset.popupAssign; render(); }));
    qa('[data-close-picker]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); state.popupPickerFor = null; state.leadPickerFor = null; state.pipelinePickerFor = null; render(); }));
    qa('[data-pick-owner]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); const { pickOwner: o, pickTarget: t, pickCtx: ctx } = el.dataset; if (t === 'bulk') { const n = state.popupSelected.size; state.popupSelected.forEach((id) => assignLead(id, o)); state.popupSelected.clear(); state.popupDone = `${n} assigned to ${o}`; } else { assignLead(t, o); if (ctx === 'popup') state.popupDone = `Assigned to ${o}`; } state.popupPickerFor = null; state.leadPickerFor = null; state.pipelinePickerFor = null; render(); }));
    qa('[data-pick-best]').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); const o = autoAssignOwner(state.leads), t = el.dataset.pickBest, ctx = el.dataset.pickCtx; if (t === 'bulk') { const n = state.popupSelected.size; state.popupSelected.forEach((id) => assignLead(id, o)); state.popupSelected.clear(); state.popupDone = `${n} assigned to ${o}`; } else { assignLead(t, o); if (ctx === 'popup') state.popupDone = `Assigned to ${o}`; } state.popupPickerFor = null; state.leadPickerFor = null; state.pipelinePickerFor = null; render(); }));
    if (q('open-reveal-btn')) q('open-reveal-btn').addEventListener('click', () => { state.revealLeadId = state.selectedLeadId; state.revealError = ''; render(); });
    if (q('reveal-backdrop')) q('reveal-backdrop').addEventListener('mousedown', () => { state.revealLeadId = null; render(); });
    if (q('reveal-close')) q('reveal-close').addEventListener('click', () => { state.revealLeadId = null; render(); });
    if (q('reveal-cancel')) q('reveal-cancel').addEventListener('click', () => { state.revealLeadId = null; render(); });
    if (q('reveal-form')) q('reveal-form').addEventListener('submit', (e) => { e.preventDefault(); const pw = q('reveal-password').value, r = q('reveal-reason').value.trim(); if (!r || pw !== '12345678') { state.revealError = 'Invalid password or missing reason.'; render(); return; } const l = state.leads.find((x) => x.id === state.revealLeadId); state.revealed[state.revealLeadId] = true; addAudit({ action: 'Revealed', target: `Lead ${state.revealLeadId}`, leadId: state.revealLeadId, leadName: l ? l.name : '', detail: `Reason: ${r}`, user: state.session.name, role: state.session.role, sensitive: true }); state.revealLeadId = null; showToast('Phone number revealed and logged'); render(); });
    if (q('call-backdrop')) q('call-backdrop').addEventListener('mousedown', endCall);
    if (q('call-close')) q('call-close').addEventListener('click', endCall);
    if (q('call-end')) q('call-end').addEventListener('click', endCall);
    if (q('call-log')) q('call-log').addEventListener('click', () => { const l = state.leads.find((x) => x.id === state.callLeadId); const note = (q('call-note') && q('call-note').value.trim()) || `Completed masked call with ${l ? l.name : 'student'}.`; state.timeline = [{ id: Date.now(), channel: 'Call', title: 'Call touchpoint logged', detail: note, timestamp: fmtDT(Date.now()), person: state.session.name, outcome: 'Logged' }, ...state.timeline]; endCall(); showToast('Call interaction added to timeline'); render(); });
    if (q('msg-backdrop')) q('msg-backdrop').addEventListener('mousedown', () => { state.msgLeadId = null; render(); });
    if (q('msg-close')) q('msg-close').addEventListener('click', () => { state.msgLeadId = null; render(); });
    if (q('msg-cancel')) q('msg-cancel').addEventListener('click', () => { state.msgLeadId = null; render(); });
    qa('[data-mchan]').forEach((el) => el.addEventListener('click', () => { state.msgChan = el.dataset.mchan; state.msgText = q('msg-body').value; render(); }));
    if (q('msg-send')) q('msg-send').addEventListener('click', () => { const t = q('msg-body').value.trim(); if (!t) return; state.timeline = [{ id: Date.now(), channel: state.msgChan, title: `${state.msgChan} touchpoint logged`, detail: t, timestamp: fmtDT(Date.now()), person: state.session.name, outcome: 'Sent' }, ...state.timeline]; state.msgLeadId = null; showToast(`${state.msgChan} interaction added to timeline`); render(); });
    if (q('toast-close')) q('toast-close').addEventListener('click', () => { state.toast = ''; render(); });

    // Interactive SVG Pie hover & tooltip
    qa('[data-pie-root]').forEach((rootEl) => {
      const tip = rootEl.querySelector('.pie-tooltip');
      const slices = rootEl.querySelectorAll('[data-pie-slice]');
      const legends = rootEl.querySelectorAll('[data-pie-legend]');
      const showSlice = (label) => {
        slices.forEach((s) => {
          const on = s.dataset.label === label;
          s.style.transform = on ? `translate(${s.dataset.tx}px, ${s.dataset.ty}px)` : 'translate(0, 0)';
          if (on && tip) { tip.innerHTML = `<strong>${esc(s.dataset.label)}</strong><span>${s.dataset.count} ${esc(s.dataset.unit)} · ${s.dataset.pct}%</span>`; tip.style.display = 'flex'; }
        });
        legends.forEach((lg) => lg.classList.toggle('active', lg.dataset.pieLegend === label));
      };
      const clear = () => { slices.forEach((s) => { s.style.transform = 'translate(0, 0)'; }); legends.forEach((lg) => lg.classList.remove('active')); if (tip) tip.style.display = 'none'; };
      slices.forEach((s) => { s.addEventListener('mouseenter', () => showSlice(s.dataset.label)); s.addEventListener('mouseleave', clear); });
      legends.forEach((lg) => { lg.addEventListener('mouseenter', () => showSlice(lg.dataset.pieLegend)); lg.addEventListener('mouseleave', clear); });
    });
  }

  render();
})();
