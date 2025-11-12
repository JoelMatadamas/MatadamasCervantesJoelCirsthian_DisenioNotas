let btnPrincipal = document.getElementById("btnprincipal");
let contenedorIzq = document.querySelector(".contenedorizq");
let contenedorNotas = document.getElementById("condivs");

let desplegado = false; 

btnPrincipal.addEventListener("click", function() {
    if (!desplegado) {
        mostrarColores();
        desplegado = true;
    } else {
        ocultarColores();
        desplegado = false;
    }
});

function mostrarColores() {
    let coloresPastel = ["#ffcf7d", "#fca47c", "#b8a3d9", "#29d3e6", "#e0e813"];
    
    coloresPastel.forEach((color, i) => {
        let btn = document.createElement("button");
        btn.classList.add("btncolores"); // aqui se le añade una clase al elemento
        btn.style.backgroundColor = color; 
        btn.addEventListener("click", () => crearNota(color)); // se le añade una acción como en java normal
        btn.style.animationDelay = (i * 0.07) + "s"; //animación
        contenedorIzq.appendChild(btn); // se añade un elemento a otro elemeto, en este caso a un div
    });
}

function ocultarColores() {
    let botones = document.querySelectorAll(".btncolores");

    botones.forEach(boton => {
        boton.classList.add("ocultando");

        // Esperar a que termine la animación ANTES de eliminarlo
        boton.addEventListener("animationend", () => {
            boton.remove();
        }, { once: true }); 
    });
}

function crearNota(colorFondo) {

    // Crear contenedor de la nota
    let nota = document.createElement("div");
    nota.classList.add("nota"); 
    nota.style.backgroundColor = colorFondo;

    // --- Botón eliminar ---
let btnEliminar = document.createElement("button");
btnEliminar.classList.add("btnEliminar");

btnEliminar.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clip-rule="evenodd" />
</svg>

`;

btnEliminar.addEventListener("click", () => {
    nota.classList.add("borrarNota");

    nota.addEventListener("animationend", () => {
        nota.remove();
    }, { once: true });
});

    // Texto editable
    let texto = document.createElement("p");
    texto.classList.add("textoNota");
    texto.textContent = "Hola, ¿qué haremos hoy?";

    //div para fecha y boton
    let pie = document.createElement("div");
    pie.classList.add("pieNota");

    // Fecha
    let fecha = document.createElement("span");
    fecha.classList.add("fechaNota");
    fecha.textContent = new Date().toLocaleDateString("es-MX", { //se selecciona la fecha, en méxico
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    // Botón editar
    let btnEditar = document.createElement("button");
    btnEditar.classList.add("botonEditar");

    btnEditar.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
        </svg>
    `;

    // Activar edición del texto
    btnEditar.addEventListener("click", () => {
        texto.contentEditable = "true";
        texto.focus();
    });

    // Armar la nota
    pie.appendChild(fecha); 
    pie.appendChild(btnEditar);

    nota.appendChild(btnEliminar);
    nota.appendChild(texto);
    nota.appendChild(pie);

    // Insertarla en el contenedor central
    //contenedorNotas.appendChild(nota);
    contenedorNotas.prepend(nota); //no solo añade nuevos elementos, tambien, recorre a los antiguos elementos
}