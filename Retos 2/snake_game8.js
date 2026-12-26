//Reto 8: Que el cuadrado rebote en los cuatro bordes moviéndose en diagonal y
// cambiando de color con cada rebote.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

//Para dir_X, 1 es derecha, -1 izquierda.
//Para dir_Y, 1 es arriba, -1 abajo.
const player = {x: 60, y: 20, size: 40, speed: 30, dir_X: 1, dir_Y: 1, color: "#fff"};
let lastTime;

function act(dt){
    //Movimiento en x.
    player.x += player.speed * dt * player.dir_X;
    //Movimiento en y.
    player.y -= player.speed * dt * player.dir_Y;

    //Comprobación de choque por izquierda o derecha.
    if (player.x >= canvas.width - player.size){
        player.dir_X = -1;
        player.color = "#f00";
    }else if (player.x <= 0){
        player.dir_X = 1;
        player.color = "#0f0";
    }

    //Comprobación de choque por arriba o abajo.
    if (player.y >= canvas.height - player.size){
        player.dir_Y = 1;
        player.color = "#00f";
    }else if (player.y <= 0){
        player.dir_Y = -1;
        player.color = "#ff0";
    }
}

function paint(ctx){
    //Reset del lienzo.
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.size, player.size);
}

function run(time){
    const dt = Math.min((time - (lastTime ?? time)) / 1000, 0.1);
    lastTime = time;

    act(dt);
    paint(ctx);
    requestAnimationFrame(run);
}

requestAnimationFrame(run);