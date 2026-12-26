//Reto 6: Haz que el cuadrado caiga de arriba hacia abajo y reaparezca arriba.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

const player = {x: 50, y: 50, size: 10, speed: 90};
let lastTime;

function act(dt){
    player.y += player.speed * dt;

    if(player.y > canvas.height){
        player.y = -player.size;
    }
}

function paint(ctx){
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#f00";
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