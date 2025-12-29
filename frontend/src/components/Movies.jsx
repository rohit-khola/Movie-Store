import { useEffect, useState } from 'react';
import api from '../utils/api';

function Movies() {
  const [movies, setMovies] = useState([]);
  const [titleSearch, setTitleSearch] = useState('');
  const [genreSearch, setGenreSearch] = useState('');
  const [newMovie, setNewMovie] = useState({
    title: '', genre: [], year: '', director: '', description: ''
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await api.get('/movie');
      setMovies(res.data);
    } catch (err) {
      console.error('Failed to fetch movies');
    }
  };

  const searchByTitle = async () => {
    try {
      const res = await api.get(`/movie/title?title=${titleSearch}`);
      setMovies(res.data.orElse([]));
    } catch (err) {
      console.error('Search failed');
    }
  };

  const searchByGenre = async () => {
    try {
      const genres = genreSearch.split(',').map(g => g.trim());
      const res = await api.post('/movie/genre', genres);
      setMovies(res.data.orElse([]));
    } catch (err) {
      console.error('Search failed');
    }
  };

  const addMovie = async () => {
    try {
      const movieToAdd = { ...newMovie, genre: newMovie.genre.split(',').map(g => g.trim()) };
      await api.post('/movie', movieToAdd);
      fetchMovies();
      setNewMovie({ title: '', genre: [], year: '', director: '', description: '' });
    } catch (err) {
      console.error('Add failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl mb-4">Movies</h2>

      {/* Add Movie Form */}
      <div className="mb-8">
        <h3 className="text-xl mb-2">Add New Movie</h3>
        <input
          type="text"
          placeholder="Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Genres (comma-separated)"
          value={newMovie.genre}
          onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Year"
          value={newMovie.year}
          onChange={(e) => setNewMovie({ ...newMovie, year: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Director"
          value={newMovie.director}
          onChange={(e) => setNewMovie({ ...newMovie, director: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
        />
        <textarea
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
          className="w-full mb-2 p-2 border rounded"
        />
        <button onClick={addMovie} className="bg-green-500 text-white p-2 rounded">
          Add Movie
        </button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by Title"
          value={titleSearch}
          onChange={(e) => setTitleSearch(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <button onClick={searchByTitle} className="bg-blue-500 text-white p-2 rounded mr-2">
          Search Title
        </button>
        <input
          type="text"
          placeholder="Search by Genres (comma-separated)"
          value={genreSearch}
          onChange={(e) => setGenreSearch(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <button onClick={searchByGenre} className="bg-blue-500 text-white p-2 rounded">
          Search Genre
        </button>
      </div>

      {/* Movie List */}
      <ul>
        {movies.map((movie) => (
          <li key={movie.id} className="mb-4 p-4 border rounded">
            <h3 className="text-xl">{movie.title} ({movie.year})</h3>
            <p>Director: {movie.director}</p>
            <p>Genres: {movie.genre.join(', ')}</p>
            <p>{movie.description}</p>
            {/* Add to Favorites button - implement later */}
            <button className="bg-yellow-500 text-white p-1 rounded mt-2">
              Add to Favorites
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Movies;
