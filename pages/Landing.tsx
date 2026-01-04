import React, { useEffect, useState } from 'react';
import { MasonryGrid } from '../components/MasonryGrid';
import { ImagePost } from '../types';
import { MockAPI } from '../services/mockData';

export const LandingPage: React.FC = () => {
  const [images, setImages] = useState<ImagePost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetch delay
    const loadData = () => {
      const data = MockAPI.getAllImages();
      setImages(data);
      setLoading(false);
    };
    
    // Tiny timeout to ensure mount animation smoothness if we had one
    const timer = setTimeout(loadData, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
  Discover. Share. <span className="text-accent">Create</span>
</h1>
<p className="text-secondary max-w-2xl mx-auto text-lg">
  A creative hub for photographers, artists, and designers.
</p>
      </div>

      <div className="max-w-[1600px] mx-auto">
        {loading ? (
           <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 p-4">
             {[...Array(8)].map((_, i) => (
               <div key={i} className="bg-surface animate-pulse rounded-xl h-64 w-full"></div>
             ))}
           </div>
        ) : (
          <MasonryGrid images={images} />
        )}
      </div>
    </div>
  );
};
