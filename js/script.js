// Declaracion de cariables, capturamos los elementos por su ID
const objetivo = document.getElementById('objetivo');
const pantalla = document.getElementById('pantalla');
const textoPuntos = document.getElementById('puntos');
const textoVidas = document.getElementById('vidas');

// contadores
let puntos = 0;
let vidas = 3;

// definicion de la funcion de movimiento
function mover() {
    // Multiplicamos por el ancho y alto disponible para que el azar sea relativo a la pantalla
    // Math.random() genera un numero aleatorio
    const x = Math.floor(Math.random() * (pantalla.offsetWidth - 100))
    const y = Math.floor(Math.random() * (pantalla.offsetHeight - 100))
    // Restamos 100 porque nuestro objetivo ocupa 100px

    // Asignamos las coordenadas al estilo del elemento
    objetivo.style.left = x + "px";
    objetivo.style.top = y + "px";
}

// Bucle de tiempo
setInterval(mover, 2000);

// Contador de puntos
objetivo.addEventListener('click', function(evento) {
    
    // Detener la propagacion. Sin esto, el click tambien dispararia el evento del fondo (pantalla) restando una vida.
    evento.stopPropagation();
    
    //contador
    puntos = puntos + 1;

    // Actualizamos el nodo de texto en HTML
    textoPuntos.innerText = puntos;

    // Llamamos a la funcion mover para que se siga moviendo el objetivo luego del click
    mover();
});

// contador de vidas
pantalla.addEventListener('click', function() {

    //contador de resta de vidas
    vidas = vidas - 1;

    // Actualizamos el nodo de texto en HTML
    textoVidas.innerText = vidas;
})