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