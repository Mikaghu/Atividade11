function personagemAleatorio() {
 return Math.floor(Math.random() * 7000) + 1;
}

async function chamar() {
 const id = personagemAleatorio();
 const resposta = `https://api.disneyapi.dev/character/${id}`;

try {
    const resp = await fetch(resposta);
const obj = await resp.json();

 const person = obj.data;

 document.getElementById("personagem").innerHTML = `<img src="${person.imageUrl}" alt="${person.name}">`;

document.getElementById("nome").innerHTML = `O nome do personagem: ${person.name}`;
 } catch (error) {
     document.getElementById("personagem").innerHTML = `<p>Erro ao carregar personagem.</p>`;
 document.getElementById("nome").innerHTML = ``;
}
}

document.getElementById("botao").addEventListener("click", chamar);

chamar();