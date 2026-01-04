import React from 'react';
import { ImagePost } from '../types';

interface MasonryGridProps {
  images: ImagePost[];
  showDelete?: boolean;
  onDelete?: (id: string) => void;
}

export const MasonryGrid: React.FC<MasonryGridProps> = ({
  images,
  showDelete,
  onDelete
}) => {
  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
      {images.map(image => (
        <div
          key={image.id}
          className="mb-4 break-inside-avoid relative group rounded-xl overflow-hidden bg-background border border-white/5"
        >
          {/* IMAGE */}
          <img
            src={image.url}
            alt={image.title}
            className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* HOVER OVERLAY (MAIN PAGE EFFECT) */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
            <div className="p-4">
              <h3 className="text-white font-semibold text-sm">
                {image.title}
              </h3>
              <p className="text-white/80 text-xs">
                @{image.username}
              </p>
            </div>
          </div>

          {/* DELETE BUTTON (PROFILE PAGE ONLY) */}
          {showDelete && (
            <button
              onClick={() => onDelete?.(image.id)}
              className="absolute top-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              🗑 Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
};
