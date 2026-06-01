import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    loadMovies();
  }, []);

  async function loadMovies() {
    const response = await fetch("/api/movies");
    const data = await response.json();
    setMovies(data);
  }

  async function loadMovie(id) {
    const response = await fetch(`/api/movies/${id}`);
    const data = await response.json();
    setSelectedMovie(data);
  }

  if (selectedMovie) {
    return (
      <div className="container">
        <button onClick={() => setSelectedMovie(null)}>
          Back to Movies
        </button>

        <h1>{selectedMovie.title}</h1>

        {Object.entries(selectedMovie).map(([key, value]) => {
          let displayValue = value;

          if (key === "release_date" && value) {
            const parts = value.split("/");
            const date = new Date(
              `20${parts[2]}`,
              parts[1] - 1,
              parts[0]
            );
            displayValue = date.toLocaleDateString();
          }

          if (key === "runtime") {
            displayValue = `${value} minutes`;
          }

          return (
            <p key={key}>
              <strong>{key}:</strong> {String(displayValue)}
            </p>
          );
        })}
      </div>
    );
  }

  return (
    <div className="container">
      <h1><h1>🎬 Movie Explorer</h1></h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => loadMovie(movie.id)}
          >
            <h2>{movie.title}</h2>

            <p>{movie.tagline}</p>

            <p>
              <strong>
                Rating: {movie.vote_average}/10
              </strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;