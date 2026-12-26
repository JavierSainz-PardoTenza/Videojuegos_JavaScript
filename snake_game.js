const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

const player = {x: 50, y: 100, size: 10, speed: 40};
let lastTime;

function act(dt){
    player.x += player.speed * dt;

    if(player.x > canvas.width){
        player.x = -player.size;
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