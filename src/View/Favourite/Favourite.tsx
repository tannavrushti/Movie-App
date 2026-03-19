import { useContext } from "react";
import { FavouriteContext } from "../../Context/FavouriteContext";



function Favourite() {

  const context = useContext(FavouriteContext);

  if(!context) return <h2>No Favourites yet</h2>;

  const { favourites,removeFavourite} = context;

  if(favourites.length === 0) {
       return <h2>No Favourites yet</h2>
  }


  return (
 
    
   <div className=" flex flex-wrap gap-4 card-container">
      {favourites.map((movie) => (
        <div className="bg-gray-300 dark:bg-gray-900 rounded-lg shawdow-md mt-3 p-3 w-[300px]" key={movie.imdbID}>

          <img src={movie.Poster} alt={movie.Title} className="rounded-md h-80 w-full object-cover"/> 
          <h3 className="font semi-bold mt-2 dark:text-white">{movie.Title}</h3>
          <p className="text-gray-500">{movie.Year}</p>
          <button className="bg-red-600 text-white mt-2 rounded-sm px-2 py-2" onClick={() => removeFavourite(movie.imdbID)}>
            Remove
          </button>
          
    
        </div>
      ))} 
    </div> 
  );
}

export default Favourite;