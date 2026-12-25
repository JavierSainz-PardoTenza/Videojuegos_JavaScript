//Reto 3: Crea una función drawSquare(x, y, size, color) y úsala para poner un
// cuadrado en cada esquina a 10 píxeles de los bordes.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

function drawSquare(x, y, size, color){
    ctx.fillStyle = color;
    ctx.fillRect(x, y, size, size);
}

drawSquare(10, 10, 30, "#f00");
drawSquare(canvas.width-30-10, 10, 30, "#0f0");
drawSquare(10, canvas.height-30-10, 30, "#00f");
drawSquare(canvas.width-30-10, canvas.height-30-10, 30, "#ff0");