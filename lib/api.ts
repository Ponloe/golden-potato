const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface Movie {
  ID: number;
  title: string;
  available_seats: number;
  CreatedAt: string;
  UpdatedAt: string;
}

export const movieApi = {
  getMovies: async (): Promise<Movie[]> => {
    const res = await fetch(`${API_BASE_URL}/movies`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch movies');
    return res.json();
  },

  getMovie: async (id: number): Promise<Movie> => {
    const res = await fetch(`${API_BASE_URL}/movies/${id}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch movie');
    return res.json();
  },

  createMovie: async (title: string, availableSeats: number): Promise<Movie> => {
    const res = await fetch(`${API_BASE_URL}/movies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, available_seats: availableSeats }),
    });
    if (!res.ok) throw new Error('Failed to create movie');
    return res.json();
  },

  decreaseSeats: async (id: number, quantity: number): Promise<any> => {
    const res = await fetch(`${API_BASE_URL}/movies/${id}/decrease`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity }),
    });
    if (!res.ok) throw new Error('Failed to decrease seats');
    return res.json();
  },
};