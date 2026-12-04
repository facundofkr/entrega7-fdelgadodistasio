// Arreglo base de estudiantes evaluados
const estudiantesEvaluados = ["Ana", "Bruno", "Carla", "Diego", "Elena"];

// Definición de la clase Estudiante
class Estudiante {
    constructor(id, nombre, materia, cantidadExamenes, sumaNotas) {
        this.id = id;
        this.nombre = nombre;
        this.materia = materia;
        this.cantidadExamenes = cantidadExamenes;
        this.sumaNotas = sumaNotas;
        this.promedio = 0;
        this.condicion = "Sin evaluar";
    }

    calcularEvaluacion() {
        this.promedio = calcularPromedio(this.sumaNotas, this.cantidadExamenes);
        this.condicion = evaluarCondicion(this.promedio);
    }

    agregarExamenes(cantidadNueva, sumaNueva) {
        this.cantidadExamenes += cantidadNueva;
        this.sumaNotas += sumaNueva;
        this.calcularEvaluacion();
    }

    obtenerResumen() {
        return (
            "ID: " + this.id +
            " | Estudiante: " + this.nombre +
            " | Materia: " + this.materia +
            " | Exámenes: " + this.cantidadExamenes +
            " | Promedio: " + this.promedio.toFixed(2) +
            " | Condición: " + this.condicion
        );
    }
}

// Funciones auxiliares, validaciones y cálculos
function obtenerMateria(opcionMateria) {
    let materia = "";

    switch (opcionMateria) {
        case 1:
            materia = "Matemática";
            break;
        case 2:
            materia = "Programación";
            break;
        case 3:
            materia = "Historia";
            break;
        case 4:
            materia = "Inglés";
            break;
        default:
            materia = "Materia general";
            break;
    }

    return materia;
}

const calcularPromedio = (sumaTotal, cantidad) => sumaTotal / cantidad;

const evaluarCondicion = (promedio) => {
    if (promedio >= 7) {
        return "Promocionado";
    } else if (promedio >= 4) {
        return "Aprobado (rinde final)";
    } else {
        return "Desaprobado";
    }
};

const obtenerClaseCondicion = (condicion) => {
    if (condicion === "Promocionado") {
        return "estado-promocionado";
    } else if (condicion === "Aprobado (rinde final)") {
        return "estado-aprobado";
    } else {
        return "estado-desaprobado";
    }
};

const parsearNotas = (textoNotas) => {
    const partes = textoNotas.split(",");
    let sumaNotas = 0;
    let cantidadExamenes = 0;
    let notasValidas = true;

    for (let i = 0; i < partes.length && notasValidas; i++) {
        const valorLimpio = partes[i].trim();
        const numero = Number(valorLimpio);

        if (valorLimpio === "" || isNaN(numero) || numero % 1 !== 0 || numero < 1 || numero > 10) {
            notasValidas = false;
        } else {
            sumaNotas += numero;
            cantidadExamenes++;
        }
    }

    if (!notasValidas || cantidadExamenes === 0 || cantidadExamenes > 10) {
        return null;
    }

    return { cantidadExamenes, sumaNotas };
};

const buscarEstudianteObjeto = (listaObjetos, nombreBuscado) =>
    listaObjetos.find((estudiante) => estudiante.nombre.toLowerCase() === nombreBuscado.toLowerCase()) || null;

// Instanciación inicial de objetos con new y spread operator
const estudianteUno = new Estudiante(1, "Ana", "Matemática", 2, 16);
const estudianteDos = new Estudiante(2, "Bruno", "Programación", 2, 11);
const estudianteTres = new Estudiante(3, "Carla", "Historia", 2, 6);

estudianteUno.calcularEvaluacion();
estudianteDos.calcularEvaluacion();
estudianteTres.calcularEvaluacion();

const registrosIniciales = [estudianteUno, estudianteDos, estudianteTres];
const estudiantesObjetos = [...registrosIniciales];
let proximoId = estudiantesObjetos.length + 1;

// Selección de elementos del DOM
const formularioEstudiante = document.getElementById("formulario-estudiante");
const inputNombre = document.querySelector("#input-nombre");
const selectMateria = document.querySelector("#select-materia");
const inputNotas = document.querySelector("#input-notas");
const mensajeFeedback = document.getElementById("mensaje-feedback");
const panelEstadisticas = document.getElementById("panel-estadisticas");
const inputBusqueda = document.getElementById("input-busqueda");
const inputPromedioMinimo = document.getElementById("input-promedio-minimo");
const btnLimpiarFiltros = document.getElementById("btn-limpiar-filtros");
const contenedorEstudiantes = document.getElementById("contenedor-estudiantes");
const listaHistorial = document.getElementById("lista-historial");

// Funciones de feedback visual y renderizado dinámico
function mostrarFeedback(texto, tipo) {
    mensajeFeedback.textContent = texto;
    mensajeFeedback.className = `feedback feedback-${tipo}`;
}

function registrarEnHistorial(estudiante) {
    let estadoRegistro = "Nuevo ingreso";

    if (estudiantesEvaluados.includes(estudiante.nombre)) {
        const indiceExistente = estudiantesEvaluados.indexOf(estudiante.nombre);
        estadoRegistro = "Ya figuraba en posición " + indiceExistente;
    }

    estudiantesEvaluados.unshift(estudiante.nombre);
    const estudianteEliminado = estudiantesEvaluados.pop();

    estudiantesEvaluados.splice(
        0,
        1,
        `${estudiante.nombre} - ${estudiante.materia} (${estudiante.condicion})`
    );

    return { estadoRegistro, estudianteEliminado };
}

function renderizarHistorial(listaNombres) {
    let contenido = "";

    for (const registro of listaNombres) {
        contenido += `<li>${registro}</li>`;
    }

    listaHistorial.innerHTML = contenido;
}

function renderizarEstadisticas(listaObjetos) {
    const totalEstudiantes = listaObjetos.length;
    const totalExamenes = listaObjetos.reduce(
        (acumulador, estudiante) => acumulador + estudiante.cantidadExamenes,
        0
    );
    const sumaPromedios = listaObjetos.reduce(
        (acumulador, estudiante) => acumulador + estudiante.promedio,
        0
    );
    const promedioGeneral = totalEstudiantes > 0 ? calcularPromedio(sumaPromedios, totalEstudiantes) : 0;
    const cantidadPromocionados = listaObjetos.filter(
        (estudiante) => estudiante.condicion === "Promocionado"
    ).length;

    panelEstadisticas.innerHTML = `
        <div class="dato-estadistica">
            <span>Estudiantes</span>
            <strong>${totalEstudiantes}</strong>
        </div>
        <div class="dato-estadistica">
            <span>Exámenes totales</span>
            <strong>${totalExamenes}</strong>
        </div>
        <div class="dato-estadistica">
            <span>Promedio del curso</span>
            <strong>${promedioGeneral.toFixed(2)}</strong>
        </div>
        <div class="dato-estadistica">
            <span>Promocionados</span>
            <strong>${cantidadPromocionados}</strong>
        </div>
    `;
}

function renderizarEstudiantes(listaObjetos) {
    contenedorEstudiantes.innerHTML = "";

    if (listaObjetos.length === 0) {
        contenedorEstudiantes.innerHTML = `<p class="mensaje-vacio">No hay estudiantes que coincidan con el criterio actual.</p>`;
        return;
    }

    const tarjetasHtml = listaObjetos.map((estudiante) => {
        const { id, nombre, materia, cantidadExamenes, promedio, condicion } = estudiante;
        const claseEstado = obtenerClaseCondicion(condicion);

        return `
            <article class="tarjeta-estudiante">
                <div class="cabecera-estudiante">
                    <h3>${nombre}</h3>
                    <span class="etiqueta-condicion ${claseEstado}">${condicion}</span>
                </div>
                <div class="datos-estudiante">
                    <p>ID: <strong>#${id}</strong></p>
                    <p>Materia: <strong>${materia}</strong></p>
                    <p>Exámenes evaluados: <strong>${cantidadExamenes}</strong></p>
                    <p>Promedio final: <strong>${promedio.toFixed(2)}</strong></p>
                </div>
                <div class="acciones-estudiante">
                    <input
                        type="number"
                        min="1"
                        max="10"
                        class="input-nota-rapida"
                        data-id="${id}"
                        placeholder="Nota"
                    >
                    <button type="button" class="btn-primario btn-sumar-nota" data-id="${id}">+ Nota</button>
                    <button type="button" class="btn-peligro btn-eliminar" data-id="${id}">Eliminar</button>
                </div>
            </article>
        `;
    });

    contenedorEstudiantes.innerHTML = tarjetasHtml.join("");
    vincularEventosTarjetas();
}

function vincularEventosTarjetas() {
    const botonesSumar = document.querySelectorAll(".btn-sumar-nota");
    const botonesEliminar = document.querySelectorAll(".btn-eliminar");

    botonesSumar.forEach((boton) => {
        boton.addEventListener("click", (event) => {
            const idEstudiante = Number(event.target.dataset.id);
            sumarNotaRapida(idEstudiante);
        });
    });

    botonesEliminar.forEach((boton) => {
        boton.addEventListener("click", (event) => {
            const idEstudiante = Number(event.target.dataset.id);
            eliminarEstudiante(idEstudiante);
        });
    });
}

// Lógica de interacción, filtros y eventos
function obtenerEstudiantesFiltrados() {
    const consulta = inputBusqueda.value.trim().toLowerCase();
    const promedioTexto = inputPromedioMinimo.value.trim();
    const promedioMinimo = Number(promedioTexto);

    return estudiantesObjetos.filter((estudiante) => {
        const coincideTexto =
            consulta === "" ||
            estudiante.nombre.toLowerCase().includes(consulta) ||
            estudiante.materia.toLowerCase().includes(consulta) ||
            String(estudiante.id) === consulta;

        const coincidePromedio =
            promedioTexto === "" ||
            isNaN(promedioMinimo) ||
            estudiante.promedio >= promedioMinimo;

        return coincideTexto && coincidePromedio;
    });
}

function actualizarVista() {
    renderizarEstadisticas(estudiantesObjetos);
    renderizarHistorial(estudiantesEvaluados);
    renderizarEstudiantes(obtenerEstudiantesFiltrados());
}

function manejarEnvioFormulario(event) {
    event.preventDefault();

    const nombreEstudiante = inputNombre.value.trim();
    const opcionMateria = Number(selectMateria.value);
    const notasIngresadas = parsearNotas(inputNotas.value);

    if (nombreEstudiante === "") {
        mostrarFeedback("Error: debés ingresar un nombre válido.", "error");
        return;
    }

    if (notasIngresadas === null) {
        mostrarFeedback("Error: ingresá entre 1 y 10 notas enteras (del 1 al 10) separadas por coma.", "error");
        return;
    }

    const { cantidadExamenes, sumaNotas } = notasIngresadas;
    const estudianteExistente = buscarEstudianteObjeto(estudiantesObjetos, nombreEstudiante);

    if (estudianteExistente !== null) {
        estudianteExistente.agregarExamenes(cantidadExamenes, sumaNotas);
        const { estadoRegistro, estudianteEliminado } = registrarEnHistorial(estudianteExistente);

        mostrarFeedback(
            `Actualizado: ${estudianteExistente.obtenerResumen()} | ${estadoRegistro} | Salió del historial: ${estudianteEliminado}.`,
            "exito"
        );
    } else {
        const materia = obtenerMateria(opcionMateria);
        const nuevoEstudiante = new Estudiante(
            proximoId,
            nombreEstudiante,
            materia,
            cantidadExamenes,
            sumaNotas
        );
        nuevoEstudiante.calcularEvaluacion();
        proximoId++;

        estudiantesObjetos.push(nuevoEstudiante);
        const { estadoRegistro, estudianteEliminado } = registrarEnHistorial(nuevoEstudiante);

        mostrarFeedback(
            `Registrado: ${nuevoEstudiante.obtenerResumen()} | ${estadoRegistro} | Salió del historial: ${estudianteEliminado}.`,
            "exito"
        );
    }

    formularioEstudiante.reset();
    actualizarVista();
}

function sumarNotaRapida(idEstudiante) {
    const inputNota = document.querySelector(`.input-nota-rapida[data-id="${idEstudiante}"]`);
    const valor = inputNota.value.trim();
    const nota = Number(valor);

    if (valor === "" || isNaN(nota) || nota % 1 !== 0 || nota < 1 || nota > 10) {
        mostrarFeedback("Error: ingresá una nota entera entre 1 y 10 en la tarjeta del estudiante.", "error");
        return;
    }

    const estudiante = estudiantesObjetos.find((item) => item.id === idEstudiante);

    if (estudiante !== undefined) {
        estudiante.agregarExamenes(1, nota);
        registrarEnHistorial(estudiante);
        mostrarFeedback(`Nota ${nota} sumada a ${estudiante.nombre}. Nuevo promedio: ${estudiante.promedio.toFixed(2)} (${estudiante.condicion}).`, "exito");
        actualizarVista();
    }
}

function eliminarEstudiante(idEstudiante) {
    const estudiante = estudiantesObjetos.find((item) => item.id === idEstudiante);

    if (estudiante === undefined) {
        return;
    }

    const indice = estudiantesObjetos.indexOf(estudiante);
    estudiantesObjetos.splice(indice, 1);

    mostrarFeedback(`Se eliminó a ${estudiante.nombre} (ID #${estudiante.id}) del listado.`, "info");
    actualizarVista();
}

function manejarFiltroTeclado() {
    const filtrados = obtenerEstudiantesFiltrados();
    const hayResultados = filtrados.some((estudiante) => estudiante.id > 0);

    renderizarEstudiantes(filtrados);

    if (inputBusqueda.value.trim() === "" && inputPromedioMinimo.value.trim() === "") {
        mostrarFeedback(`Mostrando todos los estudiantes (${estudiantesObjetos.length}).`, "info");
    } else if (hayResultados) {
        mostrarFeedback(`Filtro activo: se encontraron ${filtrados.length} estudiante(s).`, "info");
    } else {
        mostrarFeedback("Filtro activo: ningún estudiante coincide con la búsqueda.", "error");
    }
}

function limpiarFiltros() {
    inputBusqueda.value = "";
    inputPromedioMinimo.value = "";
    renderizarEstudiantes(estudiantesObjetos);
    mostrarFeedback(`Filtros limpiados. Mostrando ${estudiantesObjetos.length} estudiante(s).`, "info");
}

// Registro de eventos globales e inicialización
formularioEstudiante.addEventListener("submit", manejarEnvioFormulario);
inputBusqueda.addEventListener("keyup", manejarFiltroTeclado);
inputBusqueda.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        limpiarFiltros();
    }
});
inputPromedioMinimo.addEventListener("keyup", manejarFiltroTeclado);
inputPromedioMinimo.addEventListener("change", manejarFiltroTeclado);
btnLimpiarFiltros.addEventListener("click", limpiarFiltros);

actualizarVista();