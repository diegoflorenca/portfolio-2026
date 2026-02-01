import { ExternalLink, Layers, BarChart, Users } from 'lucide-react';

interface CaseStudySection {
  problem: string;
  solution: string;
  engineering: string;
  ux: string;
  link?: string;
}

interface CaseStudyProps {
  number: string;
  title: string;
  role: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  stack: string[];
  sections: CaseStudySection;
}

const TechBadge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200 font-mono transition-colors hover:bg-portfolio-accent hover:text-white cursor-default">
    {children}
  </span>
);

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="mb-6">
    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{title}</h4>
    <div className="text-gray-700 leading-relaxed text-sm lg:text-base">{children}</div>
  </div>
);

const CaseStudy = ({ number, title, role, summary, icon: Icon, stack, sections }: CaseStudyProps) => (
  <article className="bg-white border-t-[6px] border-portfolio-accent shadow-sm hover:shadow-md transition-shadow duration-300 p-8 md:p-12 mb-12 relative overflow-hidden group">
    <div className="absolute top-0 right-0 bg-gray-100 px-4 py-2 rounded-bl text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">
      Project 0{number}
    </div>

    <header className="mb-8 border-b border-gray-100 pb-8">
      <div className="flex items-center mb-4">
        <div className="p-3 bg-portfolio-accent/10 rounded-full mr-4 text-portfolio-accent group-hover:scale-110 transition-transform duration-300">
           <Icon className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        <div>
           <h2 className="text-2xl md:text-3xl font-bold text-portfolio-text group-hover:text-portfolio-accent transition-colors">{title}</h2>
           <p className="text-base md:text-lg text-gray-500 font-medium">{role}</p>
        </div>
      </div>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl font-light">{summary}</p>

      <div className="mt-6 flex flex-wrap gap-2">
         {stack.map((tech: string) => <TechBadge key={tech}>{tech}</TechBadge>)}
      </div>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
       <div>
          <Section title="The Problem">{sections.problem}</Section>
          <Section title="The Solution">{sections.solution}</Section>
       </div>
       <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
          <Section title="Engineering Architecture">{sections.engineering}</Section>
          <Section title="UX Strategy">{sections.ux}</Section>
          {sections.link && (
            <a href={sections.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-portfolio-accent font-bold mt-4 hover:underline text-sm uppercase tracking-wide">
               Visit Project <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          )}
       </div>
    </div>
  </article>
);

const Work = () => {
   return (
     <div className="max-w-5xl mx-auto space-y-8 pb-12">
        <div className="mb-12 py-8 border-b border-gray-200">
           <h1 className="text-5xl font-bold mb-4 text-portfolio-text">Selected Work</h1>
           <p className="text-xl text-gray-500 font-light max-w-2xl">A curation of complex systems, educational platforms, and user-centric interfaces designed with precision.</p>
        </div>

        <CaseStudy 
          number="1"
          title="Panevo"
          role="Full Stack Developer"
          summary="Real-time production management tools for industrial efficiency."
          icon={BarChart}
          stack={['Django REST', 'React', 'Docker', 'Redux', 'TestCafe']}
          sections={{
             problem: "Industrial clients lacked real-time visibility into production metrics, relying on outdated manual reporting mechanisms which significantly delayed crucial decision-making processes on the factory floor.",
             solution: "Developed a centralized dashboard system aggregating live data from factory sensors, visualizing KPIs through intuitive charts and real-time alerts enabling immediate response to bottlenecks.",
             engineering: "Engineered scalable API endpoints using Django REST Framework to handle high-frequency data ingestion. Containerized the application with Docker to ensure consistent deployment environments across diverse on-premise servers.",
             ux: "Conducted direct user interviews with plant managers to translate complex data streams into actionable visual insights. Implemented a high-contrast 'Dark Mode' specifically optimized for low-light factory floor environments."
          }}
        />

        <CaseStudy 
          number="2"
          title="Centro Paula Souza"
          role="Senior Frontend Engineer"
          summary="Large-scale educational platform serving thousands of students."
          icon={Users}
          stack={['React', 'Python', 'PostgreSQL', 'Microservices']}
          sections={{
             problem: "Legacy systems were monolithic and unable to handle the concurrent load of thousands of students accessing course materials simultaneously during peak hours, leading to frequent downtime and frustration.",
             solution: "Re-architected the frontend using a modular component design in React, interacting with decoupled microservices. This migration improved load times by 60% and significantly increased system reliability.",
             engineering: "Implemented strict Clean Architecture principles in the React codebase, decoupling UI from business logic. Established a global State Management strategy and a CI/CD pipeline ensuring code quality and rapid delivery features.",
             ux: "Collaborated closely with educational stakeholders and designers to create an accessible, WCAG-compliant interface that supported students with diverse needs across various devices."
          }}
        />

        <CaseStudy 
           number="3"
           title="Tech Education"
           role="Instructor & Lead"
           summary="End-to-end delivery of web development curriculums and mentorship."
           icon={Layers}
           stack={['HTML/CSS', 'JavaScript', 'Node.js', 'System Design']}
           sections={{
              problem: "Students and junior developers entering the market often lacked practical experience with modern engineering workflows, collaborative tools, and systems thinking.",
              solution: "Designed and delivered a comprehensive project-based curriculum simulating real-world agile environments. Guided students from initial design mockups through to fully deployed applications.",
              engineering: "Focused on teaching engineering fundamentals: Data Structures, Algorithms, and System Design, rather than just syntax. Established code review cultures in student teams to simulate industry environments.",
              ux: "Emphasized the value of 'Developer Experience' (DX) by creating clear, consistent documentation and reusable starter kits for student projects, teaching them to build tools for others."
           }}
        />
     </div>
   )
}

export default Work;