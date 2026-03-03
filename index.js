async function buscarPokemon() {

    const valor = document.getElementById("pokemonInput").value.toLowerCase();

    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${valor}`);

    if (!resposta.ok) {
        alert("Pokémon não encontrado!");
        return;
    }

    const dados = await resposta.json();

    // Nome
    document.getElementById("nomePokemon").innerText =
        dados.name + " #" + dados.id;

    // Imagem animada
    document.getElementById("imagemPokemon").src =
        dados.sprites.versions["generation-v"]["black-white"].animated.front_default;

    // Ataques (pegando os 2 primeiros)
    const ataque1 = dados.abilities[0].ability.name;
    const ataque2 = dados.abilities[1]?.ability.name;

    document.getElementById("ataques").innerHTML =
        `<p><strong>Ataque 1:</strong> ${ataque1}</p>
         <p><strong>Ataque 2:</strong> ${ataque2}</p>`;
}