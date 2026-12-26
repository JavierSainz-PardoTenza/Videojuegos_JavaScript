//Reto 10: Que un cuadrado recorra el borde del lienzo en sentido horario
// girando en cada esquina sin salirse.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

//Aquí direction es 1 para derecha, 2 para abajo, 3 para izquierda y 4 para arriba.
const player = {x: 0, y: 0, size: 30, speed: 100, direction: 1};
let lastTime = 0;

function act(dt){
    //Desplazamos el player hacia la dirección que indique.
    if (player.direction === 1){
        player.x += player.speed * dt;
    }else if (player.direction === 2){
        player.y += player.speed * dt;
    }else if (player.direction === 3){
        player.x -= player.speed * dt;
    }else{
        player.y -= player.speed * dt;
    }

    //Checkeamos si choca con el borde correspondiente a la dirección en la que va.
    if (player.direction === 1 && player.x >= canvas.width - player.size){
        player.direction = 2;
    }else if (player.direction === 2 && player.y >= canvas.height - player.size){
        player.direction = 3;
    }else if (player.direction === 3 && player.x <= 0){
        player.direction = 4;
    }else if (player.direction === 4 && player.y <= 0){
        player.direction = 1;
    }
}

function paint(ctx){
    //El reset del canvas.
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    //Pintamos al player.
    ctx.fillStyle = "#0ff";
    ctx.fillRect(player.x, player.y, player.size, player.size);
}

function run(time){
    const dt = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;

    act(dt);
    paint(ctx);
    requestAnimationFrame(run);
}

requestAnimationFrame(run);