// --- LÓGICA DE IMÁGENES ALEATORIAS AL HACER CLIC ---
document.addEventListener('DOMContentLoaded', function() {
    // Seleccionamos todos los botones de la página
    const botones = document.querySelectorAll('.btn');
    const imageModal = new bootstrap.Modal(document.getElementById('imageModal'));
    const imagenContenedor = document.getElementById('randomImage');

    botones.forEach(boton => {
        boton.addEventListener('click', function(e) {
            // Evitamos que el enlace recargue la página si es un href="#"
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }

            // Generar número aleatorio entre 01 y 11
            const numAleatorio = Math.floor(Math.random() * 11) + 1;
            // Formatear a dos dígitos (ej: 01, 02...)
            const numFormateado = numAleatorio.toString().padStart(2, '0');
            
            // Cambiar la fuente de la imagen
            imagenContenedor.src = `assets/images/image-${numFormateado}.jpg`; // Asegúrate de que la extensión sea .jpg o cámbiala

            // Mostrar el modal
            imageModal.show();
        });
    });
});

(function() {
    if (localStorage.getItem('esMayorDeEdad') !== 'true' && !window.location.href.includes('verificar.html')) {
        window.location.href = 'verificar.html';
    }
})();

window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNavbar');
    if (window.scrollY > 20) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});


let jackpotAmount = 4289551.02;
const jackpotElement = document.querySelector('.gold-neon-static');

if(jackpotElement) {
    setInterval(() => {
        // Incremento aleatorio entre 0.01 y 0.50
        jackpotAmount += Math.random() * 500;
        jackpotElement.innerText = '$' + jackpotAmount.toLocaleString('es-ES', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }, 1000);
}

// --- LÓGICA DE GANADORES EN VIVO ---
const nombres = [
    "Beatriz B***", 
    "Jesús G***", 
    "Daniel G***", 
    "Daniel G***", 
    "Álvaro L***", 
    "Alejandro M***", 
    "Mario M***", 
    "Antonio N***", 
    "Álvaro O***", 
    "Gonzalo P***", 
    "Jaime R***"
];
const juegos = [
    "Ruleta Relámpago", 
    "Blackjack VIP", 
    "Mega Moolah", 
    "Jackpot Slots", 
    "Póker Paradise", 
    "Baccarat Gold"
];

function generarGanador() {
    const tableBody = document.getElementById('winnersBody');
    if (!tableBody) return;

    // Seleccionar datos aleatorios
    const nombre = nombres[Math.floor(Math.random() * nombres.length)];
    const juego = juegos[Math.floor(Math.random() * juegos.length)];
    const premio = (Math.random() * 5000 + 100).toFixed(2);
    const hora = new Date().toLocaleTimeString('es-ES', { hour12: false });
    
    // Crear iniciales para el avatar de UI Avatars
    const iniciales = nombre.split(' ').map(n => n[0]).join('+');

    // Crear la fila
    const row = document.createElement('tr');
    row.classList.add('new-win'); // Clase para animación si la tienes en CSS
    row.innerHTML = `
        <td>
            <img src="https://ui-avatars.com/api/?name=${iniciales}&background=d4af37&color=000" class="rounded-circle me-2" width="30">
            ${nombre}
        </td>
        <td>${juego}</td>
        <td>${hora}</td>
        <td class="text-end fw-bold text-gold">+$${parseFloat(premio).toLocaleString('es-ES')}</td>
    `;

    // Insertar al principio y mantener solo los últimos 5-8 para no saturar
    tableBody.insertBefore(row, tableBody.firstChild);
    if (tableBody.children.length > 5) {
        tableBody.removeChild(tableBody.lastChild);
    }

    // Programar la siguiente aparición entre 1 y 5 segundos
    const proximoGanador = Math.floor(Math.random() * (5000 - 1000 + 1) + 1000);
    setTimeout(generarGanador, proximoGanador);
}

// Iniciar el ciclo de ganadores
generarGanador();