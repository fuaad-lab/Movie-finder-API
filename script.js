const APIKEY = '42cdc65c8243b6a11477f055aa6a1d4c';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';


// Dom Element
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const movieGrid = document.getElementById('movie-grid');
const loadingElemnt = document.getElementById('loading');
const noResultsElement = document.getElementById('no-results');
const movieModal = document.getElementById('movie-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.getElementById('close-btn');


document.addEventListener('DOMContentLoaded', async () => {
    await fechPopularMovies();
});

// Event Listeners

async function fechPopularMovies() {
    try{
        const url = `${BASE_URL}/movie/popular?api_key=${APIKEY}&page=1`;
        const response = await fetch(url);

        if(!response.ok) throw new Error('Failed to fetch popular movies'); 

        const data = await response.json();
        displayMovies(data.results);
    }
    catch(error){
        console.log('err', error);
}
}

function displayMovies(movie){
    movieGrid.innerHTML = '';
    if(!movie || movie.length === 0){
        noResultsElement.style.display = 'block';
        movieGrid.style.display = 'none';
        return;
    }
    noResultsElement.style.display = 'none';
    movieGrid.style.display = 'grid';
    movie.forEach((movie) => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <div class ='movie-poster' onclick=' (${movie.id})'>
            <img src="${movie.poster_path ? IMG_URL + movie.poster_path : '' }">
            <div class='movie-rating'>
            <i class="fas fa-star"></i> ${movie.vote_average}
            </div>
            </div> 
            <div class='movie-title'>
            <h3>${movie.title}</h3>
            <p class= 'movie-year'> ${movie.release_date?movie.release_date.substring(0,4) : 'N/A' }</p>
            </div>
            
        `;
        movieGrid.appendChild(movieCard);
    });
}
function showMovieDetails(movieId){
    fetch(`${BASE_URL}/movie/${movieId}?api_key=${APIKEY}`)
    .then((response) => response.json())
    .then((movie) => {
        modalBody.innerHTML = `
        <h2>${movie.title}</h2>
        <p><strong>Release Date:</strong> ${movie.release_date}</p>
        <p><strong>Rating:</strong> ${movie.vote_average}</p>
        <p><strong>Overview:</strong> ${movie.overview}</p>
        `;
        movieModal.style.display = 'block';
    })
    .catch((error) => {
        console.error('Error fetching movie details:', error);
    });
}
closeBtn.addEventListener('click', () => {
    movieModal.style.display = 'none';
});
searchButton.addEventListener('click', async () => {
    const query = searchInput.value.trim();
    if(query === ''){
        movieModal.style.display = 'block';
        return;
    }
    loadingElemnt.style.display = 'block';
    movieGrid.style.display = 'none';
    noResultsElement.style.display = 'none';

    try{
        const url = `${BASE_URL}/search/movie?api_key=${APIKEY}&query=${encodeURIComponent(query)}&page=1`;
        const response = await fetch(url);

        if(!response.ok) throw new Error('Failed to fetch search results'); 

        const data = await response.json();
        displayMovies(data.results);
    }
    catch(error){
        console.log('err', error);
    }
    finally{
        loadingElemnt.style.display = 'none';
    }
});
searchInput.addEventListener('keyup', async (event) => {
     if(event.key === 'Enter'){
        searchButton.click();
    }
});
