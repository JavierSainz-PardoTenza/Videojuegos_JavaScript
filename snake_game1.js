//Reto 1: Dibuja una bandera de tres franjas que oupe todo el lienzo.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

function paint(ctx){
    ctx.fillStyle = "#00f";
    ctx.fillRect(0, 0, 100, 150);

    ctx.fillStyle = "#fff";
    ctx.fillRect(100, 0, 100, 150);

    ctx.fillStyle = "#f00";
    ctx.fillRect(200, 0, 100, 150);
}

paint(ctx);