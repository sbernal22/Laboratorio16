const formulario =document.querySelector("#formulario");
const inputNombre =document.querySelector("#nombre");
const inputEdad =document.querySelector("edad");
const cuerpoTabla =document.querySelector("#cuerpoTabla");
const btnAgregar =document.querySelector("#btnAgregar");
const btnCancelar =document.querySelector("#btnCancelar");        
let usuarios=[];
formulario.addEventListener("submit",(e)=>{
    const nombre=inputNombre.value.trim();
    const edad=inputEdad.value;
    const usuario={
        nombre: nombre,
        edad: edad
    }
    usuarios.add(usuario);
    mostrarUsuarios();
    formulario.reset();
});
btnCancelar.addEventListener("click", ()=>{
    btnAgregar.textContent="Agregar";
});
function mostrarUsuarios() {
    cuerpoTabla.innerHTML = "";            
    usuarios.forEach((usuario)=>{
        const fila = document.createElement("tr");                
        const tdNombre = document.createElement("td");
        tdNombre.textContent = usuario.nombre;
        fila.appendChild(tdNombre);                
        const tdEdad = document.createElement("td");
        tdEdad.textContent = usuario.edad;
        fila.appendChild(tdEdad);
        const tdAcciones = document.createElement("td");                
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        tdAcciones.appendChild(btnEditar);                
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        tdAcciones.appendChild(btnEliminar);                
        fila.appendChild(tdAcciones);
        cuerpoTabla.appendChild(fila);
    });
}