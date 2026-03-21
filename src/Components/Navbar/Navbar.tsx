import { useState,useEffect } from 'react'
import  {Link} from 'react-router-dom'

function Navbar ()  {
  
  const [darkMode, setDarkMode] = useState<boolean>(() =>{
  const save=localStorage.getItem("darkMode");
   return save?JSON.parse(save):false;
  })
  
  useEffect(()=> {
    localStorage.setItem("darkMode" ,JSON.stringify(darkMode))
   },[darkMode])
  
   const toggleDarkMode = () => {
     setDarkMode(!darkMode)
  };
 
  useEffect(() => {
   if(darkMode) {
      document.documentElement.classList.add("dark")
      }else{
      document.documentElement.classList.remove("dark")
     }

     },[darkMode])

  return (
    <nav className="flex justify-between items-center w-full mr-auto px-8 py-4 bg-white shadow-md dark:bg-gray-900">
       <div className='flex items-center gap-4 '>
      <Link to="/">
       <h1 className="text-2xl font-bold text-black dark:text-pink-600">Home</h1></Link>
       <Link to="/favourite" className='font-bold text-2xl  dark:text-pink-600 '>Favourite</Link>
      </div>

       <div className='flex gap-2 ml-auto'>
            <input type="text" placeholder="Search" 
            className="w-96 px-4 py-2 border flex justify-end rounded-lg outline-none"/>
       </div>

      
      
      <div className="flex items-center gap-3">
        <span className="text-black dark:text-pink-600">
          Dark Mode
        </span>

        <button
          onClick={toggleDarkMode}
          className="w-12 h-6 flex items-center bg-gray-300 rounded-full p-1">
          <div className={darkMode?"bg-white w-4 h-4 rounded-full translate-x-6":"bg-white w-4 h-4 rounded-full "}>
          </div> 
              
        </button>

      </div>

    </nav>
  );
}

export default Navbar