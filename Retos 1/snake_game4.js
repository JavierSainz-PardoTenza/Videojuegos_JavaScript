//Reto 4: Usando un bucle for, dibuja una escalera de 6 peldaños que suba de
// izquierda a derecha, apoyada en la base del lienzo.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

function paintEscalera(ctx){
    const altura = canvas.height / 6;
    var anchura = canvas.width;
    var x = canvas.width - anchura;
    var y = canvas.height;

    ctx.fillStyle = "#f0f";
    for(var i = 0; i < 6; i++){
        anchura = canvas.width - canvas.width/6 * i;
        x = canvas.width - anchura;
        y = canvas.height - altura - altura * i;
        ctx.fillRect(x, y, anchura, altura);
    }
}

paintEscalera(ctx);