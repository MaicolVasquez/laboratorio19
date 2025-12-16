fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then(res => res.json())
  .then(data => {
    data.stats.forEach(s => {
      console.log(s.stat.name, s.base_stat);
    });
  });
