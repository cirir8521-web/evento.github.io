// ================= CARGA DE PAGINA =================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Página Eventos Elite cargada correctamente");

    // Mensaje de bienvenida
    setTimeout(() => {

        alert("Bienvenido a Eventos Elite ✨");

    }, 1000);

});

// ================= BOTON SERVICIO =================

function mensajeServicio(){

    let respuesta = confirm(
        "¿Deseas solicitar información sobre nuestros servicios?"
    );

    if(respuesta){

        // REDIRECCIONA AL INDEX
        window.location.href = "index.html#contacto";

    }else{

        alert("Puedes seguir explorando nuestros eventos.");

    }

}

// ================= VER SERVICIO =================

function verServicio(nombre){

    // MENSAJE PERSONALIZADO
    alert("Has seleccionado el servicio de: " + nombre);

    // REDIRECCIONA A EVENTOS
    window.location.href = "index.html#servicios";

}

// ================= CONTACTO =================

function mensajeContacto(){

    let nombre = prompt("Ingrese su nombre:");

    if(nombre != "" && nombre != null){

        alert(
            "Hola " + nombre +
            ", pronto nos comunicaremos contigo."
        );

        // REDIRECCION A WHATSAPP
        window.open(
            "https://wa.me/51999999999?text=Hola%20soy%20" 
            + nombre + 
            "%20y%20quiero%20información%20sobre%20Eventos%20Elite",
            "_blank"
        );

    }else{

        alert("Por favor ingrese un nombre válido");

    }

}

// ================= EFECTO NAVBAR =================

window.addEventListener("scroll", function(){

    let navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.background = "#000";
        navbar.style.padding = "12px 60px";
        navbar.style.transition = "0.4s";

    }else{

        navbar.style.background = "transparent";
        navbar.style.padding = "18px 60px";

    }

});

// ================= GALERIA INTERACTIVA =================

let imagenes = document.querySelectorAll(".imagenes img");

imagenes.forEach((img) => {

    img.addEventListener("click", () => {

        // EFECTO AL HACER CLICK
        img.classList.toggle("zoom");

    });

});

// ================= BOTON SUBIR =================

let botonTop = document.createElement("button");

botonTop.innerHTML = "⬆";

document.body.appendChild(botonTop);

botonTop.classList.add("btn-top");

// MOSTRAR BOTON
window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        botonTop.style.display = "block";

    }else{

        botonTop.style.display = "none";

    }

});

// SUBIR ARRIBA
botonTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ================= RELOJ DIGITAL =================

function actualizarHora(){

    let fecha = new Date();

    let hora = fecha.toLocaleTimeString();

    let reloj = document.getElementById("reloj");

    if(reloj){

        reloj.innerHTML = hora;

    }

}

// ACTUALIZA CADA SEGUNDO
setInterval(actualizarHora, 1000);