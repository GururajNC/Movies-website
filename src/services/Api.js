const Api_Key='0528bc3551ce91de155f72c940b2d51e'
const Base_Url='https://api.themoviedb.org/3';


export const getPopularMovies=async ()=>{
    const response= await fetch(`${Base_Url}/movie/popular?api_key=${Api_Key}`);
    const data= await response.json();
    return data.results;
}


export const searchMovies=async (query)=>{
    const response= await fetch(`${Base_Url}/search/movie?api_key=${Api_Key}&query=${encodeURIComponent(query)}`
);
    const data= await response.json();
    return data.results;
}

