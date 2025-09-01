import React from 'react'
import '../Css/MovieCard.css'

const MovieCard = ({movie}) => {
  return (
    <div className='moviecard'>
        <div className="moviePoster">
            <img className=" movieImg" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <div className="movieOverlay">
                <button className='favouritebtn'>♥</button>
            </div>
        </div>

        <div className="movieinfo">
            <h4>{movie.title}</h4>
            <p>{movie.release_date?.split("-")[0]}</p>
        </div>
    </div>
  )
}

export default MovieCard