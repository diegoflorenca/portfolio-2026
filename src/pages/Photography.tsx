import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PHOTOS = [
  {
    id: 1,
    url: 'https://picsum.photos/id/1011/1200/900',
    title: 'Harbor Quiet',
    location: 'Vancouver',
    year: '2024'
  },
  {
    id: 2,
    url: 'https://picsum.photos/id/1015/1200/900',
    title: 'Drift Lines',
    location: 'Tofino',
    year: '2023'
  },
  {
    id: 3,
    url: 'https://picsum.photos/id/1024/1200/900',
    title: 'Glass Horizon',
    location: 'Seattle',
    year: '2022'
  },
  {
    id: 4,
    url: 'https://picsum.photos/id/1039/1200/900',
    title: 'Soft Industrial',
    location: 'Vancouver',
    year: '2024'
  },
  {
    id: 5,
    url: 'https://picsum.photos/id/1040/1200/900',
    title: 'Quiet Geometry',
    location: 'Portland',
    year: '2021'
  },
  {
    id: 6,
    url: 'https://picsum.photos/id/1043/1200/900',
    title: 'Neutral Tones',
    location: 'Victoria',
    year: '2023'
  },
  {
    id: 7,
    url: 'https://picsum.photos/id/1050/1200/900',
    title: 'Negative Space',
    location: 'Whistler',
    year: '2022'
  },
  {
    id: 8,
    url: 'https://picsum.photos/id/1060/1200/900',
    title: 'Rain Studies',
    location: 'Vancouver',
    year: '2024'
  },
  {
    id: 9,
    url: 'https://picsum.photos/id/1069/1200/900',
    title: 'Warm Concrete',
    location: 'Seattle',
    year: '2021'
  },
  {
    id: 10,
    url: 'https://picsum.photos/id/1074/1200/900',
    title: 'Night Transit',
    location: 'Toronto',
    year: '2022'
  },
  {
    id: 11,
    url: 'https://picsum.photos/id/1080/1200/900',
    title: 'Morning Grid',
    location: 'Vancouver',
    year: '2023'
  },
  {
    id: 12,
    url: 'https://picsum.photos/id/1084/1200/900',
    title: 'Still Light',
    location: 'Kelowna',
    year: '2020'
  }
];

const Photography = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = PHOTOS[activeIndex];

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length);
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % PHOTOS.length);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="space-y-10">
      <section className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Photography</p>
            <h1 className="text-4xl md:text-5xl font-bold text-portfolio-text mt-2">Analog Studies</h1>
            <p className="mt-3 text-gray-600 max-w-2xl text-lg font-light">
              A focused collection of 12 frames centered on light, material, and quiet composition.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length)}
              className="inline-flex items-center justify-center w-11 h-11 border border-gray-300 bg-white hover:border-portfolio-accent hover:text-portfolio-accent transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % PHOTOS.length)}
              className="inline-flex items-center justify-center w-11 h-11 border border-gray-300 bg-white hover:border-portfolio-accent hover:text-portfolio-accent transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-8 items-start">
          <div className="bg-white border border-gray-200 shadow-sm">
            <div className="overflow-hidden">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">Featured Frame</p>
                <h2 className="text-2xl font-semibold text-portfolio-text mt-1">{activePhoto.title}</h2>
                <p className="text-gray-500 text-sm font-mono mt-1">{activePhoto.location} — {activePhoto.year}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-gray-400">Frame</span>
                <span className="text-sm font-mono bg-gray-100 px-3 py-1 border border-gray-200">
                  {String(activeIndex + 1).padStart(2, '0')}/{PHOTOS.length}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 shadow-sm p-5 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Navigation</p>
              <p className="text-sm text-gray-600 mt-2">Use arrow keys or select a frame below.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
              {PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`border transition-all text-left ${
                    index === activeIndex
                      ? 'border-portfolio-accent shadow-sm'
                      : 'border-gray-200 hover:border-portfolio-accent'
                  }`}
                >
                  <img src={photo.url} alt={photo.title} className="w-full aspect-square object-cover" />
                  <div className="px-2 py-2">
                    <p className="text-xs font-semibold text-portfolio-text">{photo.title}</p>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{photo.location}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Photography;