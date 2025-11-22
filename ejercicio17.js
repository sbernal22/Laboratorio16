const usuario = {
    nombre: "Ana",
    correo: "ana@unsa.edu.pe",
    rol: "Administrador"
};
const usuarioJSON = JSON.stringify(usuario);
localStorage.setItem("usuario", usuarioJSON);
const usuarioObjeto = JSON.parse(localStorage.getItem("usuario"));
document.querySelector("#resultado").innerHTML = "Nombre: " + 
    usuarioObjeto.nombre + "<br>Correo: " + 
    usuarioObjeto.correo + "<br>Rol: " + 
    usuarioObjeto.rol;