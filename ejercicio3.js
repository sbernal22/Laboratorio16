let parrafo=document.getElementById("parrafo");
let boton = document.querySelector("#boton"); 
boton.addEventListener("click", () => { 
    parrafo.textContent="Texto cambiado";
}); 