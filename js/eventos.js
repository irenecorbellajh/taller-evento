document.addEventListener ("DOMContentLoaded", () => {
    const div = document.getElementById("contenedor");
    const boton = document.getElementById("miBoton");

    if (div) {
        div.addEventListener("click", () => {
        alert("Hola! Soy el div");
    });
}

    if (boton) {
        boton.addEventListener("click", (event) => {
            event.stopPropagation(); 
            alert("Hola! Soy el botón");
        });
    }
});