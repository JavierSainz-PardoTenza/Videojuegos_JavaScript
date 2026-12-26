//Reto 5: Dibuja esta figura a partir del array, con un cuadrado por cada #,
// centrada en el lienzo. Debe seguir centrada si cambias el dibujo o el tamaño
// del píxel.

//Constantes varias.
const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');
const sprite = [
    '..#.....#..',
    '...#...#...',
    '..#######..',
    '.##.###.##.',
    '###########',
    '#.#######.#',
    '#.#.....#.#',
    '...##.##...',
];
const color = "#0ff";

//Numeritos que necesitaremos.
const pixel_size = 5;
const sprite_width = sprite[0].length * pixel_size;
const sprite_height = sprite.length * pixel_size;
const x_inicial = canvas.width/2 - sprite_width / 2;
const y_inicial = canvas.height/2 - sprite_height / 2;

function drawRect(x, y, width, height){
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

var x = 0;
var y = 0;
for(var i = 0; i < sprite.length; i++){
    y = y_inicial + pixel_size*i;

    for(var j = 0; j < sprite[0].length; j++){
        if(sprite[i][j] == "#"){
            x = x_inicial + pixel_size*j;
            drawRect(x, y, pixel_size, pixel_size);
        }
    }
}