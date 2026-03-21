import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

type Movie={
  Title:string 
  Year:string 
  Genre:string
  Director:string
  Actors:string 
  Poster:string
  Plot:string
}


function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<Movie|null>(null)

  useEffect(() => {
    const fetchDetails = async () => {
    const response = await fetch(`http://www.omdbapi.com/?apikey=196fbf90&i=${id}`)
       const data = await response.json();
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