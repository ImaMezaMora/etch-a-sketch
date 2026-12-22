let contenedor = document.getElementById("contenedor")
for (let i = 0; i < 256; i++) {

    let cuadrito = document.createElement("div");
    contenedor.appendChild(cuadrito);
}

console.log("Número de divs en el contenedor:", contenedor.children.length);

const cuadritos = document.querySelectorAll("#contenedor div");

console.log("Cuadritos seleccionados:", cuadritos.length);

cuadritos.forEach((cuadrito) => {
    cuadrito.addEventListener("mouseover", () => {
        console.log("¡Mouseover en una celda!");
        cuadrito.style.backgroundColor = "black";
    });
});

let botonReiniciar = document.getElementById("boton-reiniciar");

botonReiniciar.addEventListener("click", function() {
        contenedor.innerHTML = "";
        contenedor.style.gridTemplateColumns = "repeat(16, 1fr)";
        for (i = 0; i < 256; i++){
            let nuevoCuadrito = document.createElement("div");
            contenedor.appendChild(nuevoCuadrito);
            nuevoCuadrito.addEventListener("mouseover", () => {
                nuevoCuadrito.style.backgroundColor = "black";
            });
        }



});



