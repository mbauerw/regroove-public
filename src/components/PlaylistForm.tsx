import React, { useState } from 'react';

export interface CreatePlaylistData {
  name: string;
  description: string;
  public: boolean;
}

interface PlaylistFormProps {
  onSubmit: (data: CreatePlaylistData) => void;
}

export default function PlaylistForm({ onSubmit }: PlaylistFormProps) {
  const [formData, setFormData] = useState<CreatePlaylistData>({
    name: '',
    description: '',
    public: false
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="bg-gray-950 rounded-lg shadow-lg p-8 w-full max-w-md border border-gray-800">
      <h2 className="text-2xl font-bold text-neutral-200 mb-6">Create Playlist</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-neutral-200 mb-2">
            Playlist Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-700 rounded-md bg-gray-900/50 text-neutral-200 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            placeholder="Enter playlist name"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-neutral-200 mb-2">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-700 rounded-md bg-gray-900/50 text-neutral-200 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
            placeholder="Enter playlist description"
          />
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="public"
            name="public"
            checked={formData.public}
            onChange={handleChange}
            className="w-4 h-4 text-green-600 bg-gray-900 border-gray-700 rounded focus:ring-green-500 focus:ring-2"
          />
          <label htmlFor="public" className="ml-2 text-sm font-medium text-gray-300">
            Make this playlist public
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-neutral-200 font-semibold py-3 px-4 rounded-md transition duration-200 shadow-md hover:shadow-lg"
        >
          Create Playlist
        </button>
      </form>
    </div>
  );
}