import type { MovieType } from "../types/movieType";

export default function MoviesList({ data }: { data: MovieType[] }) {
  return (
    <>
      {data.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <ul className="movies-list">
          {data.map((movie: MovieType) => (
            <li key={movie.imdbID}>
              <h3 className="movie-title">{movie.Title}</h3>
              <p>{movie.Year}</p>
              <img src={movie.Poster} alt={`${movie.Title} Poster`} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
