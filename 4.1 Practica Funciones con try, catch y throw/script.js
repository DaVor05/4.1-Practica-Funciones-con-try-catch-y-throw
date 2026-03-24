//Estado de la aplicación//
const historial = [];

//Lógica de Operaciones y Validaciones//
function calcularOperacion(v1, v2, op) {
    //Validar campos vacíos
    if (v1 === "" || v2 === "" || op === "") {
        throw new Error("Campos vacíos: Por favor complete todos los datos.");
    }

    const n1 = Number(v1);
    const n2 = Number(v2);

    //Validar si son números//
    if (isNaN(n1) || isNaN(n2)) {
        throw new Error("Datos no numéricos: Ingrese solo números válidos.");
    }

    //Lógica de cálculo//
    switch (op) {
        case 'suma': return n1 + n2;
        case 'resta': return n1 - n2;
        case 'multiplicacion': return n1 * n2;
        case 'division':
            if (n2 === 0) throw new Error("División entre cero no permitida.");
            return n1 / n2;
        default:
            throw new Error("La operación ingresada no es válida.");
    }
}

//Manipulación del DOM y Manejo de Errores//
document.getElementById('btnCalcular').addEventListener('click', () => {
    const val1 = document.getElementById('num1').value.trim();
    const val2 = document.getElementById('num2').value.trim();
    const op = document.getElementById('operacion').value;
    const display = document.getElementById('display');
    const listaH = document.getElementById('listaHistorial');

    try {
        const resultado = calcularOperacion(val1, val2, op);
        
        //Mostrar éxito//
        display.textContent = `Resultado: ${resultado}`;
        display.className = "display success";

        //Agregar al historial//
        const registro = `${val1} ${op} ${val2} = ${resultado}`;
        historial.push(registro);
        actualizarHistorial(listaH);

    } catch (err) {
        //Manejo de errores personalizados//
        display.textContent = `⚠️ Error: ${err.message}`;
        display.className = "display error";
        
        //Registro técnico en consola//
        console.error("Detalle técnico del error:", err);

    } finally {
        //Mensaje obligatorio en consola//
        console.log("Operación finalizada.");
    }
});

function actualizarHistorial(elementoLista) {
    const ultimo = historial[historial.length - 1];
    const li = document.createElement('li');
    li.textContent = ultimo;
    elementoLista.appendChild(li);
}