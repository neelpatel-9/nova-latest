import { useEffect, useState } from 'react';
import { BarChart3, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Lead, PopupConfig, PopupSection } from './types';
import { counsellors } from './mockData';

export function LineChart({ labels, series, target, unit = '' }: { labels: string[]; series: { name: string; color: string; values: number[]; dashed?: boolean }[]; target?: number; unit?: string }) {
  const width = 480;
  const height = 150;
  const pad = { top: 12, right: 12, bottom: 22, left: 34 };
  const all = series.flatMap((line) => line.values).concat(target !== undefined ? [target] : []);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  const x = (index: number) => pad.left + (index / (labels.length - 1)) * (width - pad.left - pad.right);
  const y = (value: number) => pad.top + (1 - (value - min) / span) * (height - pad.top - pad.bottom);

  return <div className="popup-chart">
    <svg viewBox={`0 0 ${width} ${height}`} role="img">
      {target !== undefined && <line x1={pad.left} x2={width - pad.right} y1={y(target)} y2={y(target)} stroke="#b35f4c" strokeWidth="1" strokeDasharray="4 4" />}
      {[0, 0.5, 1].map((fraction) => {
        const value = max - fraction * span;
        return <text key={fraction} x={pad.left - 6} y={y(value) + 3} textAnchor="end" fontSize="8" fill="#9ba5a7">{Math.round(value * 10) / 10}{unit}</text>;
      })}
      {labels.map((label, index) => (index % 2 === 0) && <text key={label} x={x(index)} y={height - 6} textAnchor="middle" fontSize="8" fill="#9ba5a7">{label}</text>)}
      {series.map((line) => (
        <g key={line.name}>
          <polyline fill="none" stroke={line.color} strokeWidth="2" points={line.values.map((value, index) => `${x(index)},${y(value)}`).join(' ')} />
          <circle cx={x(line.values.length - 1)} cy={y(line.values[line.values.length - 1])} r="4.5" fill={line.color} stroke="white" strokeWidth="2" />
        </g>
      ))}
    </svg>
    <div className="popup-chart-legend">
      {series.map((line) => <span key={line.name}><span className="legend-line" style={{ background: line.color }} />{line.name}</span>)}
      {target !== undefined && <span><span className="legend-line dashed" />Target {target}{unit}</span>}
    </div>
  </div>;
}

export function BarChartMini({ labels, values, color, unit = '' }: { labels: string[]; values: number[]; color: string; unit?: string }) {
  const max = Math.max(...values, 1);
  return <div className="popup-chart">
    <div className="bar-chart">
      {values.map((value, index) => <div key={index} className="bar-col">
        <span className="bar-value">{value}{unit}</span>
        <div className="bar-fill" style={{ height: `${Math.max(6, (value / max) * 100)}%`, background: color }} />
        <span className="bar-label">{labels[index]}</span>
      </div>)}
    </div>
  </div>;
}

export function CounsellorPicker({ onPick, onClose, leads }: { onPick: (owner: string) => void; onClose: () => void; leads: Lead[] }) {
  return <div className="picker-panel">
    <div className="picker-head"><strong>Assign to counsellor</strong><button onClick={onClose} aria-label="Close"><X size={14} /></button></div>
    <button className="picker-suggest" onClick={() => {
      const loads = counsellors.map((name) => ({ name, load: leads.filter((lead) => lead.owner === name).length }));
      loads.sort((a, b) => a.load - b.load);
      onPick(loads[0].name);
    }}>Suggest best fit (lightest workload)</button>
    {counsellors.map((name) => {
      const owned = leads.filter((lead) => lead.owner === name);
      const late = owned.filter((lead) => lead.responseMinutes > 30).length;
      return <button key={name} className="picker-row" onClick={() => onPick(name)}>
        <span className="avatar avatar-blue">{name.split(' ').map((part) => part[0]).join('')}</span>
        <span className="picker-copy"><strong>{name}</strong><small>{owned.length} leads · {late} late</small></span>
        <ChevronRight size={14} />
      </button>;
    })}
  </div>;
}

const PAGE_SIZE = 9;

export function MetricPopup({ config, onClose, onOpenStudent, onAssign }: {
  config: PopupConfig;
  onClose: () => void;
  onOpenStudent: (lead: Lead) => void;
  onAssign?: (leadId: string, owner: string) => void;
}) {
  const [page, setPage] = useState(1);
  const [pickerFor, setPickerFor] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [done, setDone] = useState('');
  const leads = config.leads ?? [];
  const totalPages = Math.max(1, Math.ceil(leads.length / PAGE_SIZE));
  const paged = leads.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setDone(''), 2600);
    return () => clearTimeout(timer);
  }, [done]);

  const sections = config.breakdowns ?? [];

  const bulkAssign = (owner: string) => {
    const count = selected.size;
    selected.forEach((leadId) => onAssign?.(leadId, owner));
    setSelected(new Set());
    setPickerFor(null);
    setDone(`${count} lead${count === 1 ? '' : 's'} assigned to ${owner}`);
  };

  const toggle = (leadId: string) => setSelected((current) => {
    const next = new Set(current);
    if (next.has(leadId)) next.delete(leadId); else next.add(leadId);
    return next;
  });

  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="list-modal wide-modal" onMouseDown={(event) => event.stopPropagation()}>
      <button className="modal-close" onClick={onClose} aria-label="Close"><X size={17} /></button>
      <div className="list-modal-header">
        <div className="eyebrow">Metric detail</div>
        <h2>{config.title}</h2>
        <p>{config.description}</p>
      </div>

      {config.chart?.kind === 'line' && <LineChart labels={config.chart.labels} series={config.chart.series} target={config.chart.target} unit={config.chart.unit} />}
      {config.chart?.kind === 'bar' && <BarChartMini labels={config.chart.labels} values={config.chart.values} color={config.chart.color} unit={config.chart.unit} />}
      {config.chartNote && <p className="chart-note">{config.chartNote}</p>}

      {sections.map((section) => <Section key={section.heading} section={section} />)}

      {leads.length > 0 && <>
        <div className="popup-list-head">
          <strong>{config.bulkAssign && selected.size > 0 ? `${selected.size} selected` : `Records · ${leads.length}`}</strong>
          {config.bulkAssign && selected.size > 0 && <button className="row-action call" onClick={() => setPickerFor('bulk')}>Assign selected</button>}
        </div>
        <div className="popup-list">
          {paged.map((lead) => <div key={lead.id} className="popup-row">
            {config.bulkAssign && <input type="checkbox" checked={selected.has(lead.id)} onChange={() => toggle(lead.id)} aria-label={`Select ${lead.name}`} />}
            <button className="popup-row-main" onClick={() => { onClose(); onOpenStudent(lead); }}>
              <span className="avatar avatar-blue">{lead.initials}</span>
              <span><strong>{lead.name}</strong><small>{lead.id} · {lead.program}{lead.owner !== 'Unassigned' ? ` · ${lead.owner}` : ''}</small></span>
              <LeadContext lead={lead} column={config.leadColumn} />
            </button>
            {pickerFor === lead.id
              ? <CounsellorPicker leads={leads} onPick={(owner) => { onAssign?.(lead.id, owner); setPickerFor(null); setDone(`${lead.name} assigned to ${owner}`); }} onClose={() => setPickerFor(null)} />
              : pickerFor === 'bulk'
                ? <CounsellorPicker leads={leads} onPick={bulkAssign} onClose={() => setPickerFor(null)} />
                : config.bulkAssign && lead.owner === 'Unassigned' && onAssign
                  ? <button className="assign-button" onClick={() => setPickerFor(lead.id)}>Assign</button>
                  : null}
          </div>)}
        </div>
        {totalPages > 1 && <div className="popup-pager">
          <button disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Previous page"><ChevronLeft size={13} /></button>
          <span>Page {page} of {totalPages} · showing {paged.length} of {leads.length}</span>
          <button disabled={page === totalPages} onClick={() => setPage(page + 1)} aria-label="Next page"><ChevronRight size={13} /></button>
        </div>}
      </>}

      {done && <div className="popup-done"><Check size={14} /> {done}</div>}
    </div>
  </div>;
}

function Section({ section }: { section: PopupSection }) {
  return <div className="popup-section">
    <strong>{section.heading}</strong>
    {section.rows.map((row) => <div className="popup-kv" key={row.label}>
      <span>{row.label}</span>
      <strong className={row.tone === 'good' ? 'success-text' : row.tone === 'bad' ? 'warning-text' : ''}>{row.value}</strong>
    </div>)}
  </div>;
}

function LeadContext({ lead, column }: { lead: Lead; column?: PopupConfig['leadColumn'] }) {
  if (column === 'stage') return <span className="stage-pill">{lead.stage}</span>;
  if (column === 'fee') return <span className="kv-value">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(lead.revenue)}</span>;
  if (column === 'late') return <span className={`kv-value ${lead.responseMinutes > 30 ? 'warning-text' : 'success-text'}`}>{lead.responseMinutes} min</span>;
  if (column === 'wait') return <span className={`kv-value ${lead.waitedMinutes > 30 ? 'warning-text' : ''}`}>{lead.waitedMinutes > 0 ? `${lead.waitedMinutes} min waiting` : lead.stage}</span>;
  if (column === 'stuck') return <span className={`kv-value ${lead.stuckDays >= 4 ? 'warning-text' : ''}`}>{lead.stuckDays}d in stage</span>;
  return <BarChart3 size={14} className="muted-icon" />;
}
