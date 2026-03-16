import { useState,useEffect } from 'react'
import Card from '../../Components/Card/Card'


type Movie = {
     Title:string
    Year:string
    imdbID :string
    Type : string
    Poster : string
}


function Home() {
    const[movies,setMovies]=useState<Movie[]>([]);
   
   
    useEffect (() => {
        async function fetchMovies() {
          const response = await fetch("http://www.omdbapi.com/?apikey=196fbf90&s=movie" )
                const data = await response.json();
                if(data.Search){
                    setMovies(data.Search);
                    console.log(data);
                }   
            
            
        }

         fetchMovies();
    },[])

     
      return(
        <div className='p-6'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                {movies.map((movie:Movie) => (
                    <Card key={movie.imdbID}
                          imdbID={movie.imdbID}
                          title ={movie.Title}
                          year ={movie.Year}
                          poster ={movie.Poster}/>
                ))}
            </div>
        </div>

      )
}
export default Home
