import { createContext, useState } from "react";
import type { ReactNode } from "react";

type Movie= {
  imdbID:string
  title:string
  poster:string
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

  const [favourites, setFavourites] = useState<Movie[]>([]);

  const addFavourite = (movie:Movie) => {
    setFavourites((prev) => [...prev, movie]);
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