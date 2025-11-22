const formulario =document.getElementById("miFormulario");
const nombre =document.getElementById("nombre");
const correo =document.getElementById("correo");
formulario.addEventListener("submit", (e)=>{
    let hayError = false;
    if(nombre.value.trim() === ""){
        const spanError = document.createElement("span");
        spanError.textContent = "El nombre es obligatorio";
        spanError.style.color = "red";
        nombre.parentNode.appendChild(spanError);
        hayError = true;
    }
    if(correo.value.trim() === ""){
        const spanError = document.createElement("span");
        spanError.textContent = "El correo es obligatorio";
        spanError.style.color = "red";
        correo.parentNode.appendChild(spanError);
        hayError=true;
    }
    if (!hayError) {
        console.log("Formulario enviado correctamente");
    }
});