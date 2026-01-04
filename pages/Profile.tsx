import React, { useState, useEffect } from 'react';
import { AuthState, ImagePost } from '../types';
import { MockAPI } from '../services/mockData';
import { MasonryGrid } from '../components/MasonryGrid';
import { analyzeImageWithGemini } from '../services/gemini';
import { useNavigate } from 'react-router-dom';

interface ProfileProps {
  auth: AuthState;
}

export const ProfilePage: React.FC<ProfileProps> = ({ auth }) => {
  const navigate = useNavigate();
  const [myImages, setMyImages] = useState<ImagePost[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Upload State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploadTags, setUploadTags] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (!auth.isAuthenticated || !auth.user) {
      navigate('/login');
      return;
    }
    setMyImages(MockAPI.getUserImages(auth.user.username));
  }, [auth, navigate]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAIAnalysis = async () => {
    if (!previewUrl) return;

    setIsAnalyzing(true);
    const base64Data = previewUrl.split(',')[1];
    const mimeType = selectedFile?.type || 'image/jpeg';

    const result = await analyzeImageWithGemini(base64Data, mimeType);

    setUploadTitle(result.title);
    setUploadDesc(result.description);
    setUploadTags(result.tags.join(', '));
    setIsAnalyzing(false);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.user || !previewUrl) return;

    const newPost: ImagePost = {
      id: Date.now().toString(),
      userId: auth.user.id,
      username: auth.user.username,
      url: previewUrl,
      title: uploadTitle || 'Untitled',
      description: uploadDesc,
      tags: uploadTags.split(',').map(t => t.trim()),
      createdAt: Date.now()
    };

    MockAPI.uploadImage(newPost);
    setMyImages([newPost, ...myImages]);

    // Reset
    setIsUploading(false);
    setSelectedFile(null);
    setPreviewUrl(null);
    setUploadTitle('');
    setUploadDesc('');
    setUploadTags('');
  };

  // ✅ DELETE IMAGE
  const handleDeleteImage = (id: string) => {
    const confirmDelete = window.confirm('Delete this image permanently?');
    if (!confirmDelete) return;

    MockAPI.deleteImage(id);
    setMyImages(prev => prev.filter(img => img.id !== id));
  };

  if (!auth.user) return null;

  return (
    <div className="min-h-screen pt-20 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center gap-8 mb-12 bg-surface/50 p-8 rounded-2xl border border-white/5">
        <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-surface ring-2 ring-white/10">
          <img
            src={auth.user.avatar}
            alt={auth.user.username}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl font-bold text-white mb-2">
            {auth.user.username}
          </h1>
          <p className="text-secondary max-w-lg mb-4">
            {auth.user.bio}
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <div className="bg-background px-4 py-2 rounded-lg border border-white/5">
              <span className="font-bold text-white block">
                {myImages.length}
              </span>
              <span className="text-xs text-secondary uppercase tracking-wider">
                Posts
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsUploading(!isUploading)}
          className="bg-accent hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg shadow-blue-500/20"
        >
          {isUploading ? 'Close Upload' : 'Upload Image'}
        </button>
      </div>

      {/* ✅ UPLOAD FORM (RESTORED) */}
      {isUploading && (
        <div className="mb-12 bg-surface p-6 rounded-2xl border border-white/10 animate-fade-in-down">
          <h2 className="text-xl font-bold text-white mb-6">
            Create New Post
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Preview */}
            <div className="space-y-4">
              <div className="border-2 border-dashed border-white/10 rounded-xl h-64 flex items-center justify-center relative overflow-hidden bg-background">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                )}
              </div>

              {previewUrl && (
                <button
                  type="button"
                  onClick={handleAIAnalysis}
                  disabled={isAnalyzing}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold disabled:opacity-50"
                >
                  {isAnalyzing ? 'Analyzing...' : '✨ Auto-Fill with Gemini AI'}
                </button>
              )}
            </div>

            {/* Form */}
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <input
                type="text"
                value={uploadTitle}
                onChange={e => setUploadTitle(e.target.value)}
                placeholder="Title"
                className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 text-white"
                required
              />

              <textarea
                value={uploadDesc}
                onChange={e => setUploadDesc(e.target.value)}
                placeholder="Description"
                className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 text-white h-24"
              />

              <input
                type="text"
                value={uploadTags}
                onChange={e => setUploadTags(e.target.value)}
                placeholder="Tags (comma separated)"
                className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 text-white"
              />

              <button
                type="submit"
                disabled={!previewUrl}
                className="w-full bg-white text-black font-bold py-3 rounded-xl disabled:opacity-50"
              >
                Publish Post
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Gallery */}
      <h2 className="text-xl font-bold text-white mb-6 pl-2 border-l-4 border-accent">
        My Gallery
      </h2>

      <MasonryGrid
        images={myImages}
        showDelete
        onDelete={handleDeleteImage}
      />
    </div>
  );
};
