// =============================================================================
//  🚀  SPACEX FLIGHT CONTROL CENTER
//  Centro de Control de Lanzamientos Espaciales
//
//  Proyecto de Desempeño · SENA Formación Complementaria 3406211
//  Módulo: JavaScript · Unidades 1 a 7
//
//  INSTRUCCIONES PARA EL APRENDIZ:
//  ─────────────────────────────────────────────────────────────────────────────
//  Este archivo está vacío. Tu tarea es implementar todas las funciones
//  necesarias para que la aplicación funcione de acuerdo al enunciado.
//
//  Pasos recomendados:
//    1. Lee el enunciado completo en ENUNCIADO.md
//    2. Abre spacex_control_vuelos.html en el navegador con F12 activo
//    3. Revisa el HTML para conocer los IDs disponibles
//    4. Revisa el CSS para conocer las clases que debes aplicar
//    5. Implementa las secciones de este archivo en orden
//
//  IMPORTANTE: No modifiques spacex_control_vuelos.html ni styles-vuelos.css
// =============================================================================


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 1 — ALMACÉN DE DATOS
//
//  Declara aquí las variables que guardarán el estado global de la aplicación:
//  la colección de lanzamientos registrados y cualquier variable de control
//  que necesites para el funcionamiento de la interfaz.
//
//  Piensa en qué tipo de estructura de datos es más apropiada para
//  mantener una lista de registros, cada uno con múltiples propiedades.
// ─────────────────────────────────────────────────────────────────────────────
    const lanzamientos = [];
    let filtrosActivo = "todos";
    let contadorLanzamientos = 1;
    let editlanzamientos = null;



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 2 — FUNCIONES UTILITARIAS
//
//  Funciones de propósito general que pueden reutilizarse en distintas
//  partes del código. Considera qué operaciones se repiten frecuentemente
//  y valdría la pena encapsular como función auxiliar.
//
//  Por ejemplo: generar un identificador único para cada registro,
//  o transformar una fecha al formato que se mostrará en las tarjetas.
// ─────────────────────────────────────────────────────────────────────────────
    function crearid() {
        return "SX-" + String(contadorLanzamientos++).padStart(4, "0")
    }
    console.log(crearid());

    function formatearFecha(fecha) {
    const d = new Date(fecha) 
    
    const dia  = d.getDate()     
    const mes  = d.getMonth() + 1 
    const anio = d.getFullYear()  
    const hora = d.getHours()     
    const min  = d.getMinutes()   
    
    return String(dia).padStart(2, "0") + "/" + String(mes).padStart(2, "0") + "/" + anio + " " + String(hora).padStart(2, "0") + ":" + String(min).padStart(2, "0")
}

console.log(formatearFecha("2026-05-31T22:00"))


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 3 — RENDERIZADO DE TARJETAS
//
//  Funciones que leen el almacén de datos y convierten cada lanzamiento
//  en un elemento HTML visible dentro del contenedor del grid.
//
//  La tarjeta debe construirse como un elemento del DOM con la estructura
//  documentada en el archivo HTML. Revisa los comentarios del grid para
//  conocer exactamente qué clases y atributos debe tener cada parte.
//
//  IDs relevantes del HTML:
//    · #grid-lanzamientos  → contenedor donde se insertan las tarjetas
//    · #estado-vacio       → se muestra cuando no hay tarjetas
//    · #contador-visibles  → muestra cuántas tarjetas son visibles
//    · #contador-lanzamientos → contador de vuelos en la topbar
// ─────────────────────────────────────────────────────────────────────────────
    function crearTarjeta(lanzamiento) {
    const card = document.createElement("article");
    card.className = "organism-launch-card organism-launch-card--" + lanzamiento.estado;
    card.dataset.id     = lanzamiento.id;
    card.dataset.tipo   = lanzamiento.tipo;
    card.dataset.estado = lanzamiento.estado;
 
    // Header
    const header = document.createElement("div");
    header.className = "molecule-card-header";
 
    const idEl = document.createElement("span");
    idEl.className = "molecule-card-header__id atom-mono";
    idEl.textContent = lanzamiento.id;
 
    const badge = document.createElement("span");
    badge.className = "atom-badge atom-badge--" + lanzamiento.estado;
    badge.textContent = lanzamiento.estado.toUpperCase();
 
    header.appendChild(idEl);
    header.appendChild(badge);
 
    // Body
    const body = document.createElement("div");
    body.className = "molecule-card-body";
 
    const nombre = document.createElement("div");
    nombre.className = "molecule-card-body__name";
    nombre.textContent = lanzamiento.nombre;
 
    const tipo = document.createElement("div");
    tipo.className = "molecule-card-body__type";
    tipo.textContent = lanzamiento.tipo.toUpperCase();
 
    const objetivo = document.createElement("div");
    objetivo.className = "molecule-card-body__objective";
    objetivo.textContent = lanzamiento.objetivo;
 
    const fecha = document.createElement("div");
    fecha.className = "molecule-card-body__date atom-mono";
    fecha.textContent = formatearFecha(lanzamiento.fecha);
 
    body.appendChild(nombre);
    body.appendChild(tipo);
    body.appendChild(objetivo);
    body.appendChild(fecha);
 
    // Footer
    const footer = document.createElement("div");
    footer.className = "molecule-card-footer";
 
    const btnEditar = document.createElement("button");
    btnEditar.className = "atom-btn atom-btn--secondary atom-btn--sm";
    btnEditar.dataset.action = "editar";
    btnEditar.dataset.id = lanzamiento.id;
    btnEditar.textContent = "EDITAR";
    btnEditar.addEventListener("click", () => activarEdicion(lanzamiento.id));
 
    const btnCancelar = document.createElement("button");
    btnCancelar.className = "atom-btn atom-btn--danger atom-btn--sm";
    btnCancelar.dataset.action = "cancelar";
    btnCancelar.dataset.id = lanzamiento.id;
    btnCancelar.textContent = "CANCELAR";
    btnCancelar.addEventListener("click", () => cancelarLanzamiento(lanzamiento.id));
 
    footer.appendChild(btnEditar);
    footer.appendChild(btnCancelar);
 
    card.appendChild(header);
    card.appendChild(body);
    card.appendChild(footer);
 
    return card;
}
 
function renderizarTarjetas() {
    const grid        = document.getElementById("grid-lanzamientos");
    const estadoVacio = document.getElementById("estado-vacio");
    const contVis     = document.getElementById("contador-visibles");
    const contTop     = document.getElementById("contador-lanzamientos");
 
    // Eliminar tarjetas anteriores
    const viejas = grid.querySelectorAll(".organism-launch-card");
    viejas.forEach(t => t.remove());
 
    // Filtrar según estado activo
    const lista = filtrosActivo === "todos"
        ? lanzamientos
        : lanzamientos.filter(l => l.estado === filtrosActivo);
 
    // Mostrar u ocultar estado vacío
    if (lista.length === 0) {
        estadoVacio.style.display = "";
    } else {
        estadoVacio.style.display = "none";
        lista.forEach(l => {
            const tarjeta = crearTarjeta(l);
            grid.appendChild(tarjeta);
        });
    }
 
    contVis.textContent = lista.length + " REGISTROS";
    contTop.textContent = lanzamientos.length;
 
    actualizarEstadisticas();
}
 


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 4 — ANIMACIONES DE TARJETAS (HOVER)
//
//  Cada tarjeta creada debe escuchar eventos del cursor y responder
//  aplicando o removiendo la clase CSS que activa la animación.
//
//  La clase de activación está definida en el archivo de estilos.
//  El CSS ya tiene la transición configurada para entrada y salida.
//
//  Eventos que debes capturar en cada tarjeta:
//    · mouseover  → activar el estado de hover
//    · mouseout   → desactivar el estado de hover
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 5 — FORMULARIO: REGISTRO Y EDICIÓN
//
//  Función que responde al evento de envío del formulario.
//  Debe leer el valor de cada campo, verificar que no estén vacíos,
//  construir el objeto del lanzamiento y añadirlo al almacén.
//  Si el campo oculto de edición contiene un ID, debe actualizar el
//  registro existente en lugar de crear uno nuevo.
//
//  IDs relevantes del HTML:
//    · #form-lanzamiento        → el elemento <form>
//    · #input-nombre-serie      → campo texto nombre
//    · #select-tipo-cohete      → campo selección tipo
//    · #input-fecha-lanzamiento → campo fecha y hora
//    · #input-objetivo-mision   → campo texto objetivo
//    · #input-id-edicion        → campo oculto con el ID en modo edición
//    · #btn-registrar           → botón principal del formulario
//    · #btn-cancelar-edicion    → botón para salir del modo edición
// ─────────────────────────────────────────────────────────────────────────────

    function manejarFormulario(evento) {
    evento.preventDefault();
 
    try {
        const nombre   = document.getElementById("input-nombre-serie").value.trim();
        const tipo     = document.getElementById("select-tipo-cohete").value;
        const fecha    = document.getElementById("input-fecha-lanzamiento").value;
        const objetivo = document.getElementById("input-objetivo-mision").value.trim();
        const idOculto = document.getElementById("input-id-edicion").value;
 
        // Validación: campos vacíos
        if (!nombre || !tipo || !fecha || !objetivo) {
            alert("⚠ TODOS LOS CAMPOS SON REQUERIDOS");
            return;
        }
 
        if (idOculto) {
            // Modo edición: actualizar registro existente
            const index = lanzamientos.findIndex(l => l.id === idOculto);
            if (index !== -1) {
                lanzamientos[index].nombre   = nombre;
                lanzamientos[index].tipo     = tipo;
                lanzamientos[index].fecha    = fecha;
                lanzamientos[index].objetivo = objetivo;
            }
        } else {
            // Modo registro: crear nuevo lanzamiento
            const nuevo = {
                id:      crearid(),
                nombre,
                tipo,
                fecha,
                objetivo,
                estado:  "pendiente"
            };
            lanzamientos.push(nuevo);
        }
 
        limpiarFormulario();
        renderizarTarjetas();
 
    } catch (error) {
        alert("ERROR: " + error.message);
    }
}
 
function limpiarFormulario() {
    document.getElementById("input-nombre-serie").value      = "";
    document.getElementById("select-tipo-cohete").value      = "";
    document.getElementById("input-fecha-lanzamiento").value = "";
    document.getElementById("input-objetivo-mision").value   = "";
    document.getElementById("input-id-edicion").value        = "";
    document.getElementById("btn-cancelar-edicion").style.display = "none";
    document.getElementById("btn-registrar").textContent = "▶ REGISTRAR LANZAMIENTO";
    idEnEdicion = null;
}

// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 6 — CAMBIOS DE ESTADO
//
//  Funciones que modifican un lanzamiento existente:
//    · Modo edición: cargar los datos del registro en el formulario
//    · Cancelación: cambiar el estado del registro a "cancelado"
//
//  Las tarjetas tienen botones con los atributos data-id y data-action.
//  Puedes usar estos atributos para saber qué registro modificar y
//  qué acción ejecutar cuando el usuario hace clic.
// ─────────────────────────────────────────────────────────────────────────────
    function activarEdicion(id) {
    const lanzamiento = lanzamientos.find(l => l.id === id);
    if (!lanzamiento || lanzamiento.estado !== "pendiente") return;
 
    document.getElementById("input-nombre-serie").value      = lanzamiento.nombre;
    document.getElementById("select-tipo-cohete").value      = lanzamiento.tipo;
    document.getElementById("input-fecha-lanzamiento").value = lanzamiento.fecha;
    document.getElementById("input-objetivo-mision").value   = lanzamiento.objetivo;
    document.getElementById("input-id-edicion").value        = lanzamiento.id;
    document.getElementById("btn-cancelar-edicion").style.display = "";
    document.getElementById("btn-registrar").textContent = "▶ GUARDAR CAMBIOS";
    idEnEdicion = id;
}
 
function cancelarLanzamiento(id) {
    const lanzamiento = lanzamientos.find(l => l.id === id);
    if (!lanzamiento || lanzamiento.estado !== "pendiente") return;
    lanzamiento.estado = "cancelado";
    renderizarTarjetas();
}
 


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 7 — FILTRADO POR ESTADO
//
//  Funciones que muestran u ocultan tarjetas según el filtro activo.
//  Al aplicar un filtro, solo deben verse las tarjetas que coincidan
//  con el estado seleccionado. El botón activo debe marcarse visualmente.
//
//  IDs relevantes del HTML:
//    · #grupo-filtros  → contenedor de los botones de filtro
//
//  Atributo en los botones de filtro: data-filter
//  Valores posibles: "todos" · "pendiente" · "lanzado" · "cancelado"
//
//  Clase CSS del botón activo: atom-btn--filter-active
// ─────────────────────────────────────────────────────────────────────────────

    function aplicarFiltro(filtro) {
    filtrosActivo = filtro;
 
    const botones = document.querySelectorAll("#grupo-filtros .atom-btn--filter");
    botones.forEach(btn => {
        if (btn.dataset.filter === filtro) {
            btn.classList.add("atom-btn--filter-active");
        } else {
            btn.classList.remove("atom-btn--filter-active");
        }
    });
 
    renderizarTarjetas();
}
 
 

// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 8 — RELOJ Y MONITOREO AUTOMÁTICO
//
//  Un intervalo de tiempo que se ejecuta cada segundo y realiza dos tareas:
//
//    Tarea A: Reloj en tiempo real
//      Obtener la hora actual en UTC y mostrarla en el elemento del reloj
//      usando el formato HH:MM:SSZ (horas, minutos, segundos + letra Z).
//
//    Tarea B: Detección automática de lanzamientos
//      Recorrer el almacén y buscar registros con estado "pendiente"
//      cuya fecha programada ya se haya alcanzado o superado.
//      Cuando se detecte uno, cambiar su estado a "lanzado" y
//      actualizar la vista para reflejar el cambio.
//
//  ID relevante del HTML:
//    · #reloj-principal → elemento donde se despliega la hora
// ─────────────────────────────────────────────────────────────────────────────
    function tickRelojYMonitor() {
    // Tarea A: Reloj UTC
    const ahora = new Date();
    const h = String(ahora.getUTCHours()).padStart(2, "0");
    const m = String(ahora.getUTCMinutes()).padStart(2, "0");
    const s = String(ahora.getUTCSeconds()).padStart(2, "0");
    document.getElementById("reloj-principal").textContent = h + ":" + m + ":" + s + "Z";
 
    // Tarea B: Detección automática de lanzamientos por fecha
    let huboCambio = false;
    lanzamientos.forEach(l => {
        if (l.estado === "pendiente") {
            const fechaProgramada = new Date(l.fecha);
            if (ahora >= fechaProgramada) {
                l.estado = "lanzado";
                huboCambio = true;
            }
        }
    });
 
    if (huboCambio) renderizarTarjetas();
}
 


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 9 — ESTADÍSTICAS
//
//  Función que recorre el almacén, cuenta los registros por estado
//  y actualiza los elementos del panel de estadísticas con los totales.
//
//  IDs relevantes del HTML:
//    · #stat-pendientes  → contador de lanzamientos pendientes
//    · #stat-lanzados    → contador de lanzamientos ejecutados
//    · #stat-cancelados  → contador de lanzamientos cancelados
//    · #stat-total       → total de registros en el sistema
// ─────────────────────────────────────────────────────────────────────────────
    function actualizarEstadisticas() {
    document.getElementById("stat-pendientes").textContent = lanzamientos.filter(l => l.estado === "pendiente").length;
    document.getElementById("stat-lanzados").textContent   = lanzamientos.filter(l => l.estado === "lanzado").length;
    document.getElementById("stat-cancelados").textContent = lanzamientos.filter(l => l.estado === "cancelado").length;
    document.getElementById("stat-total").textContent      = lanzamientos.length;
}



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 10 — INICIALIZACIÓN
//
//  Punto de arranque de la aplicación. Todo el código que necesita
//  interactuar con elementos del DOM debe ejecutarse aquí, dentro de
//  un mecanismo que garantice que la página ya terminó de cargar.
//
//  Desde aquí debes:
//    · Conectar los eventos del formulario y los botones
//    · Iniciar el intervalo del reloj y el monitor automático
//    · Hacer el primer renderizado y actualizar las estadísticas
// ─────────────────────────────────────────────────────────────────────────────
    document.addEventListener("DOMContentLoaded", () => {
 
    // Conectar formulario
    document.getElementById("form-lanzamiento").addEventListener("submit", manejarFormulario);
 
    // Botón cancelar edición
    document.getElementById("btn-cancelar-edicion").style.display = "none";
    document.getElementById("btn-cancelar-edicion").addEventListener("click", limpiarFormulario);
 
    // Conectar filtros
    document.getElementById("grupo-filtros").addEventListener("click", (e) => {
        const btn = e.target.closest(".atom-btn--filter");
        if (btn && btn.dataset.filter) {
            aplicarFiltro(btn.dataset.filter);
        }
    });
 
    // Iniciar reloj y monitor automático
    setInterval(tickRelojYMonitor, 1000);
    tickRelojYMonitor();
 
    // Primer renderizado
    renderizarTarjetas();
    actualizarEstadisticas();
});
 