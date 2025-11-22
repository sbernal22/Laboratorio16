const librosJSON = '[{"titulo":"Libro1","autor":"Autor1"},{"titulo":"Titulo2","autor":"Autor 2"}]';
const libros = JSON.parse(librosJSON);
let tabla = "<table border='1'><tr><th>Título</th><th>Autor</th></tr>"
libros.forEach((libro)=>{
    tabla += "<tr><td>" + libro.titulo + "</td><td>" + libro.autor + "</td></tr>";
});
tabla += "</table>";
document.querySelector("#contenedor").innerHTML=tabla;