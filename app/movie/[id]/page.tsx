'use client';

import { useState, useEffect } from 'react';
import { movieApi, Movie } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function MovieDetail({ params }: { params: { id: string } }) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();

  useEffect(() => {
    loadMovie();
  }, [params.id]);

  const loadMovie = async () => {
    try {
      const data = await movieApi.getMovie(parseInt(params.id));
      setMovie(data);
    } catch (error) {
      console.error('Failed to load movie:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookSeats = async () => {
    if (!movie) return;
    try {
      await movieApi.decreaseSeats(movie.ID, quantity);
      alert(`Successfully booked ${quantity} seat(s)!`);
      loadMovie();
    } catch (error) {
      alert('Failed to book seats. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-2xl text-white">Loading...</div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-white mb-4">Movie not found</p>
          <Link href="/" className="text-green-400 hover:underline">← Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Link href="/" className="text-green-400 hover:underline mb-8 inline-block">
          ← Back to all movies
        </Link>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Movie Poster */}
          <div className="md:col-span-1">
            <div className="aspect-[2/3] bg-gradient-to-br from-purple-900 to-blue-900 rounded-lg flex items-center justify-center shadow-2xl">
              <span className="text-9xl">🎬</span>
            </div>
          </div>

          {/* Movie Info */}
          <div className="md:col-span-2">
            <h1 className="text-5xl font-bold text-white mb-4">{movie.title}</h1>
            
            <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
              <h2 className="text-xl font-semibold text-white mb-4">Availability</h2>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-green-400">
                  {movie.available_seats}
                </div>
                <div className="text-gray-400">
                  <p>seats remaining</p>
                </div>
              </div>
            </div>

            {/* Booking Section */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h2 className="text-xl font-semibold text-white mb-4">Book Tickets</h2>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-gray-300 mb-2">Number of seats</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                    max={movie.available_seats}
                    className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none"
                  />
                </div>
                <button
                  onClick={handleBookSeats}
                  disabled={movie.available_seats === 0}
                  className="px-8 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
                >
                  Book Now
                </button>
              </div>
              {movie.available_seats === 0 && (
                <p className="text-red-400 mt-4">Sorry, this showing is sold out!</p>
              )}
            </div>

            <div className="mt-6 text-gray-400 text-sm">
              <p>Added: {new Date(movie.CreatedAt).toLocaleDateString()}</p>
              <p>Last updated: {new Date(movie.UpdatedAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}