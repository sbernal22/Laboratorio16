let contador = 0;
const spanContador = document.querySelector("#contador");
const botonIncrementar = document.querySelector("#incrementar");
const botonDecrementar = document.querySelector("#decrementar");
const mensaje = document.querySelector("#mensaje");        
botonIncrementar.addEventListener("click", ()=>{
    contador++;
    spanContador.textContent=contador;
});
botonDecrementar.addEventListener("click", ()=>{
    if(contador>0){
        contador--;
        spanContador.textContent=contador;
    }
    else{
        mensaje.textContent="El contador no puede ser menor que cero";
    }
});