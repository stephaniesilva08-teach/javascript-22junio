const producto = document.getElementById("producto");
const btnAppend = document.getElementById("btnAppend");
const btnPrepend = document.getElementById("btnPrepend");
const btnBefore = document.getElementById("btnBefore");
const btnAfter = document.getElementById("btnAfter");
const btnRemove = document.getElementById("btnRemove");
const btnReplaceChildren = document.getElementById("btnReplaceChildren");
const btnReplaceWith = document.getElementById("btnReplaceWith");
const btnContarHijos = document.getElementById("btnContarHijos");
const btnHermanoAnterior = document.getElementById("btnHermanoAnterior");
const btnHermanoSiguiente = document.getElementById("btnHermanoSiguiente");

const contenedor = document.getElementById("contenedor-productos");
const h2 = document.getElementsByTagName("h2");


btnAppend.addEventListener("click", () => {
    const article = document.createElement("article");
    article.textContent = "tecladooo";
    contenedor.append(article);
});

btnPrepend.addEventListener("click", () => {
    const article = document.createElement("article");
    article.textContent = "monitor";
    contenedor.prepend(article);

});
btnAfter.addEventListener("click", () => {
    const small = document.createElement("small");
    small.textContent = "After element";
    h2[0].after(small);
});

btnBefore.addEventListener("click", () => {
    const small = document.createElement("small");
    small.textContent = "before element";
    h2[0].before(small);
});

btnRemove.addEventListener("click", () => {
    contenedor.children[0].remove();

});

btnReplaceChildren.addEventListener("click", () => {
    const article = document.createElement("article");
    article.textContent = "hola";
    contenedor.replaceChildren(article);

});

btnReplaceWith.addEventListener("click", () =>{
    const article = document.createElement("article");
    article.textContent = "chao";
    contenedor.children[0].replaceWith(article);
})

btnContarHijos.addEventListener("click", () =>{
     
})
