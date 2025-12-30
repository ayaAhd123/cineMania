import React from "react";
import { CiStar } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

import { useState } from "react";


function MovieCard({ title, rating, image, genre }) {
    const [IsFavorite, setIsFavorite] = useState(false);
    const changer =()=>setIsFavorite(!IsFavorite);
  return (
    <>
<div className={`movie-card ${IsFavorite ? "fav-border" : ""}`}>
  <img src={image} alt={title} />
  <h1>{title}</h1>
  <p><strong><CiStar style={{color:"gold"}} /> {rating}</strong></p>
  <p>{genre}</p>
  <button className="fav-btn" onClick={changer}>
     {IsFavorite ? <FaHeart style={{color:"red", fontSize:"25px"}} /> : <FaHeart style={{color:"white", fontSize:"25px"}} />}
  </button>
    </div>
    </>
  );
}

export default MovieCard;
