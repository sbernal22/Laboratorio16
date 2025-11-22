const productoJSON = '{"nombre":"Laptop","precio":3500,"stock":10}';
const producto = JSON.parse(productoJSON);
producto.precio=3200;
const productoActualizado = JSON.stringify(producto);