import { createContext, useState,useEffect, type ReactNode } from "react";

type Movie= {
  imdbID:string
  Title:string
  Year:string
  Poster:string
}
type FavouriteContext={
  favourites:Movie[]
  addFavourite:(movie:Movie)=>void;
  removeFavourite:(id:string)=>void;
  
}
type Props={
  children:ReactNode

}


export const FavouriteContext = createContext<FavouriteContext|null>(null);

export const FavouriteProvider = ({ children }:Props) => {

  const data=localStorage.getItem("favourites");

  const [favourites, setFavourites] = useState<Movie[]>(
   data?JSON.parse(data):[]);
  

 useEffect(()=>{
    localStorage.setItem("favourites",JSON.stringify(favourites));
 },[favourites])
  
 const addFavourite = (movie:Movie) => {
    setFavourites((prev) => {

   const alreadyExist = prev.some((item) => item.imdbID === movie.imdbID)

  if(alreadyExist) {
   return prev;
  }

 return [...prev,movie];
   })
  };

  const removeFavourite = (id:string) => {
    setFavourites((prev) => prev.filter((movie) => movie.imdbID !== id));
 };
 


  return (
    <FavouriteContext.Provider value={{ favourites, addFavourite,removeFavourite }}>
      {children}
    </FavouriteContext.Provider>
  );
};