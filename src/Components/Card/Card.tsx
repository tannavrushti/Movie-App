import { useContext } from "react"
import { FavouriteContext } from "../../Context/FavouriteContext"


type Props = {
    imdbID:string
    title :string
    year :string 
    poster :string
    
}

function Card({imdbID,title,year,poster}:Props) {
   
  const context = useContext(FavouriteContext)

 if(!context) return null

 const {addFavourite } = context


 
 return (
        
        <div className="bg-gray-300 dark:bg-gray-900 rounded-lg shadow-md p-3 w-80">
            <img src={poster}  alt ={title} className="rounded-md h-80 w-full object-cover" />
            <h2 className="font semi-bold mt-2 dark:text-white">{title}</h2>
            <p className="text-gray-500">{year}</p>
            <div className="flex gap-8 mt-2 text-sm">
                <button onClick={()=> addFavourite({imdbID,title,year,poster})} className="cursor-pointer text-red-600">⁠❤️</button>
                  
                <button className="text-blue-500 w-full">Details</button>
                
            </div>
        </div>

     
    );
}
export default Card;