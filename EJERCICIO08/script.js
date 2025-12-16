const random = Math.floor(Math.random() * 898) + 1;

fetch(`https://pokeapi.co/api/v2/pokemon/${random}`)
  .then(res => res.json())
  .then(data => console.log(data.name));
