// Arreglo base de historial reciente de instrumentos
const historialInstrumentos = ["Batería", "Bajo", "Guitarra", "Violín", "Accesorios"];

// Definición de la clase Instrumento
class Instrumento {
    constructor(id, nombre, categoria, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = precio;
        this.stock = stock;
        this.estadoStock = "Sin evaluar";
    }

    actualizarEstadoStock() {
        this.estadoStock = evaluarEstadoStock(this.stock);
    }

    agregarStock(cantidadNueva) {
        this.stock += cantidadNueva;
        this.actualizarEstadoStock();
    }

    descontarStock(cantidad) {
        if (this.stock < cantidad) {
            return false;
        }

        this.stock -= cantidad;
        this.actualizarEstadoStock();
        return true;
    }

    obtenerResumen() {
        return (
            "ID: " + this.id +
            " | Instrumento: " + this.nombre +
            " | Categoría: " + this.categoria +
            " | Precio: " + formatearPrecio(this.precio) +
            " | Stock: " + this.stock +
            " | Estado: " + this.estadoStock
        );
    }
}

// Funciones auxiliares, validaciones y cálculos
function obtenerCategoria(opcionCategoria) {
    let categoria = "";

    switch (opcionCategoria) {
        case 1:
            categoria = "Batería";
            break;
        case 2:
            categoria = "Bajo";
            break;
        case 3:
            categoria = "Guitarra";
            break;
        case 4:
            categoria = "Violín";
            break;
        default:
            categoria = "Instrumento general";
            break;
    }

    return categoria;
}

const formatearPrecio = (monto) => "$" + monto.toLocaleString("es-AR");

const evaluarEstadoStock = (stock) => {
    if (stock >= 5) {
        return "Disponible";
    } else if (stock >= 1) {
        return "Últimas unidades";
    } else {
        return "Sin stock";
    }
};

const obtenerClaseEstado = (estadoStock) => {
    if (estadoStock === "Disponible") {
        return "estado-disponible";
    } else if (estadoStock === "Últimas unidades") {
        return "estado-pocas";
    } else {
        return "estado-agotado";
    }
};

const buscarInstrumentoObjeto = (listaObjetos, nombreBuscado) =>
    listaObjetos.find((instrumento) => instrumento.nombre.toLowerCase() === nombreBuscado.toLowerCase()) || null;

// Instanciación inicial de objetos con new y spread operator
const instrumentoUno = new Instrumento(1, "Batería Electrónica Pro", "Batería", 850000, 4);
const instrumentoDos = new Instrumento(2, "Bajo Eléctrico 4 Cuerdas", "Bajo", 420000, 6);
const instrumentoTres = new Instrumento(3, "Guitarra Eléctrica Strat", "Guitarra", 510000, 3);
const instrumentoCuatro = new Instrumento(4, "Violín Acústico 4/4", "Violín", 290000, 5);

instrumentoUno.actualizarEstadoStock();
instrumentoDos.actualizarEstadoStock();
instrumentoTres.actualizarEstadoStock();
instrumentoCuatro.actualizarEstadoStock();

const registrosIniciales = [instrumentoUno, instrumentoDos, instrumentoTres, instrumentoCuatro];
const catalogoInstrumentos = [...registrosIniciales];
const carritoCompras = [];
let proximoId = catalogoInstrumentos.length + 1;

// Selección de elementos del DOM
const formularioInstrumento = document.getElementById("formulario-instrumento");
const inputNombre = document.querySelector("#input-nombre");
const selectCategoria = document.querySelector("#select-categoria");
const inputPrecio = document.querySelector("#input-precio");
const inputStock = document.querySelector("#input-stock");
const mensajeFeedback = document.getElementById("mensaje-feedback");
const panelEstadisticas = document.getElementById("panel-estadisticas");
const inputBusqueda = document.getElementById("input-busqueda");
const inputPrecioMaximo = document.getElementById("input-precio-maximo");
const btnLimpiarFiltros = document.getElementById("btn-limpiar-filtros");
const contenedorInstrumentos = document.getElementById("contenedor-instrumentos");
const contenedorCarrito = document.getElementById("contenedor-carrito");
const resumenCarrito = document.getElementById("resumen-carrito");
const btnFinalizarCompra = document.getElementById("btn-finalizar-compra");
const btnVaciarCarrito = document.getElementById("btn-vaciar-carrito");
const listaHistorial = document.getElementById("lista-historial");

// Funciones de feedback visual y renderizado dinámico
function mostrarFeedback(texto, tipo) {
    mensajeFeedback.textContent = texto;
    mensajeFeedback.className = `feedback feedback-${tipo}`;
}

function registrarEnHistorial(instrumento, accion) {
    let estadoRegistro = "Nuevo ingreso";

    if (historialInstrumentos.includes(instrumento.categoria)) {
        const indiceExistente = historialInstrumentos.indexOf(instrumento.categoria);
        estadoRegistro = "Categoría previa en posición " + indiceExistente;
    }

    historialInstrumentos.unshift(instrumento.categoria);
    const elementoEliminado = historialInstrumentos.pop();

    historialInstrumentos.splice(
        0,
        1,
        `${accion}: ${instrumento.nombre} (${formatearPrecio(instrumento.precio)})`
    );

    return { estadoRegistro, elementoEliminado };
}

function renderizarHistorial(listaRegistros) {
    let contenido = "";

    for (const registro of listaRegistros) {
        contenido += `<li>${registro}</li>`;
    }

    listaHistorial.innerHTML = contenido;
}

function renderizarEstadisticas(listaObjetos, listaCarrito) {
    const totalInstrumentos = listaObjetos.length;
    const stockTotal = listaObjetos.reduce(
        (acumulador, instrumento) => acumulador + instrumento.stock,
        0
    );
    const valorInventario = listaObjetos.reduce(
        (acumulador, instrumento) => acumulador + instrumento.precio * instrumento.stock,
        0
    );
    const unidadesEnCarrito = listaCarrito.reduce(
        (acumulador, item) => acumulador + item.cantidad,
        0
    );

    panelEstadisticas.innerHTML = `
        <div class="dato-estadistica">
            <span>Instrumentos</span>
            <strong>${totalInstrumentos}</strong>
        </div>
        <div class="dato-estadistica">
            <span>Stock total</span>
            <strong>${stockTotal}</strong>
        </div>
        <div class="dato-estadistica">
            <span>Valor inventario</span>
            <strong>${formatearPrecio(valorInventario)}</strong>
        </div>
        <div class="dato-estadistica">
            <span>En carrito</span>
            <strong>${unidadesEnCarrito}</strong>
        </div>
    `;
}

function renderizarCatalogo(listaObjetos) {
    contenedorInstrumentos.innerHTML = "";

    if (listaObjetos.length === 0) {
        contenedorInstrumentos.innerHTML = `<p class="mensaje-vacio">No hay instrumentos que coincidan con la búsqueda actual.</p>`;
        return;
    }

    const tarjetasHtml = listaObjetos.map((instrumento) => {
        const { id, nombre, categoria, precio, stock, estadoStock } = instrumento;
        const claseEstado = obtenerClaseEstado(estadoStock);
        const atributoDeshabilitado = stock === 0 ? "disabled" : "";

        return `
            <article class="tarjeta-instrumento">
                <div class="cabecera-instrumento">
                    <h3>${nombre}</h3>
                    <span class="etiqueta-estado ${claseEstado}">${estadoStock}</span>
                </div>
                <div class="datos-instrumento">
                    <p>ID: <strong>#${id}</strong></p>
                    <p>Categoría: <strong>${categoria}</strong></p>
                    <p>Stock disponible: <strong>${stock}</strong></p>
                    <p class="precio-destacado">${formatearPrecio(precio)}</p>
                </div>
                <div class="acciones-instrumento">
                    <button type="button" class="btn-primario btn-agregar-carrito" data-id="${id}" ${atributoDeshabilitado}>
                        + Carrito
                    </button>
                    <button type="button" class="btn-peligro btn-eliminar" data-id="${id}">
                        Eliminar
                    </button>
                </div>
            </article>
        `;
    });

    contenedorInstrumentos.innerHTML = tarjetasHtml.join("");
    vincularEventosTarjetas();
}

function renderizarCarrito(listaCarrito) {
    contenedorCarrito.innerHTML = "";

    if (listaCarrito.length === 0) {
        contenedorCarrito.innerHTML = `<p class="mensaje-vacio">Tu carrito está vacío. Agregá instrumentos desde el catálogo.</p>`;
        resumenCarrito.innerHTML = `<span>Total a pagar (0 unidades):</span><strong>$0</strong>`;
        return;
    }

    const itemsHtml = listaCarrito.map((item) => {
        const { id, nombre, categoria, precio, cantidad } = item;
        const subtotal = precio * cantidad;

        return `
            <div class="item-carrito">
                <div class="info-item-carrito">
                    <h3>${nombre}</h3>
                    <p>${categoria} | Precio unitario: ${formatearPrecio(precio)} | Cantidad: ${cantidad}</p>
                </div>
                <div class="acciones-item-carrito">
                    <span class="subtotal-item">${formatearPrecio(subtotal)}</span>
                    <button type="button" class="btn-peligro btn-quitar-carrito" data-id="${id}">Quitar 1</button>
                </div>
            </div>
        `;
    });

    const totalUnidades = listaCarrito.reduce((acumulador, item) => acumulador + item.cantidad, 0);
    const totalPagar = listaCarrito.reduce((acumulador, item) => acumulador + item.precio * item.cantidad, 0);

    contenedorCarrito.innerHTML = itemsHtml.join("");
    resumenCarrito.innerHTML = `
        <span>Total a pagar (${totalUnidades} unidades):</span>
        <strong>${formatearPrecio(totalPagar)}</strong>
    `;

    vincularEventosCarrito();
}

function vincularEventosTarjetas() {
    const botonesAgregar = document.querySelectorAll(".btn-agregar-carrito");
    const botonesEliminar = document.querySelectorAll(".btn-eliminar");

    botonesAgregar.forEach((boton) => {
        boton.addEventListener("click", (event) => {
            const idInstrumento = Number(event.target.dataset.id);
            agregarAlCarrito(idInstrumento);
        });
    });

    botonesEliminar.forEach((boton) => {
        boton.addEventListener("click", (event) => {
            const idInstrumento = Number(event.target.dataset.id);
            eliminarInstrumento(idInstrumento);
        });
    });
}

function vincularEventosCarrito() {
    const botonesQuitar = document.querySelectorAll(".btn-quitar-carrito");

    botonesQuitar.forEach((boton) => {
        boton.addEventListener("click", (event) => {
            const idInstrumento = Number(event.target.dataset.id);
            quitarDelCarrito(idInstrumento);
        });
    });
}

// Lógica de interacción, carrito, filtros y eventos
function obtenerInstrumentosFiltrados() {
    const consulta = inputBusqueda.value.trim().toLowerCase();
    const precioTexto = inputPrecioMaximo.value.trim();
    const precioMaximo = Number(precioTexto);

    return catalogoInstrumentos.filter((instrumento) => {
        const coincideTexto =
            consulta === "" ||
            instrumento.nombre.toLowerCase().includes(consulta) ||
            instrumento.categoria.toLowerCase().includes(consulta) ||
            String(instrumento.id) === consulta;

        const coincidePrecio =
            precioTexto === "" ||
            isNaN(precioMaximo) ||
            instrumento.precio <= precioMaximo;

        return coincideTexto && coincidePrecio;
    });
}

function actualizarVista() {
    renderizarEstadisticas(catalogoInstrumentos, carritoCompras);
    renderizarHistorial(historialInstrumentos);
    renderizarCatalogo(obtenerInstrumentosFiltrados());
    renderizarCarrito(carritoCompras);
}

function manejarEnvioFormulario(event) {
    event.preventDefault();

    const nombreInstrumento = inputNombre.value.trim();
    const opcionCategoria = Number(selectCategoria.value);
    const precioValor = inputPrecio.value.trim();
    const stockValor = inputStock.value.trim();
    const precio = Number(precioValor);
    const stock = Number(stockValor);

    if (nombreInstrumento === "") {
        mostrarFeedback("Error: debés ingresar un nombre válido para el instrumento.", "error");
        return;
    }

    if (precioValor === "" || isNaN(precio) || precio <= 0) {
        mostrarFeedback("Error: ingresá un precio numérico mayor a 0.", "error");
        return;
    }

    if (stockValor === "" || isNaN(stock) || stock % 1 !== 0 || stock < 1 || stock > 100) {
        mostrarFeedback("Error: ingresá un stock entero entre 1 y 100.", "error");
        return;
    }

    const instrumentoExistente = buscarInstrumentoObjeto(catalogoInstrumentos, nombreInstrumento);

    if (instrumentoExistente !== null) {
        instrumentoExistente.precio = precio;
        instrumentoExistente.agregarStock(stock);
        const { estadoRegistro, elementoEliminado } = registrarEnHistorial(instrumentoExistente, "Stock actualizado");

        mostrarFeedback(
            `Actualizado: ${instrumentoExistente.obtenerResumen()} | ${estadoRegistro} | Salió del historial: ${elementoEliminado}.`,
            "exito"
        );
    } else {
        const categoria = obtenerCategoria(opcionCategoria);
        const nuevoInstrumento = new Instrumento(
            proximoId,
            nombreInstrumento,
            categoria,
            precio,
            stock
        );
        nuevoInstrumento.actualizarEstadoStock();
        proximoId++;

        catalogoInstrumentos.push(nuevoInstrumento);
        const { estadoRegistro, elementoEliminado } = registrarEnHistorial(nuevoInstrumento, "Nuevo");

        mostrarFeedback(
            `Agregado: ${nuevoInstrumento.obtenerResumen()} | ${estadoRegistro} | Salió del historial: ${elementoEliminado}.`,
            "exito"
        );
    }

    formularioInstrumento.reset();
    actualizarVista();
}

function agregarAlCarrito(idInstrumento) {
    const instrumento = catalogoInstrumentos.find((item) => item.id === idInstrumento);

    if (instrumento === undefined) {
        return;
    }

    const stockDescontado = instrumento.descontarStock(1);

    if (!stockDescontado) {
        mostrarFeedback(`No queda stock disponible de ${instrumento.nombre}.`, "error");
        return;
    }

    const itemExistente = carritoCompras.find((item) => item.id === idInstrumento);

    if (itemExistente !== undefined) {
        itemExistente.cantidad++;
    } else {
        carritoCompras.push({
            id: instrumento.id,
            nombre: instrumento.nombre,
            categoria: instrumento.categoria,
            precio: instrumento.precio,
            cantidad: 1
        });
    }

    registrarEnHistorial(instrumento, "Al carrito");
    mostrarFeedback(`Se agregó "${instrumento.nombre}" (${formatearPrecio(instrumento.precio)}) al carrito.`, "exito");
    actualizarVista();
}

function quitarDelCarrito(idInstrumento) {
    const itemCarrito = carritoCompras.find((item) => item.id === idInstrumento);

    if (itemCarrito === undefined) {
        return;
    }

    const instrumentoCatalogo = catalogoInstrumentos.find((item) => item.id === idInstrumento);

    if (instrumentoCatalogo !== undefined) {
        instrumentoCatalogo.agregarStock(1);
    }

    if (itemCarrito.cantidad > 1) {
        itemCarrito.cantidad--;
    } else {
        const indice = carritoCompras.indexOf(itemCarrito);
        carritoCompras.splice(indice, 1);
    }

    mostrarFeedback(`Se quitó 1 unidad de "${itemCarrito.nombre}" del carrito.`, "info");
    actualizarVista();
}

function vaciarCarrito() {
    if (carritoCompras.length === 0) {
        mostrarFeedback("El carrito ya está vacío.", "info");
        return;
    }

    carritoCompras.forEach((item) => {
        const instrumentoCatalogo = catalogoInstrumentos.find((prod) => prod.id === item.id);
        if (instrumentoCatalogo !== undefined) {
            instrumentoCatalogo.agregarStock(item.cantidad);
        }
    });

    carritoCompras.splice(0, carritoCompras.length);
    mostrarFeedback("Carrito vaciado. Se restauró el stock al catálogo.", "info");
    actualizarVista();
}

function finalizarCompra() {
    if (carritoCompras.length === 0) {
        mostrarFeedback("Error: agregá al menos un instrumento antes de finalizar la compra.", "error");
        return;
    }

    const totalCompra = carritoCompras.reduce(
        (acumulador, item) => acumulador + item.precio * item.cantidad,
        0
    );
    const totalUnidades = carritoCompras.reduce(
        (acumulador, item) => acumulador + item.cantidad,
        0
    );

    carritoCompras.splice(0, carritoCompras.length);
    mostrarFeedback(
        `¡Compra confirmada! Adquiriste ${totalUnidades} instrumento(s) por un total de ${formatearPrecio(totalCompra)}.`,
        "exito"
    );
    actualizarVista();
}

function eliminarInstrumento(idInstrumento) {
    const instrumento = catalogoInstrumentos.find((item) => item.id === idInstrumento);

    if (instrumento === undefined) {
        return;
    }

    const indiceCatalogo = catalogoInstrumentos.indexOf(instrumento);
    catalogoInstrumentos.splice(indiceCatalogo, 1);

    const itemCarrito = carritoCompras.find((item) => item.id === idInstrumento);
    if (itemCarrito !== undefined) {
        const indiceCarrito = carritoCompras.indexOf(itemCarrito);
        carritoCompras.splice(indiceCarrito, 1);
    }

    mostrarFeedback(`Se eliminó "${instrumento.nombre}" (ID #${instrumento.id}) del catálogo.`, "info");
    actualizarVista();
}

function manejarFiltroTeclado() {
    const filtrados = obtenerInstrumentosFiltrados();
    const hayResultados = filtrados.some((instrumento) => instrumento.id > 0);

    renderizarCatalogo(filtrados);

    if (inputBusqueda.value.trim() === "" && inputPrecioMaximo.value.trim() === "") {
        mostrarFeedback(`Mostrando todos los instrumentos (${catalogoInstrumentos.length}).`, "info");
    } else if (hayResultados) {
        mostrarFeedback(`Filtro activo: se encontraron ${filtrados.length} instrumento(s).`, "info");
    } else {
        mostrarFeedback("Filtro activo: ningún instrumento coincide con la búsqueda.", "error");
    }
}

function limpiarFiltros() {
    inputBusqueda.value = "";
    inputPrecioMaximo.value = "";
    renderizarCatalogo(catalogoInstrumentos);
    mostrarFeedback(`Filtros limpiados. Mostrando ${catalogoInstrumentos.length} instrumento(s).`, "info");
}

// Registro de eventos globales e inicialización
formularioInstrumento.addEventListener("submit", manejarEnvioFormulario);
inputBusqueda.addEventListener("keyup", manejarFiltroTeclado);
inputBusqueda.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        limpiarFiltros();
    }
});
inputPrecioMaximo.addEventListener("keyup", manejarFiltroTeclado);
inputPrecioMaximo.addEventListener("change", manejarFiltroTeclado);
btnLimpiarFiltros.addEventListener("click", limpiarFiltros);
btnVaciarCarrito.addEventListener("click", vaciarCarrito);
btnFinalizarCompra.addEventListener("click", finalizarCompra);

actualizarVista();