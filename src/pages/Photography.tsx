import { Suspense, useState, useEffect } from 'react';
import { Scene } from '../components/3d/Scene';
import { Loader } from 'lucide-react';

const PHOTOS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  url: `https://picsum.photos/id/${50 + i}/600/600`,
  caption: `Memory Sequence #${i+104}`
}));

const MobileGallery = () => (
  <div className="max-w-7xl mx-auto p-4 grid grid-cols-2 gap-4 pb-20">
    {PHOTOS.map(photo => (
      <div key={photo.id} className="bg-white p-3 shadow-sm border border-gray-200">
         <img src={photo.url} alt={photo.caption} className="w-full aspect-square object-cover mb-3 grayscale hover:grayscale-0 transition-all duration-500" />
         <p className="text-[10px] text-center font-mono text-gray-500 uppercase tracking-widest">{photo.caption}</p>
      </div>
    ))}
     <div className="col-span-2 text-center py-8">
        <p className="text-xs text-gray-400 uppercase">View on Desktop for 3D Experience</p>
     </div>
  </div>
);

const Photography = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="h-[calc(100vh-64px)] w-full bg-portfolio-bg relative overflow-hidden">
      {isMobile ? (
         <div className="h-full overflow-y-auto">
             <MobileGallery />
         </div>
      ) : (
         <Suspense fallback={<div className="flex items-center justify-center h-full"><Loader className="animate-spin text-portfolio-accent" /></div>}>
            <Scene />
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-6 py-3 border border-gray-200 shadow-sm pointer-events-none select-none rounded-full">
               <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  Click to Pickup • Drag Background to Rotate
               </p>
            </div>
         </Suspense>
      )}
    </div>
  );
};

export default Photography;