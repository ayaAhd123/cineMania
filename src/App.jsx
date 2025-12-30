import React from "react";
import MovieCard  from "./components/MovieCard";
import { CiStar } from "react-icons/ci";
import { useState } from "react";
import "./App.css";
import titanic from "./photo/titanic2012_en_800x1200.jpg"
import interstellar from "./photo/IMG_7648.webp"
import inception from './photo/5307356156_1edf8c1fcb_b.jpg'
import joker from './photo/Joker-Vintage-Movie-Poster-Original_84581bd9_1024x1024.webp'
import avatar from './photo/Avatar_(2009_film)_poster.jpg'
function App(){
  const moviesData= [
  {
    id: 1,
    title: "Avatar",
    rating: "9/10",
    category: "Science-Fiction",
    year: 2009,
    image: avatar
  },
  {
    id: 2,
    title: "Joker",
    rating: "8/10",
    category: "Drama",
    year: 2019,
    image: joker
  },
  {
    id: 3,
    title: "Inception",
    rating: "9/10",
    category: "Action",
    year: 2010,
    image: inception
  },
  {
    id: 4,
    title: "Interstellar",
    rating: "8.5/10",
    category: "Science-Fiction",
    year: 2014,
    image: interstellar
  },
  {
    id: 5,
    title: "Titanic",
    rating: "8/10",
    category: "Romance",
    year: 1997,
    image: titanic
  }
];
const [search,setSearch]= useState("")
const filtrage = moviesData.filter((movie)=>
movie.title.toLowerCase().includes(search.toLowerCase())
) 
return (
  <div className="app-container">
    <input 
      className="search-bar"
      type="text" 
      placeholder="Rechercher votre film préféré..." 
      value={search} 
      onChange={(e) => setSearch(e.target.value)}
    />

    <div className="movie-grid">
      {filtrage.map((movie) => (
        <MovieCard 
          key={movie.id} 
          title={movie.title} 
          rating={movie.rating} 
          genre={movie.category} 
          image={movie.image}
        />
      ))}
    </div>
  </div>
);
}
export default App;