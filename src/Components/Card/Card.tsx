import { useContext } from "react"
import { FavouriteContext } from "../../Context/FavouriteContext"
import { useNavigate } from "react-router-dom"


type Props = {
    imdbID:string
    Title :string
    Year :string 
    Poster :string
    
}

function Card({imdbID,Title,Year,Poster}:Props) {
   
  const context = useContext(FavouriteContext)

 if(!context) return null

 const {addFavourite } = context

 const navigate = useNavigate();
 return (
        
        <div className="bg-gray-300 dark:bg-gray-900 rounded-lg shadow-md p-3 w-80">
            <img src={Poster}  alt ={Title} className="rounded-md h-80 w-full object-cover" />
            <h2 className="font semi-bold mt-2 dark:text-white
            ">{Title}</h2>
            <p className="text-gray-500">{Year}</p>
            <div className="flex gap-8 mt-2 text-sm">
            <button onClick={()=> addFavourite({imdbID,Title,Year,Poster})} className="cursor-pointer text-red-600">⁠❤️</button>
                  
             <button onClick={() => navigate(`/movie/${imdbID}`)}   className="text-blue-500 ">Details</button>
             </div>
        </div>

     
    );
}
export default Card;