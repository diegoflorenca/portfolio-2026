import { Link, useLocation } from 'react-router-dom';

const NavLink = ({ to, label, current }: { to: string, label: string, current: string }) => {
  const isActive = current === to || (to !== '/' && current.startsWith(to));
  return (
    <Link to={to} className={`
      px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all duration-200
      ${isActive ? 'text-portfolio-accent border-b-2 border-portfolio-accent' : 'text-portfolio-text hover:text-portfolio-accent'}
    `}>
      {label}
    </Link>
  )
}

export const Navigation = () => {
  const location = useLocation();
  return (
    <nav className="w-full border-b border-gray-300 bg-portfolio-bg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-xl font-bold tracking-tight uppercase border-2 border-portfolio-text px-2 py-1 hover:bg-portfolio-text hover:text-portfolio-bg transition-colors">Diego Florença</Link>
          </div>
          <div className="hidden md:flex md:space-x-8">
            <NavLink to="/" label="Dashboard" current={location.pathname} />
            <NavLink to="/work" label="Work" current={location.pathname} />
            <NavLink to="/photography" label="Photography" current={location.pathname} />
            <NavLink to="/about" label="About" current={location.pathname} />
          </div>
          {/* Status Indicator */}
          <div className="flex items-center space-x-3 bg-white/50 px-3 py-1 rounded-full border border-gray-200">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </div>
            <span className="text-xs text-portfolio-text opacity-70 uppercase tracking-widest font-medium">Vancouver, BC</span>
          </div>
        </div>
      </div>
    </nav>
  );
};