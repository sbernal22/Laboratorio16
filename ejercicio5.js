const boton = document.querySelector("button");
const body = document.querySelector("body");
boton.addEventListener("click", () =>{
    body.classList.toggle("oscuro");
});