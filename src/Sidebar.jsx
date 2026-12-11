import { useState, useEffect, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import CurrencyWidget from './components/CurrencyWidget';

const navItems = [
  { to: 'dashboard', label: 'Dashboard' },
  { to: 'transactions', label: 'Transactions' },
  { to: 'summary', label: 'Summary' },
  { to: 'budgets', label: 'Budgets' },
  { to: 'simulator', label: 'Simulator' },
  { to: '/', label: 'Landing Page' },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsOpen(true);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar on mobile after a nav link is clicked
  const handleNavClick = useCallback(() => {
    if (window.innerWidth <= 768) setIsOpen(false);
  }, []);

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : 'sidebar--closed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="sidebar-brand__mark" aria-hidden="true" />
          <span className="sidebar-brand-text">Fin<span className="brand-accent">Scope</span></span>
        </div>
        <button
          className="sidebar-toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-expanded={isOpen}
          aria-controls="finscope-navigation"
        >
          <span className="sidebar-toggle__bar" />
          <span className="sidebar-toggle__bar" />
          <span className="sidebar-toggle__bar" />
        </button>
      </div>

      <div className="sidebar-panel" id="finscope-navigation">
        <nav aria-label="Main navigation">
          <ul>
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className="nav-link" onClick={handleNavClick}>
                  <span className="nav-label">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <CurrencyWidget />
      </div>
    </aside>
  );
}

export default Sidebar;
