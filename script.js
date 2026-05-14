const url = 'https://meme-api.com/gimme';
const gen = document.getElementById("general")
async function addMeme() {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data)
    for (let i = 0; i < 6; i++) {
        gen.innerHTML = `
        <img src="${data.url}" alt="">
        <h3 id="text">${data.title}}</h3>`
    }
}
const btn = document.getElementById("btn").addEventListener("click", addMeme)