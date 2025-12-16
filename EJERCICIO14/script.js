let pokemons = [];
let index = 0;
async function cargar() {
  for (let i = 1; i <= 12; i++) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
    pokemons.push(await res.json());
  }
  mostrar();
}
function mostrar() {
  cards.innerHTML = "";
  for (let i = index; i < index + 3 && i < pokemons.length; i++) {
    cards.innerHTML += `
      <div>
        <h4>${pokemons[i].name}</h4>
        <img src="${pokemons[i].sprites.front_default}">
        <p>ID: ${pokemons[i].id}</p>
      </div>
    `;
  }
}
function siguiente() {
  if (index + 3 < pokemons.length) {
    index += 3;
    mostrar();
  }
}
function anterior() {
  if (index - 3 >= 0) {
    index -= 3;
    mostrar();
  }
}
cargar();
