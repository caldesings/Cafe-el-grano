document.addEventListener('DOMContentLoaded', () => {
    
    // --- Lógica del Carrusel ---
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const slideInterval = 5000; // Cambia la imagen cada 5 segundos

    function nextSlide() {
        // Quitamos la clase active de la imagen actual
        slides[currentSlide].classList.remove('active');
        // Avanzamos al siguiente índice (volviendo a 0 si llegamos al final)
        currentSlide = (currentSlide + 1) % slides.length;
        // Añadimos la clase active a la nueva imagen
        slides[currentSlide].classList.add('active');
    }

    // Iniciamos el intervalo
    setInterval(nextSlide, slideInterval);

    // --- Lógica del Navbar al hacer Scroll ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 50px';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.padding = '20px 50px';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
});