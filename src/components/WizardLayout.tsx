import type { ReactNode } from 'react';

type WizardLayoutProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  progress: ReactNode;
  children: ReactNode;
  footer: ReactNode;
};

export function WizardLayout({ eyebrow, title, subtitle, progress, children, footer }: WizardLayoutProps) {
  return (
    <div className="shell">
      <header className="shell__header">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="shell__title">{title}</h1>
        <p className="shell__subtitle">{subtitle}</p>
        {progress}
      </header>
      <main className="shell__main">{children}</main>
      <footer className="shell__footer">{footer}</footer>
    </div>
  );
}
