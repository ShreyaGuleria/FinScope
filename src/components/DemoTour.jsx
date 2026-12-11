import { Link } from 'react-router-dom';
import './DemoTour.css';

const steps = [
  { page: 'dashboard', label: 'Dashboard', hint: 'Tap a spending slice or category button to see what drove spending this month.' },
  { page: 'budgets', label: 'Budgets', hint: 'Open a sample budget and adjust the limit to see how spending compares.' },
  { page: 'simulator', label: 'Simulator', hint: 'Change the conversion amount or open Savings Projection to try a savings scenario.' },
];

export default function DemoTour({ page }) {
  const index = steps.findIndex((step) => step.page === page?.replace(/\/+$/, ''));
  const step = steps[index];
  const previous = steps[index - 1];
  const next = steps[index + 1];

  return (
    <section className="demo-tour" aria-label="Demo tour">
      <div>
        <p className="demo-tour__label">Demo tour · Sample data</p>
        {step && (
          <>
            <h2>{index + 1} of {steps.length} · {step.label}</h2>
            <p>{step.hint}</p>
          </>
        )}
      </div>
      <div className="demo-tour__actions">
        {previous && <Link to={previous.page}>Back to {previous.label}</Link>}
        {!step && <Link to="dashboard" className="demo-tour__primary">Resume tour</Link>}
        {step && next && <Link to={next.page} className="demo-tour__primary">Next · {next.label}</Link>}
        {step && !next && <Link to="/dashboard" className="demo-tour__primary">Finish tour</Link>}
        {(!step || next) && <Link to="/dashboard">Exit tour</Link>}
      </div>
    </section>
  );
}
