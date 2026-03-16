import { useContext } from "react";
import { FavouriteContext } from "../../Context/FavouriteContext";


function Favourite() {

  const context = useContext(FavouriteContext);

  if(!context) return <h2>No Favourites yet</h2>;

  const { favourites,removeFavourite} = context;

 


  return (
    <div className="grid grid-cols-4 gap-4 p-4">

      {favourites.length === 0? (<h2>No favourite Yet</h2> ):


     (favourites.map((movie: any) => (
        <div key={movie.imdbID}>

          <img src={movie.Poster}  alt={movie.Title} className="rounded-md h-80 w-full object-cover"/>
          <h2>{movie.Title}</h2>
          <p>{movie.Year}</p>

          <button onClick={() =>  removeFavourite(movie.imdbID) }
          className='bg-red-500 text-white px-3 py-1 mt-2'>Remove</button>
        
          

        </div>
      ))
      )}

    </div>
  );
}

export default Favourite;