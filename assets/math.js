// Define el eveneto que se ejecutará una vez aque se carguen los elementos del DOM
document.addEventListener("DOMContentLoaded", function() {

    // Define una constante que corresponde al elemento del botón
    const btnOK = document.getElementById("okBtn");

    
    // Al botón le asigna el evento click
    btnOK.addEventListener("click", function() {
       
        var value1 = parseFloat(document.getElementById("value1").value);
        var value2 = parseFloat(document.getElementById("value2").value);
        
        if(isNaN(value1) || isNaN(value2)){
            alert("Introduce solamente valores numéricos");
            return;
        }

        var result = value1 + value2;
        alert("La suma es " + result);

    })

})