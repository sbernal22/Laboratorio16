let parrafo=document.getElementById("parrafo");
let boton = document.querySelector("#boton"); 
boton.addEventListener("click", () => { 
    if(parrafo.textContent=== "Texto original"){
        parrafo.textContent="Texto cambiado";
    }
    else{
        parrafo.textContent="Texto original";
    }
}); 
