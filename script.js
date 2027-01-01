

const numeroWhatsApp = "51917448468";

const paquetes = [
    { nombre: "110 Diamantes", precio: "S/ 3.50" },
    { nombre: "341 Diamantes", precio: "S/ 11" },
    { nombre: "572 Diamantes", precio: "S/ 18" },
    { nombre: "1166 Diamantes", precio: "S/ 35" },
    { nombre: "2398 Diamantes", precio: "S/ 65" },
    { nombre: "6160 Diamantes", precio: "S/ 150" }
];

const botones = document.querySelectorAll(".paquete button");

botones.forEach((boton, index) => {

    boton.addEventListener("click", function() {

        const paquete = paquetes[index];

        const mensaje = `!Hola¡, quiero comprar ${paquete.nombre} por ${paquete.precio}.`;

        const enlace = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

        window.open(enlace, "_blank");

    });

});


