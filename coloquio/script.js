// CLASE: el molde para crear cada aplicación
class Aplicacion {
    constructor(nombre, desarrollador, tamano, estado) {
        this.nombre = nombre;
        this.desarrollador = desarrollador;
        this.tamano = tamano;
        this.estado = estado;
    }

    // Método para cambiar el estado
    cambiarEstado() {
        if (this.estado === "Instalada") {
            this.estado = "No instalada";
        } else {
            this.estado = "Instalada";
        }
    }
}

// Lista donde se guardan todas las aplicaciones (objetos)
let aplicaciones = [];

// Función que dibuja las tarjetas en la página
function mostrarAplicaciones() {
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    aplicaciones.forEach(function (app, indice) {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        tarjeta.innerHTML = `
            <h3>${app.nombre}</h3>
            <p>Desarrollador: ${app.desarrollador}</p>
            <p>Tamaño: ${app.tamano} MB</p>
            <p>Estado: ${app.estado}</p>
        `;

        // Botón para cambiar el estado
        const btnEstado = document.createElement("button");
        btnEstado.textContent = "Cambiar estado";
        btnEstado.addEventListener("click", function () {
            app.cambiarEstado();
            mostrarAplicaciones();
        });

        // Botón para eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btn-eliminar";
        btnEliminar.addEventListener("click", function () {
            aplicaciones.splice(indice, 1);
            mostrarAplicaciones();
        });

        tarjeta.appendChild(btnEstado);
        tarjeta.appendChild(btnEliminar);
        contenedor.appendChild(tarjeta);
    });
}

// EVENTO: cuando se envía el formulario, se crea una nueva aplicación
document.getElementById("formulario").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const desarrollador = document.getElementById("desarrollador").value;
    const tamano = document.getElementById("tamano").value;
    const estado = document.getElementById("estado").value;

    const nuevaApp = new Aplicacion(nombre, desarrollador, tamano, estado);
    aplicaciones.push(nuevaApp);

    mostrarAplicaciones();
    document.getElementById("formulario").reset();
});

// EVENTO: botón para contar las aplicaciones instaladas
document.getElementById("btnContar").addEventListener("click", function () {
    let contador = 0;

    aplicaciones.forEach(function (app) {
        if (app.estado === "Instalada") {
            contador++;
        }
    });

    document.getElementById("resultado").textContent =
        "Aplicaciones instaladas: " + contador;
});
