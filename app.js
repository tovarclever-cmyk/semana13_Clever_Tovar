/**
 * Suma dos números.
 * @param {number} a - Primer número
 * @param {number} b - Segundo número
 * @returns {number} La suma de a y b
 */
function sumar(a, b) {
    return a + b;
}

/**
 * Resta el segundo número al primero.
 * @param {number} a - Minuendo
 * @param {number} b - Sustraendo
 * @returns {number} La diferencia entre a y b
 */
function restar(a, b) {
    return a - b;
}

/**
 * Multiplica dos números.
 * @param {number} a - Primer factor
 * @param {number} b - Segundo factor
 * @returns {number} El producto de a y b
 */
function multiplicar(a, b) {
    return a * b;
}

/**
 * Divide el primer número entre el segundo.
 * @param {number} a - Dividendo
 * @param {number} b - Divisor
 * @returns {number|string} El cociente de a entre b, o un mensaje de
 * error si el divisor es cero
 */
function dividir(a, b) {
    // Advertencia: se evita la división por cero para no obtener Infinity/NaN
    if (b === 0) {
        return "Error: División por cero";
    }
    return a / b;
}

/**
 * Ejecuta las cuatro operaciones básicas (suma, resta, multiplicación y
 * división) entre a y b, y agrupa los resultados en un solo objeto.
 * @param {number} a - Primer operando
 * @param {number} b - Segundo operando
 * @returns {{suma: number, resta: number, multiplicacion: number, division: (number|string)}}
 * Objeto con el resultado de cada operación
 */
function calcularTodo(a, b) {
    // Retorna un objeto con los resultados de las cuatro operaciones
    return {
        suma: sumar(a, b),
        resta: restar(a, b),
        multiplicacion: multiplicar(a, b),
        division: dividir(a, b)
    };
}

const resultado = calcularTodo(10, 5);
console.log(resultado);

const elementoResultado = document.getElementById("resultado");
if (elementoResultado) {
    elementoResultado.textContent = JSON.stringify(resultado, null, 2);
}
