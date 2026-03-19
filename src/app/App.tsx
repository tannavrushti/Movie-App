import {Routes,Route} from 'react-router-dom'
import Navbar from '../Components/Navbar/Navbar'
import Home from '../View/Home/Home'
import { FavouriteProvider } from '../Context/FavouriteContext'
import Favourite from '../View/Favourite/Favourite'
import MovieDetails from '../View/Movie/MovieDetails'





function App() {
  
  
  return (
    <>
   <FavouriteProvider>

     
    
     <Navbar/>

     

    <Routes>
     <Route path="/" element={<Home/>}/>
     <Route path="/favourite" element={<Favourite/>}/>
     <Route path="/movie/:id" element={<MovieDetails/>}/>
    </Routes>
    
     
    </FavouriteProvider>
    </>
  )          
}

export default App
