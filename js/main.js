window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNavbar');
    if (window.scrollY > 50) {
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
        jackpotAmount += Math.random() * 0.5;
        jackpotElement.innerText = '$' + jackpotAmount.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }, 1000);
}