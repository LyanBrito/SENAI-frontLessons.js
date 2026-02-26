const loadingContent = document.querySelector('#loading');
const error = document.querySelector('#error');
const pokemonContent = document.querySelector('#pokemon');

fetch('https://pokeapi.co/api/v2/pokemon/')
.then(res => res.json())