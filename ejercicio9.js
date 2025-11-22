const imgGrande=document.getElementById("imgGrande");
const miniaturas=document.querySelectorAll(".miniatura");
miniaturas.forEach(function(miniatura){
    miniatura.addEventListener("click", ()=>{
        imgGrande.src=miniatura.src;
        imgGrande.alt=miniatura.alt;
    });
});