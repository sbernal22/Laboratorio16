const cadenaJSON = '{"nombre":"Carlos","edad":28,"ciudad":"Lima"}';
const persona = JSON.parse(cadenaJSON);
document.querySelector("#resultado").textContent="Ciudad: "+persona.ciudad;