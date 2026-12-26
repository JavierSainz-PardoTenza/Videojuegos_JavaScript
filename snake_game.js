const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

function paint(ctx){
    ctx.fillStyle = "#0f0";
    ctx.fillRect(50, 50, 100, 60);
}

paint(ctx);