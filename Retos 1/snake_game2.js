//Reto 2: Dibuja un cuadrado de 50x50 con relleno y contorno de diferente color exactamente centrado.
// Calcula la posición con canvas.width y canvas.height.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

function paint(ctx){
    ctx.fillStyle = "#f00";
    ctx.strokeStyle = "#0f0";
    ctx.fillRect(canvas.width/2 - 25, canvas.height/2 - 25, 50, 50);
    ctx.strokeRect(canvas.width/2 - 25, canvas.height/2 - 25, 50, 50);
}

paint(ctx);