import type { ReactNode } from 'react';

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description: string; actions?: ReactNode }) {
  return <div className="page-header">
    <div>
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
    {actions && <div className="page-actions">{actions}</div>}
  </div>;
}

export function PanelHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="panel-heading">
    <div><h2>{title}</h2><p>{description}</p></div>
    {action}
  </div>;
}
