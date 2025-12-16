function buscar() {
  const id = document.getElementById("id").value;

  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(res => res.json())
    .then(data => {
      resultado.innerHTML = `
        <h3>${data.name}</h3>
        <img src="${data.sprites.front_default}">
        <p>ID: ${data.id}</p>
        <p>Peso: ${data.weight}</p>
        <p>Altura: ${data.height}</p>
      `;
    });
}
