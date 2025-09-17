// Define el eveneto que se ejecutará una vez aque se carguen los elementos del DOM
document.addEventListener("DOMContentLoaded", function() {

    // Define una constante que corresponde al elemento del botón
    const btnOK = document.getElementById("okBtn");

    
    // Al botón le asigna el evento click
    btnOK.addEventListener("click", function() {
        var name = document.getElementById("yourName");

        // Muestra una alerta del navegador
        alert("Hello world " + name.value);
    })

})