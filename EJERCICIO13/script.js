function ver() {
  fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.value}`)
    .then(res => res.json())
    .then(data => {
      lista.innerHTML = "";
      data.stats.forEach(s => {
        lista.innerHTML += `<li>${s.stat.name}: ${s.base_stat}</li>`;
      });
    });
}
