let datos = [];

fetch("personas.json")
    .then(res => res.json())
    .then(json => {
        datos = json.personas;
        mostrarTodos();
    })
    .catch(e => console.error("Error al cargar JSON:", e));

function mostrar(lista) {
    const div = document.getElementById("resultado");
    div.innerHTML = "";

    lista.forEach(p => {
        div.innerHTML += `
            <div class="persona">
                <strong>Nombre:</strong> ${p.nombre}<br>
                <strong>Edad:</strong> ${p.edad}<br>
                <strong>Promedio:</strong> ${p.promedio}<br>
                <strong>Género:</strong> ${p.genero}
            </div>
        `;
    });
}

// ------------------- FUNCIONES DE FILTRO -------------------

function mostrarTodos() { mostrar(datos); }

function mayoresDeEdad() { mostrar(datos.filter(p => p.edad >= 18)); }

function menoresDeEdad() { mostrar(datos.filter(p => p.edad < 18)); }

function aprobados() { mostrar(datos.filter(p => p.promedio >= 7)); }

function reprobados() { mostrar(datos.filter(p => p.promedio < 7)); }

function soloHombres() { mostrar(datos.filter(p => p.genero === "M")); }

function soloMujeres() { mostrar(datos.filter(p => p.genero === "F")); }

// ------------------- BUSCADOR -------------------

function buscarPersona() {
    const texto = document.getElementById("buscar").value.toLowerCase();

    const resultados = datos.filter(p =>
        p.nombre.toLowerCase().includes(texto)
    );

    mostrar(resultados);
}

function limpiar() {
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("buscar").value = "";
}
