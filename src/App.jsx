import { NavLink, Route, Router, Routes } from 'react-router-dom';
import '../src/Css/App.css'
import MovieCard from './Components/MovieCard'
import Home from './pages/Home';
import Favourite from './pages/Favourite';
import Navbar from './Components/navbar';



function App() {
  
  // let movieCount=1;



  return (
    <>
      
      <Navbar />
      
      {/* {movieCount===1 && <MovieCard movie={{title:"spider-man" , releaseDate:"2024"}}/>}              Condition Rendering */}
      <main >
      
        <Routes>
          <Route  path='' element={<Home />}/>
          <Route path='/favourite' element={<Favourite />}/>
        </Routes>
      </main>
      
      
    </>
  )
}

export default App
