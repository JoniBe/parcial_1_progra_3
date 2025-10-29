// Constantes
const FORMULARIO_ID = "frmFormulario";
const INPUT_PINTURA_ID = "inputID";
const INPUT_MARCA_ID = "inputMarca";
const INPUT_PRECIO_ID = "inputPrecio";
const INPUT_COLOR_ID = "inputColor";
const INPUT_CANTIDAD_ID = "inputCantidad";
const BTN_AGREGAR_ID = "btnAgregar";
const BTN_MODIFICAR_ID = "btnModificar";
const DIV_LISTADO_ID = "divListado";
const ALERTA_TOAST_ID = "alertaToast";
const SPINNER_ID = "spinner";
const BTN_FILTRO_ID = "btnFiltro";
const BTN_PROMEDIO_ID = "btnPromedio";
const BTN_ESTADISTICAS_ID = "btnEstadisticas";
const DIV_ESTADISTICAS_CONTAINER_ID = "estadisticas-container";
const BTN_DESCARGAR_CSV_ID = "btnDescargarCSV";

// Variables para guardar elementos del DOM
let formulario,
    inputId,
    inputMarca,
    inputPrecio,
    inputColor,
    inputCantidad,
    btnAgregar,
    btnModificar,
    divListado,
    alertaToast,
    spinner,
    btnFiltro,
    btnPromedio,
    btnEstadisticas,
    divEstadisticasContainer,
    btnDescargarCSV;


// Función para cargar elementos del DOM usando los IDs definidos
const cargarElementosDelDOM = () => {
    formulario = document.getElementById(FORMULARIO_ID);
    inputId = document.getElementById(INPUT_PINTURA_ID);
    inputMarca = document.getElementById(INPUT_MARCA_ID);
    inputPrecio = document.getElementById(INPUT_PRECIO_ID);
    inputColor = document.getElementById(INPUT_COLOR_ID);
    inputCantidad = document.getElementById(INPUT_CANTIDAD_ID);
    btnAgregar = document.getElementById(BTN_AGREGAR_ID);
    btnModificar = document.getElementById(BTN_MODIFICAR_ID);
    divListado = document.getElementById(DIV_LISTADO_ID);
    alertaToast = document.getElementById(ALERTA_TOAST_ID);
    spinner = document.getElementById(SPINNER_ID);
    btnFiltro = document.getElementById(BTN_FILTRO_ID);
    btnPromedio = document.getElementById(BTN_PROMEDIO_ID);
    btnEstadisticas = document.getElementById(BTN_ESTADISTICAS_ID);
    divEstadisticasContainer = document.getElementById(DIV_ESTADISTICAS_CONTAINER_ID);
    btnDescargarCSV = document.getElementById(BTN_DESCARGAR_CSV_ID);
};

// Función para llamar al servicio y obtener las pinturas
const cargarPinturas = async () => {
    try {
        mostrarSpinner();
        const pinturas = await window.apiService.getPinturas();
        renderizarTablaDePinturas(pinturas);
    } catch (error) {
        mostrarAlerta("Hubo un error al obtener las pinturas", "danger");
    } finally {
        esconderSpinner();
    }
};

// Renderizar tabla de pinturas
const renderizarTablaDePinturas = (pinturas) => {
    divListado.innerHTML = "";

    const tabla = document.createElement("table");
    tabla.classList.add("table", "table-striped", "table-hover");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    const headers = ["id", "marca", "precio", "color", "cantidad", "acciones"];
    headers.forEach((headerText) => {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = headerText.toUpperCase();
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    tabla.appendChild(thead);

    const tbody = document.createElement("tbody");
    pinturas.forEach((pintura) => {
        const row = document.createElement("tr");

        headers.forEach((key) => {
            const td = document.createElement("td");
            if (key === "color") {
                const inputMostrarColor = document.createElement("input");
                inputMostrarColor.type = "color";
                inputMostrarColor.value = pintura[key];
                inputMostrarColor.disabled = true;
                td.appendChild(inputMostrarColor);
                row.appendChild(td);
            } else if (key === "acciones") {
                agregarBotonesAcciones(td, pintura.id);
            } else {
                td.textContent = pintura[key];
            }
            row.appendChild(td);
        });

        tbody.appendChild(row);
    });

    tabla.appendChild(tbody);

    const tablaContenedor = document.createElement("div");
    tablaContenedor.classList.add("table-responsive");
    tablaContenedor.appendChild(tabla);

    divListado.appendChild(tablaContenedor);
};

const agregarBotonesAcciones = (td, pinturaId) => {
    const btnModificar = document.createElement("button");
    btnModificar.classList.add("btn", "btn-primary");
    const iconModificar = document.createElement("i");
    iconModificar.classList.add("bi", "bi-pencil-square", "text-white");
    btnModificar.appendChild(iconModificar);

    btnModificar.addEventListener("click", async () => {
        cargarPinturaParaModificar(pinturaId);
    });

    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn", "btn-danger");
    const iconEliminar = document.createElement("i");
    iconEliminar.classList.add("bi", "bi-trash", "text-white");
    btnEliminar.prepend(iconEliminar);

    btnEliminar.addEventListener("click", async () => {
        eliminarPinturaConConfirmacion(pinturaId);
    });

    const divContenedor = document.createElement("div");
    divContenedor.classList.add("d-flex", "justify-content-center", "gap-2");
    divContenedor.appendChild(btnModificar);
    divContenedor.appendChild(btnEliminar);
    td.appendChild(divContenedor);
};

// Función para agregar una nueva pintura
const agregarNuevaPintura = async () => {
    try {
        mostrarSpinner();
        const nuevaPintura = {
            marca: inputMarca.value,
            precio: inputPrecio.value,
            color: inputColor.value,
            cantidad: inputCantidad.value,
        };
        await window.apiService.createPintura(nuevaPintura);
        mostrarAlerta("Pintura agregada con éxito");
        resetearFormulario();
        cargarPinturas();
    } catch (error) {
        mostrarAlerta("Hubo un error al agregar la pintura", "danger");
    } finally {
        esconderSpinner();
    }
};

// Función para obtener pintura y cargarla en el formulario
const cargarPinturaParaModificar = async (pinturaId) => {
    try {
        mostrarSpinner();
        const { exito, pintura } = await window.apiService.getPinturaById(
            pinturaId
        );
        if (exito) {
            const { id, marca, precio, color, cantidad } = pintura;
            inputId.value = id;
            inputMarca.value = marca;
            inputPrecio.value = precio;
            inputColor.value = color;
            inputCantidad.value = cantidad;
        } else {
            mostrarAlerta("No se encontró la pintura", "danger");
            return;
        }
    } catch (error) {
        mostrarAlerta("Hubo un error al obtener la pintura", "danger");
        return;
    } finally {
        esconderSpinner();
    }
};

// Función para eliminar pintura con confirmación
const eliminarPinturaConConfirmacion = async (pinturaId) => {
    try {
        const confirmacion = confirm(
            "¿Estás seguro de que deseas eliminar esta pintura?"
        );
        if (!confirmacion) return;
        mostrarSpinner();
        await window.apiService.deleteUsuario(pinturaId);
        mostrarAlerta("Pintura eliminada con éxito");
        cargarPinturas();
    } catch (error) {
        mostrarAlerta("Hubo un error al eliminar la pintura", "danger");
    } finally {
        esconderSpinner();
    }
};

// Función para modificar pintura
const modificarPintura = async () => {
    try {
        mostrarSpinner();
        const pinturaModificada = {
            marca: inputMarca.value,
            precio: inputPrecio.value,
            color: inputColor.value,
            cantidad: inputCantidad.value,
        };
        const pinturaId = inputId.value;
        await window.apiService.updatePintura(pinturaId, pinturaModificada);
        mostrarAlerta("Pintura modificada con éxito");
        resetearFormulario();
        cargarPinturas();
    } catch (error) {
        mostrarAlerta("Hubo un error al modificar la pintura", "danger");
    } finally {
        esconderSpinner();
    }
};

// Validar Formulario
const validarFormulario = (event) => {
    event.preventDefault();

    if (!formulario.checkValidity()) {
        event.stopPropagation();
        mostrarAlerta(
            "El formulario está incompleto o contiene errores.",
            "danger"
        );
    }

    // Procesar campos validos
    const validFields = formulario.querySelectorAll(":valid");
    validFields.forEach((field) => {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
    });

    // Procesar campos invalidos
    const invalidFields = formulario.querySelectorAll(":invalid");
    invalidFields.forEach((field) => {
        field.classList.remove("is-valid");
        field.classList.add("is-invalid");
        const { id, validity } = field;
        console.log(validity);
        const errorDiv = document.getElementById(`error-${id}`);
        if (errorDiv) {
            let errorMsg = "";
            if (validity.valueMissing) {
                errorMsg = "Este campo es obligatorio.";
            } else if (validity.typeMismatch) {
                errorMsg = "El formato no es correcto.";
            } else if (validity.rangeUnderflow || validity.rangeOverflow) {
                errorMsg = `El valor ingresado debe estar entre ${field.min} y ${field.max}.`;
            } else if (validity.stepMismatch) {
                errorMsg = `El valor ingresado debe ser un múltiplo de ${field.step}.`;
            } else {
                errorMsg = "Valor inválido.";
            }
            errorDiv.textContent = errorMsg;
        }
    });
    return formulario.checkValidity();
};

// Resetear formulario y validaciones de campos
const resetearFormulario = () => {
    const fields = formulario.querySelectorAll("input");
    fields.forEach((field) => {
        field.value = field.id === INPUT_COLOR_ID ? "#FF0000" : "";
        field.classList.remove("is-valid", "is-invalid");
    });
};

// Función para manejar alertas
const mostrarAlerta = (mensaje, tipo = "success") => {
    alertaToast.className = `toast position-fixed top-5 end-0 rounded-3 text-bg-${tipo}`;

    const toastBody = alertaToast.querySelector(".toast-body");
    toastBody.textContent = mensaje;
    const bootstrapToast = bootstrap.Toast.getOrCreateInstance(alertaToast);
    bootstrapToast.show();
};

// Funciones para mostrar/esconder spinner
const mostrarSpinner = () => {
    spinner.classList.remove("d-none");
    spinner.classList.add("d-flex");
}

const esconderSpinner = () => {
    spinner.classList.remove("d-flex");
    spinner.classList.add("d-none");
}

// Función para filtrar por marca
const filtrarPorMarca = async () => {
    try {
        const marca = inputMarca.value.trim().toLowerCase();
        if (!marca) {
            mostrarAlerta("Por favor, ingrese un valor en el campo Marca para poder filtrar", "warning");
            cargarPinturas();
            return;
        }
        mostrarSpinner();
        const pinturas = await window.apiService.getPinturas();
        const pinturasFiltradas = pinturas.filter(pintura => pintura.marca?.toLowerCase() === marca);
        if (pinturasFiltradas.length === 0) {
            divListado.innerHTML = `No existen pinturas de la marca: ${marca}`; // Limpiar el listado si no hay resultados
            return;
        }
        renderizarTablaDePinturas(pinturasFiltradas);
    } catch (error) {
        mostrarAlerta("Hubo un error al filtrar las pinturas", "danger");
    } finally {
        esconderSpinner();
    }
}

// Función para mostrar promedio de precios
const mostrarPromedioPrecios = async () => {
    try {
        const pinturasEnTabla = divListado.querySelectorAll("tbody tr");
        if (pinturasEnTabla.length === 0) {
            mostrarAlerta("No hay pinturas para calcular el promedio", "warning");
            return;
        }
        let sumaPrecios = 0;
        pinturasEnTabla.forEach(row => {
            const precio = parseFloat(row.cells[2].textContent || 0);
            sumaPrecios += precio;
        });
        const promedio = (sumaPrecios / pinturasEnTabla.length).toFixed(2);
        mostrarAlerta(`El precio promedio es: $${promedio}`, "info");
    } catch (error) {
        mostrarAlerta(`Hubo un error al calcular el promedio: ${error}`, "danger");
    }
}

// Función para cargar estadísticas
const cargarEstadisticas = async () => {
    try {
        mostrarSpinner();

        const pinturas = await window.apiService.getPinturas();
        const totalPinturas = pinturas.length;
        const pinturaMasCara = pinturas.reduce((max, p) => p.precio && parseFloat(p.precio) > parseFloat(max.precio) ? p : max, pinturas[0]);
        const marcasUnicas = [...new Set(pinturas.map(p => p.marca))];
        const promedioPrecio = (pinturas.reduce((sum, p) => sum + parseFloat(p.precio || 0), 0) / totalPinturas).toFixed(2);

        divEstadisticasContainer.innerHTML = "";
        generarEstadistica("Total de pinturas", totalPinturas);
        generarEstadistica("Pintura más cara", pinturaMasCara ? `${pinturaMasCara.marca} - $${pinturaMasCara.precio}` : "N/A");
        generarEstadistica("Marcas únicas", marcasUnicas.join(", "));
        generarEstadistica("Precio promedio", `$${promedioPrecio}`);
    } catch (error) {
        mostrarAlerta("Hubo un error al cargar las estadísticas", "danger");
    } finally {
        esconderSpinner();
    }
}

// Funcion para generar una estadística individual
const generarEstadistica = (titulo, valor) => {
    const card = document.createElement("div");
    card.classList.add("card", "mb-3");
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");
    const cardTitle = document.createElement("h5");
    cardTitle.classList.add("card-title");
    cardTitle.textContent = titulo;
    const cardText = document.createElement("p");
    cardText.classList.add("card-text");
    cardText.textContent = valor;
    cardBody.appendChild(cardTitle);
    cardBody.appendChild(cardText);
    card.appendChild(cardBody);
    divEstadisticasContainer.appendChild(card);
}

// Función para descargar la tabla en formato CSV
const descargarTablaCSV = async () => {
    try {
        mostrarSpinner();

        const pinturas = await window.apiService.getPinturas();
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "ID,MARCA,PRECIO,COLOR,CANTIDAD\n";
        pinturas.forEach(pintura => {
            const row = `${pintura.id},${pintura.marca},${pintura.precio},${pintura.color.replace('#', '')},${pintura.cantidad}\n`;
            csvContent += row;
        });

        console.log(csvContent);

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "pinturas.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        mostrarAlerta("Tabla descargada exitosamente");
    } catch (error) {
        mostrarAlerta(`Hubo un error al descargar la tabla: ${error}`, "danger");
    } finally {
        esconderSpinner();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    cargarElementosDelDOM();

    cargarPinturas();

    formulario.addEventListener("reset", (e) => {
        e.preventDefault();
        resetearFormulario();
    });

    btnAgregar.addEventListener("click", (e) => {
        const esValido = validarFormulario(e);
        if (esValido) {
            agregarNuevaPintura();
        }
    });

    btnModificar.addEventListener("click", (e) => {
        const esValido = validarFormulario(e);
        if (esValido) {
            modificarPintura();
        }
    });

    btnFiltro.addEventListener("click", (e) => {
        filtrarPorMarca();
    });

    btnPromedio.addEventListener("click", (e) => {
        mostrarPromedioPrecios();
    });

    btnEstadisticas.addEventListener("click", (e) => {
        cargarEstadisticas();
    });

    btnDescargarCSV.addEventListener("click", (e) => {
        descargarTablaCSV();
    });
});
