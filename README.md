# Fundamentos de videojuegos con HTML5 y JS

Mi proyecto para aprender fundamentos de videojuegos con HTML5 Canvas y JavaScript, siguiendo el blog [Crea Juegos en HTML5 Canvas](https://juegoscanvas.blogspot.com/). Como el blog es bastante antiguo, estoy utilizando la IA para que corrija aquellas cosas que puedan estar obsoletas. Además, también la estoy utilizando para que me proponga retos con los que reforzar lo que estoy aprendiendo.

## Progreso

- [x] 1.1. Dibujando en el canvas
- [ ] 1.2. Animando el canvas
- [ ] 1.3. Usando el teclado
- [ ] 1.4. Interactuando con otros elementos
- [ ] 1.5. Interactuando con varios elementos iguales
- [ ] 1.6. Imágenes y sonidos
- [ ] 1.7. Optimización para JavaScript
- [ ] Apéndice 1: requestAnimationFrame
- [ ] Apéndice 2: requestAnimationFrame: Regulando el tiempo entre dispositivos
- [ ] Apéndice 3: Programación Orientada a Objetos.

## Cómo ejecutarlo

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Abre el `snake_index.html` del ejercicio y pulsa **Go Live**.
4. Si quieres ver el resultado de los retos, cambia en el html la línea de ```<script type="module" src="snake_game.js"></script>``` por ```<script type="module" src="Retos [número de la carpeta]/snake_game[número del reto].js"></script>```

## Estructura

```text
Videojuegos_JavaScript/
├── README.md
├── snake_game.js
├── snake_index.html
└── Retos 1
    ├── snake_game1.js
    │   (...)
    └── snake_game5.js
```

## Lo aprendido

### 1.1. Dibujando en el canvas

- El elemento `<canvas>` y su contexto 2D.
- Sistema de coordenadas: el (0, 0) está arriba a la izquierda, la `x` aumenta hacia la derecha, la `y` aumenta hacia abajo.
- `fillRect`, `strokeRect`, `fillStyle`, `strokeStyle` y `lineWidth`.
- `const`, `let`, funciones, bucles y arrays.
- Módulos de JavaScript (`type="module"`).
