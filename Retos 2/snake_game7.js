//Reto 7: Que el cuadrado rebote entre los bordes izquierdo y derecho sin salirse.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

//Para la dirección 1 derecha y -1 izquierda.
const player = {x: 50, y: 50, size: 20, speed: 120, direction: 1};
let lastTime;

function act(dt){
    //También he pensado que en lugar de hacer la comprobación y entonces sumar o restar, sumar siempre, pero multiplicando por "direction".
    if (player.direction === 1){
        player.x += player.speed * dt;
    }else{
        player.x -= player.speed * dt;
    }

    if (player.x >= canvas.width - player.size){
        player.direction = -1;
    }else if (player.x <= 0){
        player.direction = 1;
    }
}

function paint(ctx){
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00f';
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