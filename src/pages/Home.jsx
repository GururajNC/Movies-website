import React, { useEffect, useState } from 'react'
import MovieCard from '../Components/MovieCard'
import '../Css/Home.css'
import { getPopularMovies } from '../services/Api'

const Home = () => {

// const movie=getPopularMovies();
const [movie, setMovie] = useState([]);
const [error, setError] = useState(null);
const [laoding, setlaoding] = useState(true);


useEffect(()=>{
    const loadingPopularMovies=async()=>{
        try{
            console.log(getPopularMovies())
            const PopularMovies= await getPopularMovies();
            setMovie(PopularMovies);
        }catch(err){
            console.log(err);
            setError("failed to load error...");
        }
        finally{
            setlaoding(false);
        }
    }
    loadingPopularMovies();
},[])




const searchHandler = async(e) => {
    e.preventDefault()
    
    if (!searchQuery.trim()) return
    if (laoding) return

    setlaoding(true)
    try {
        const searchResults = await searchMovies(searchQuery)
        setMovie(searchResults)
        setError(null)
    } catch (err) {
        console.log(err)
        setError("Failed to search movies...")
    } finally {
        setlaoding(false)
    }
};
const [searchQuery, setsearchQuery] = useState("")      //   mistake i did - > const [searchQuery, setsearchQuery] = useState([])    


  return (
    <div className='body'>
        <form onSubmit={searchHandler} className='form'>
            <input className='input' 
                type="text" 
                placeholder='Search movie' 
                value={searchQuery}
                onChange={(e)=>{
                    setsearchQuery(e.target.value)
                }}
            />
            <button className='searchBtn'>Search</button>
        </form>

        {error && <div className='error-msg'>{error}</div>}

        {laoding? <div className='loading-data'> Loading.....</div>: 
        <div className="moviecover">
                {movie.map((movie)=>(
             /* movie.title.toLowerCase().startsWith(searchQuery) && */ <MovieCard movie={movie} key={movie.id}/>
                )  
        )} 
        </div>}
        
        
    </div>
  )
}

export default Home