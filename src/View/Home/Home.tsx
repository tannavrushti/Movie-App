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
    const [search,setSearch] = useState<string>("")

    const randomSearch = ["movie","action","batman","avengers","spiderman","harry"];

     const fetchMovies=async(query:string) =>{
         const response = await fetch(`https://www.omdbapi.com/?apikey=196fbf90&s=${query}` )
        const data = await response.json();
        if(data.Search){
            setMovies(data.Search);
            console.log(data);
        } else{
            setMovies([]);
        }  
    } 
    
   useEffect (() => {
      const random = randomSearch[Math.floor(Math.random()*randomSearch.length)];
      fetchMovies(random);
    },[])

    const handleSearch = () => {
        if(!search) return;
        fetchMovies(search);
    };
 
return(

         <div className='p-6'>
           <div className='flex gap-2 mt-1'>
            <input type="text" placeholder="Search Movies" value={search}
            onChange={(e)=>setSearch (e.target.value)}
            className="w-96 px-4 py-2 border flex justify-end rounded-lg outline-none"/>
           <button onClick={handleSearch} className='border bg-blue-700 px-3 py-1 text-white rounded'>Search</button>  
           </div>
          
           <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-3 gap-6'>
                {movies.map((movie:Movie) => (
                    <Card key={movie.imdbID}
                          imdbID={movie.imdbID}
                          Title ={movie.Title}
                          Year ={movie.Year}
                          Poster ={movie.Poster}/>
                ))}
            </div>

        </div>
    
    )
}
export default Home
            