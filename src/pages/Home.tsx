import { Link } from 'react-router-dom';
import { ArrowRight, Code, Camera, User } from 'lucide-react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DashboardCard = ({ to, title, subtitle, icon: Icon }: any) => (
  <Link to={to} className="group relative block p-8 bg-white border border-gray-200 hover:border-portfolio-accent transition-all duration-300 h-full shadow-sm hover:shadow-lg hover:-translate-y-1">
    <div className="absolute top-6 right-6 p-2 rounded-full bg-gray-50 group-hover:bg-orange-50 transition-colors">
      <Icon className="w-6 h-6 text-gray-400 group-hover:text-portfolio-accent transition-colors" />
    </div>
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-2 group-hover:text-portfolio-accent transition-colors">{title}</h3>
      <p className="text-gray-500 mb-6">{subtitle}</p>
      <div className="flex items-center text-sm font-bold uppercase tracking-wider text-gray-400 group-hover:text-portfolio-text transition-colors">
        Open Module <ArrowRight className="ml-2 w-4 h-4" />
      </div>
    </div>
  </Link>
);

const Home = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="py-12 border-b border-gray-200">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-portfolio-text">
          UX-Focused <br/>
          <span className="text-portfolio-accent">Full-Stack Engineer.</span>
        </h1>
        <p className="max-w-2xl text-xl text-gray-600 leading-relaxed font-light">
          Over 10 years of experience bridging the gap between complex engineering architectures and intuitive user experiences. Specializing in React, Python, and scalable design systems.
        </p>
      </section>

      {/* Dashboard Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          to="/work" 
          title="Work" 
          subtitle="Deep dive into 3 key case studies: Panevo, Centro Paula Souza, and Engineering Mentorship."
          icon={Code}
        />
        <DashboardCard
          to="/photography"
          title="Photography"
          subtitle="A focused gallery of analog moments with quiet, minimal navigation."
          icon={Camera}
        />
        <DashboardCard 
          to="/about" 
          title="About" 
          subtitle="Professional background, technical specifications, and contact protocols."
          icon={User}
        />
      </section>
      
      {/* System Status / Footer-ish area in dashboard */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
         <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Current Status</h4>
            <p className="text-lg font-medium text-gray-700">Open to new opportunities in Vancouver or Remote.</p>
         </div>
         <div className="md:text-right">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">System Version</h4>
            <p className="text-lg font-mono text-gray-500">v2.0.26 [Stable]</p>
         </div>
      </section>
    </div>
  );
};

export default Home;