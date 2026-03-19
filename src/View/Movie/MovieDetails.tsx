import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";


function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    const fetchDetails = async () => {
    const res = await fetch(`http://www.omdbapi.com/?apikey=196fbf90&i=${id}`)
       const data = await res.json();
       setMovie(data);
    }
   fetchDetails();   
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className= "p-6 object-cover">
      <img src={movie.Poster} alt="" />
      <h1>{movie.Title}</h1>
      <p>{movie.Year}</p>
      <p>{movie.Plot}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Director:</b> {movie.Director}</p>
      <p><b>Actors:</b> {movie.Actors}</p>
    </div>
  );
}

export default MovieDetails;