const input = document.querySelector("#texto");
const botonAgregar = document.querySelector("#agregar");
const botonEliminar = document.querySelector("#eliminar");
const lista = document.querySelector("#lista");        
botonAgregar.addEventListener("click", () =>{
    const texto = input.value;
    if(texto!==""){
        const nuevoItem = document.createElement("li");
        nuevoItem.textContent=texto;
        lista.appendChild(nuevoItem);
    }
});        
botonEliminar.addEventListener("click", () =>{
    if(lista.lastChild){
        lista.removeChild(lista.lastChild);
    }
});