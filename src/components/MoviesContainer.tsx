import MoviesList from "./MoviesList";
import SearchComponent from "./SearchComponent";
import { getMovies } from "../utils/getMovies";
import { useEffect, useState } from "react";

export default function MoviesContainer() {
  const [data, setData] = useState([]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get("query") as string;

    const movies = await getMovies(query);
    setData(movies);
  };

  useEffect(() => {
    console.log("Películas actualizadas:", data);
  }, [data]);

  return (
    <div>
      <SearchComponent submit={handleSubmit} />
      <MoviesList data={data} />
    </div>
  );
}
