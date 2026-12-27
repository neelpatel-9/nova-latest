import { MONTHS, counsellors, initialLeads, monthlyAdmissions, stages } from './mockData';
import type { AuditEvent, Lead, PopupConfig, Stage } from './types';

const DAY = 24 * 60 * 60 * 1000;

export function stageCountsOf(leads: Lead[]): Record<Stage, number> {
  const counts = { Enquiry: 0, Counselling: 0, Applied: 0, Admitted: 0 } as Record<Stage, number>;
  leads.forEach((lead) => { counts[lead.stage] += 1; });
  return counts;
}

export function sourceCountsOf(leads: Lead[]) {
  return ['Website', 'WhatsApp', 'Walk-in', 'Referral', 'Instagram'].map((source) => ({
    source,
    count: leads.filter((lead) => lead.source === source).length,
  }));
}

export function lateResponses(leads: Lead[]) {
  return leads.filter((lead) => lead.responseMinutes > 30);
}

export function avgResponse(leads: Lead[]) {
  if (!leads.length) return 0;
  return Math.round(leads.reduce((sum, lead) => sum + lead.responseMinutes, 0) / leads.length);
}

export function atRisk(leads: Lead[]) {
  return leads.filter((lead) => lead.stage !== 'Admitted' && lead.stuckDays >= 4);
}

export function feeByCertainty(leads: Lead[]) {
  const sum = (list: Lead[]) => list.reduce((total, lead) => total + lead.revenue, 0);
  return {
    confirmed: sum(leads.filter((lead) => lead.stage === 'Admitted')),
    probable: sum(leads.filter((lead) => lead.stage === 'Applied')),
    estimated: sum(leads.filter((lead) => lead.stage === 'Enquiry' || lead.stage === 'Counselling')),
  };
}

export function avgDaysToAdmit(leads: Lead[]) {
  const admitted = leads.filter((lead) => lead.stage === 'Admitted');
  if (!admitted.length) return 0;
  return Math.round(admitted.reduce((sum, lead) => sum + (lead.stageEnteredAt - lead.createdAt) / DAY, 0) / admitted.length * 10) / 10;
}

export function daysInStageRows(leads: Lead[]) {
  const rows = stages.map((stage) => {
    const inStage = leads.filter((lead) => lead.stage === stage);
    const avg = inStage.length ? Math.round(inStage.reduce((sum, lead) => sum + lead.stuckDays, 0) / inStage.length * 10) / 10 : 0;
    return { stage, avg, count: inStage.length };
  });
  const longest = rows.reduce((best, row) => (row.avg > best.avg ? row : best), rows[0]);
  return rows.map((row) => ({ ...row, slowest: row.stage === longest.stage }));
}

export function workloadRows(leads: Lead[]) {
  return counsellors.map((name) => {
    const owned = leads.filter((lead) => lead.owner === name);
    return {
      name,
      owned: owned.length,
      late: owned.filter((lead) => lead.responseMinutes > 30).length,
      missedFollowUps: owned.filter((lead) => lead.overdue).length,
      avgResponse: avgResponse(owned),
    };
  });
}

export function revealedToday(audit: AuditEvent[]) {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  return audit.filter((event) => event.action === 'Revealed' && event.createdAt >= start.getTime());
}

export function flaggedEvents(audit: AuditEvent[]) {
  return audit.filter((event) => event.flagged);
}

export function viewsToday(audit: AuditEvent[]) {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  return audit.filter((event) => event.action === 'Viewed' && event.createdAt >= start.getTime());
}

/* ---------- Popup builders: chart → breakdowns → action list ---------- */

export function totalPipelinePopup(leads: Lead[]): PopupConfig {
  const counts = stageCountsOf(leads);
  return {
    title: 'Total pipeline',
    description: `${leads.length} active leads · admissions per month against last year`,
    chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#bf6d4d', values: monthlyAdmissions.thisYear }, { name: 'Last year', color: '#94b6c7', values: monthlyAdmissions.lastYear }] },
    chartNote: 'Admissions per month; the dot marks the current month.',
    breakdowns: [
      { heading: 'Leads by stage', rows: stages.map((stage) => ({ label: stage, value: String(counts[stage]) })) },
      { heading: 'Leads by source', rows: sourceCountsOf(leads).map((row) => ({ label: row.source, value: String(row.count) })) },
    ],
    leads,
    leadColumn: 'stage',
  };
}

export function admissionsPopup(leads: Lead[], target: number): PopupConfig {
  const admitted = leads.filter((lead) => lead.stage === 'Admitted');
  return {
    title: 'Admissions this month',
    description: `${admitted.length} of ${target} target · monthly totals against last year`,
    chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#2d8874', values: monthlyAdmissions.thisYear }, { name: 'Last year', color: '#94b6c7', values: monthlyAdmissions.lastYear }], target },
    chartNote: `Dotted line marks the ${target} admissions target.`,
    breakdowns: [{ heading: 'Admissions by source', rows: sourceCountsOf(admitted).filter((row) => row.count > 0).map((row) => ({ label: row.source, value: String(row.count) })) }],
    leads: admitted,
    leadColumn: 'stage',
  };
}

export function conversionPopup(leads: Lead[]): PopupConfig {
  const counts = stageCountsOf(leads);
  const rate = counts.Admitted ? Math.round(counts.Admitted / leads.length * 1000) / 10 : 0;
  return {
    title: 'Conversion rate',
    description: `${rate}% of all leads reach Admitted`,
    chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#2d8874', values: monthlyAdmissions.conversion.thisYear }, { name: 'Last year', color: '#94b6c7', values: monthlyAdmissions.conversion.lastYear }], target: monthlyAdmissions.conversion.target, unit: '%' },
    chartNote: 'A rising line is good; the dotted line is the 10% target.',
    breakdowns: [
      { heading: 'Funnel conversion', rows: [
        { label: 'Enquiry → Counselling', value: counts.Enquiry ? `${Math.round(counts.Counselling / counts.Enquiry * 100)}%` : '—' },
        { label: 'Counselling → Applied', value: counts.Counselling ? `${Math.round(counts.Applied / counts.Counselling * 100)}%` : '—' },
        { label: 'Applied → Admitted', value: counts.Applied ? `${Math.round(counts.Admitted / counts.Applied * 100)}%` : '—' },
      ] },
      { heading: 'By counsellor (leads per admission)', rows: counsellors.map((name) => {
        const owned = leads.filter((lead) => lead.owner === name);
        const admittedCount = owned.filter((lead) => lead.stage === 'Admitted').length;
        return { label: name, value: admittedCount ? `${Math.round(owned.length / admittedCount * 10) / 10} : 1` : 'none yet' };
      }) },
    ],
    leads: leads.filter((lead) => lead.stage === 'Admitted'),
    leadColumn: 'stage',
  };
}

export function atRiskPopup(leads: Lead[]): PopupConfig {
  const risk = atRisk(leads);
  return {
    title: 'At-risk leads',
    description: `${risk.length} leads stuck 4 days or more · Admitted students are never counted`,
    chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#bf6d4d', values: monthlyAdmissions.atRisk.thisYear }, { name: 'Last year', color: '#94b6c7', values: monthlyAdmissions.atRisk.lastYear }] },
    chartNote: 'A falling line is good — fewer leads at risk.',
    breakdowns: [
      { heading: 'By stage', rows: stages.filter((stage) => stage !== 'Admitted').map((stage) => ({ label: stage, value: String(risk.filter((lead) => lead.stage === stage).length) })) },
      { heading: 'By counsellor', rows: counsellors.map((name) => ({ label: name, value: String(risk.filter((lead) => lead.owner === name).length) })) },
    ],
    leads: [...risk].sort((a, b) => b.stuckDays - a.stuckDays),
    leadColumn: 'stuck',
    bulkAssign: true,
  };
}

export function feePopup(leads: Lead[]): PopupConfig {
  const fees = feeByCertainty(leads);
  const covered = leads.filter((lead) => lead.stage === 'Admitted' || lead.stage === 'Applied').length;
  const fmt = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0, notation: 'compact' }).format(value);
  const byProgram = [...new Set(leads.map((lead) => lead.program.split(' · ')[0]))].map((program) => ({
    program,
    total: leads.filter((lead) => lead.program.startsWith(program)).reduce((sum, lead) => sum + lead.revenue, 0),
  })).sort((a, b) => b.total - a.total);
  return {
    title: 'Potential fee revenue',
    description: `${fmt(fees.confirmed + fees.probable)} confirmed + probable, based on ${covered} students`,
    chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#a58232', values: monthlyAdmissions.revenue.thisYear }, { name: 'Last year', color: '#94b6c7', values: monthlyAdmissions.revenue.lastYear }], unit: ' Cr' },
    chartNote: 'Monthly fee potential in ₹ crore; the dot marks the current month.',
    breakdowns: [
      { heading: 'By certainty', rows: [
        { label: 'Confirmed (Admitted)', value: fmt(fees.confirmed), tone: 'good' },
        { label: 'Probable (Applied)', value: fmt(fees.probable) },
        { label: 'Estimated (Enquiry + Counselling)', value: fmt(fees.estimated) },
      ] },
      { heading: 'By programme', rows: byProgram.map((row) => ({ label: row.program, value: fmt(row.total) })) },
    ],
    leads: [...leads].sort((a, b) => b.revenue - a.revenue),
    leadColumn: 'fee',
  };
}

export function daysToAdmitPopup(leads: Lead[]): PopupConfig {
  const delays = daysInStageRows(leads);
  const slowest = [...leads].filter((lead) => lead.stage !== 'Admitted').sort((a, b) => b.stuckDays - a.stuckDays).slice(0, 10);
  const rows = workloadRows(leads);
  return {
    title: 'Average time to admit',
    description: `${avgDaysToAdmit(leads)} days from lead creation to admission`,
    chart: { kind: 'line', labels: MONTHS, series: [{ name: 'This year', color: '#bf6d4d', values: monthlyAdmissions.daysToAdmit.thisYear }, { name: 'Last year', color: '#94b6c7', values: monthlyAdmissions.daysToAdmit.lastYear }], target: monthlyAdmissions.daysToAdmit.target, unit: 'd' },
    chartNote: 'A falling line is good — fewer days to admit.',
    breakdowns: [
      { heading: 'Average days in stage now', rows: delays.map((row) => ({ label: row.stage, value: `${row.avg} days`, tone: row.slowest ? 'bad' : undefined })) },
      { heading: 'Average response by counsellor', rows: rows.map((row) => ({ label: row.name, value: `${row.avgResponse} min` })) },
    ],
    leads: slowest,
    leadColumn: 'stuck',
    bulkAssign: true,
  };
}

export function lateResponsesPopup(leads: Lead[]): PopupConfig {
  const late = lateResponses(leads);
  return {
    title: 'Late responses',
    description: `${late.length} leads took longer than 30 minutes for a first response`,
    breakdowns: [{ heading: 'By counsellor', rows: counsellors.map((name) => ({ label: name, value: String(late.filter((lead) => lead.owner === name).length) })) }],
    leads: [...late].sort((a, b) => b.responseMinutes - a.responseMinutes),
    leadColumn: 'late',
    bulkAssign: true,
  };
}

export function unassignedPopup(leads: Lead[]): PopupConfig {
  const waiting = leads.filter((lead) => lead.owner === 'Unassigned');
  return {
    title: 'Awaiting allocation',
    description: `${waiting.length} leads waiting for an owner · auto-assign covers new arrivals, these are exceptions`,
    breakdowns: [{ heading: 'Waited over 30 minutes', rows: waiting.filter((lead) => lead.waitedMinutes > 30).map((lead) => ({ label: `${lead.name} (${lead.source})`, value: `${lead.waitedMinutes} min`, tone: 'bad' as const })) }],
    leads: waiting,
    leadColumn: 'wait',
    bulkAssign: true,
  };
}

export function movedAheadPopup(leads: Lead[]): PopupConfig {
  const moved = leads.filter((lead) => lead.stage === 'Admitted');
  return {
    title: 'Moved ahead',
    description: `${moved.length} leads reached Admitted this month`,
    breakdowns: [
      { heading: 'From → To', rows: moved.slice(0, 6).map((lead) => ({ label: `${lead.name}`, value: `${lead.stageFrom ?? 'Enquiry'} → Admitted` })) },
      { heading: 'By source', rows: sourceCountsOf(moved).filter((row) => row.count > 0).map((row) => ({ label: row.source, value: String(row.count) })) },
    ],
    leads: moved,
    leadColumn: 'stage',
  };
}

export function counsellorWorkloadPopup(leads: Lead[], name: string): PopupConfig {
  const owned = leads.filter((lead) => lead.owner === name);
  return {
    title: name,
    description: `${owned.length} leads owned · average first response ${avgResponse(owned)} minutes`,
    breakdowns: [
      { heading: 'Summary', rows: [
        { label: 'Leads owned', value: String(owned.length) },
        { label: 'Late responses', value: String(owned.filter((lead) => lead.responseMinutes > 30).length), tone: 'bad' },
        { label: 'Missed follow-ups', value: String(owned.filter((lead) => lead.overdue).length), tone: 'bad' },
        { label: 'Average first response', value: `${avgResponse(owned)} min`, tone: avgResponse(owned) <= 30 ? 'good' : 'bad' },
      ] },
    ],
    leads: owned.filter((lead) => lead.responseMinutes > 30 || lead.overdue),
    leadColumn: 'late',
    bulkAssign: true,
  };
}

export { seedLeads } from './mockData';
export const seedLeadsRef = initialLeads;
export const seedLeadsFn = () => initialLeads;
