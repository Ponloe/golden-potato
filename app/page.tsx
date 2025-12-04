'use client';

import { useState, useEffect } from 'react';
import { movieApi, Movie } from '../lib/api';
import Link from 'next/link';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMovie, setNewMovie] = useState({ title: '', available_seats: 50 });

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const data = await movieApi.getMovies();
      setMovies(data);
    } catch (error) {
      console.error('Failed to load movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMovie = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await movieApi.createMovie(newMovie.title, newMovie.available_seats);
      setNewMovie({ title: '', available_seats: 50 });
      setShowAddModal(false);
      loadMovies();
    } catch (error) {
      console.error('Failed to add movie:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading movies...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold text-white">🎬 MovieBox</h1>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              + Add Movie
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Now Showing</h2>
          <p className="text-gray-400">{movies.length} movies available</p>
        </div>

        {/* Movie Grid - Letterboxd Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <Link
              key={movie.ID}
              href={`/movie/${movie.ID}`}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[2/3] bg-gray-800 rounded-lg overflow-hidden shadow-xl transition-transform group-hover:scale-105">
                {/* Placeholder for movie poster */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900">
                  <span className="text-6xl">🎬</span>
                </div>
                
                {/* Seats badge */}
                <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm font-semibold">
                  {movie.available_seats} seats
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-end p-4 opacity-0 group-hover:opacity-100">
                  <div className="text-white">
                    <p className="text-sm font-semibold">View Details →</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-3">
                <h3 className="text-white font-semibold truncate group-hover:text-green-400 transition-colors">
                  {movie.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {movie.available_seats} available
                </p>
              </div>
            </Link>
          ))}
        </div>

        {movies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No movies available yet.</p>
            <p className="text-gray-500 mt-2">Click "Add Movie" to get started!</p>
          </div>
        )}
      </main>

      {/* Add Movie Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg p-8 max-w-md w-full border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">Add New Movie</h2>
            <form onSubmit={handleAddMovie}>
              <div className="mb-4">
                <label className="block text-gray-300 mb-2 font-semibold">Movie Title</label>
                <input
                  type="text"
                  value={newMovie.title}
                  onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none"
                  placeholder="Enter movie title..."
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-300 mb-2 font-semibold">Available Seats</label>
                <input
                  type="number"
                  value={newMovie.available_seats}
                  onChange={(e) => setNewMovie({ ...newMovie, available_seats: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none"
                  min="0"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Add Movie
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}