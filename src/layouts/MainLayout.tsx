import { Outlet } from 'react-router-dom';
import { Navigation } from '../components/Navigation';

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-portfolio-bg text-portfolio-text flex flex-col font-sans">
      <Navigation />
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-gray-300 py-8 text-center bg-portfolio-bg">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">© 2026 Diego Florença</p>
        <p className="text-[10px] text-gray-400 font-mono">Designed with Dieter Rams Principles</p>
      </footer>
    </div>
  );
};