import { Mail, Github, Linkedin, Download, MapPin } from 'lucide-react';

const SpecRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col md:flex-row border-b border-gray-200 py-4 last:border-0 hover:bg-gray-50 transition-colors px-2">
     <div className="w-full md:w-1/3 text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 md:mb-0 pt-1">{label}</div>
     <div className="w-full md:w-2/3 text-gray-800 font-mono text-sm leading-relaxed">{value}</div>
  </div>
);

const SectionHeader = ({ title }: { title: string }) => (
  <h2 className="text-2xl font-bold mb-6 pb-2 border-b-4 border-portfolio-accent inline-block">{title}</h2>
);

const About = () => {
   return (
      <div className="max-w-4xl mx-auto space-y-16 animate-fade-in pb-12">
         {/* Bio Section */}
         <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
               <div className="aspect-square bg-gray-200 mb-6 rounded-sm overflow-hidden grayscale contrast-125">
                  <img src="https://picsum.photos/id/449/800/800" alt="Diego Florença" className="w-full h-full object-cover" />
               </div>
               <div className="space-y-4">
                  <a href="#" className="flex items-center justify-center w-full py-3 bg-portfolio-text text-white font-bold uppercase tracking-widest text-xs hover:bg-portfolio-accent transition-colors shadow-sm hover:shadow-md">
                     <Download className="w-4 h-4 mr-2" /> Download Resume
                  </a>
                  <div className="flex justify-center space-x-8 text-gray-400">
                     <a href="#" className="hover:text-portfolio-text hover:scale-110 transition-all"><Github /></a>
                     <a href="#" className="hover:text-blue-700 hover:scale-110 transition-all"><Linkedin /></a>
                     <a href="#" className="hover:text-portfolio-accent hover:scale-110 transition-all"><Mail /></a>
                  </div>
               </div>
            </div>
            
            <div className="md:col-span-2">
               <h1 className="text-5xl font-bold mb-6 text-portfolio-text">Diego Florença</h1>
               <div className="flex items-center text-gray-500 mb-8 font-mono text-sm uppercase tracking-wider">
                  <MapPin className="w-4 h-4 mr-2 text-portfolio-accent" /> Vancouver, BC • Remote Capable
               </div>
               
               <div className="prose prose-lg text-gray-600 leading-relaxed space-y-6 text-lg font-light">
                  <p>
                     I am a Full-Stack Engineer with a background in Education and Digital Design. My work sits at the intersection of systematic engineering and intuitive user experience.
                  </p>
                  <p>
                     Drawing inspiration from functionalist design principles, I build software that is honest, unobtrusive, and thorough down to the last detail. Whether re-architecting legacy systems for better performance or crafting detail-oriented interfaces for the web, my goal is clarity.
                  </p>
                  <p>
                     Currently delivering scalable solutions using React, TypeScript, and Python, while applying a disciplined UX practice to every layer of the experience.
                  </p>
               </div>
            </div>
         </section>

         {/* Technical Specs */}
         <section>
             <SectionHeader title="Technical Specifications" />
             <div className="border-t-2 border-portfolio-text mt-2 bg-white shadow-sm border-b border-gray-200">
                 <SpecRow label="Frontend Architecture" value="React, TypeScript, Next.js, Vue, State Management (Redux/Zustand)" />
                 <SpecRow label="Backend Systems" value="Python (Django/FastAPI), Node.js, PostgreSQL, Redis" />
                 <SpecRow label="DevOps & Cloud" value="Docker, AWS (EC2, S3, Lambda), CI/CD, Linux Administration" />
                 <SpecRow label="UI / UX Engineering" value="Tailwind CSS, Framer Motion, Accessibility (WCAG), Design Systems" />
                 <SpecRow label="Testing Protocols" value="Jest, Cypress, TestCafe, PyTest" />
                 <SpecRow label="Design Tools" value="Figma, Adobe Creative Suite, Blender" />
             </div>
         </section>

          {/* Education & Certs */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div>
                <SectionHeader title="Education" />
                <div className="space-y-8 mt-2">
                   <div className="border-l-4 border-gray-200 pl-4">
                      <h3 className="font-bold text-lg text-portfolio-text">Master's in Education & Tech</h3>
                      <p className="text-gray-500">University of São Paulo (USP)</p>
                      <p className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-wide">Focus on Digital Learning Systems</p>
                   </div>
                   <div className="border-l-4 border-gray-200 pl-4">
                      <h3 className="font-bold text-lg text-portfolio-text">B.S. Analysis & Systems Dev</h3>
                      <p className="text-gray-500">FATEC</p>
                   </div>
                </div>
             </div>
             <div>
                <SectionHeader title="Languages" />
                <div className="border-t border-gray-200 mt-4">
                    <SpecRow label="Portuguese" value="Native" />
                    <SpecRow label="English" value="Fluent / Professional" />
                    <SpecRow label="Spanish" value="Intermediate" />
                </div>
             </div>
          </section>
      </div>
   )
}

export default About;