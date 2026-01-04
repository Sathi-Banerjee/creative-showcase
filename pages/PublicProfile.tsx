import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ImagePost, User } from '../types';
import { MockAPI } from '../services/mockData';
import { MasonryGrid } from '../components/MasonryGrid';

export const PublicProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [user, setUser] = useState<User | undefined>(undefined);
  const [images, setImages] = useState<ImagePost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (username) {
      const foundUser = MockAPI.getUserByUsername(username);
      setUser(foundUser);
      if (foundUser) {
        setImages(MockAPI.getUserImages(username));
      }
      setLoading(false);
    }
  }, [username]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white gap-4">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="text-secondary">User not found</p>
        <Link to="/" className="text-accent hover:underline">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center mb-12 text-center">
        <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-surface ring-2 ring-white/10 mb-4">
          <img src={user.avatar} alt={user.username} className="h-full w-full object-cover" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">@{user.username}</h1>
        <p className="text-secondary max-w-lg">{user.bio}</p>
      </div>

      <div className="border-t border-white/10 pt-8">
        <MasonryGrid images={images} />
      </div>
    </div>
  );
};
