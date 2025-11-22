const productos=[
    {nombre: "Laptop", precio: 3500},
    {nombre: "Mouse", precio: 80}
];
document.getElementById("btnGenerar").addEventListener("click", ()=>{
    const contenedor=document.getElementById("contenedorTabla");        
    let html="<table border='1'><tr><th>Nombre</th><th>Precio</th></tr>";            
    productos.forEach(function(producto){
        html+="<tr><td>" + producto.nombre + "</td><td>$" + producto.precio + "</td></tr>";
    });
    html+="</table>";
    contenedor.innerHTML=html;
});