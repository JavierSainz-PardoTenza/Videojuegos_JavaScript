//Reto 9: Crea un array de cinco cuadrados de diferente color y velocidad y
// anímalos con un bucle.

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

const players = [
    {x: 0, y: 10,  speed: 10,  color: "#f00"},
    {x: 0, y: 40,  speed: 40,  color: "#00f"},
    {x: 0, y: 70,  speed: 150, color: "#0f0"},
    {x: 0, y: 100, speed: 90,  color: "#ff0"},
    {x: 0, y: 130, speed: 120, color: "#f0f"}
];
const player_size = 20;

let lastTime = 0;

function act(dt){
    //Cada player avanza a su ritmo.
    for(let i = 0; i < players.length; i++){
        players[i].x += players[i].speed * dt;
    }

    //Comprueba para cada player si se ha salido del canvas y, si es así, lo devuelve al inicio.
    for(let i = 0; i < players.length; i++){
        if(players[i].x > canvas.width){
            players[i].x = -player_size;
        }
    }
}

function paint(ctx){
    //Reset del canvas.
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    //Pinta a cada player con su color correspondiente.
    for(let i = 0; i < players.length; i++){
        ctx.fillStyle = players[i].color;
        ctx.fillRect(players[i].x, players[i].y, player_size, player_size);
    }
}

function run(time){
    const dt = Math.min((time - lastTime) / 1000 , 0.1);
    lastTime = time;

    act(dt);
    paint(ctx);
    requestAnimationFrame(run);
}

requestAnimationFrame(run);