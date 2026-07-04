// Basic interactions
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            header.style.background = 'rgba(17, 17, 17, 0.85)';
        }
    });

    // Carousel auto-slide logic
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        
        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
        
        // Change slide every 5 seconds
        setInterval(nextSlide, 5000);
    }

    // Formulario Dejem / Delegada
    const dejemForm = document.getElementById('dejem-form');
    if (dejemForm) {
        dejemForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita recarregar a página
            const policialId = document.getElementById('policial-id').value.trim();
            if (policialId) {
                // Monta a URL e abre em nova aba
                const url = `http://sistemasadmin.intranet.policiamilitar.sp.gov.br/Escala/arrelpreesc.aspx?${policialId}`;
                window.open(url, '_blank');
            }
        });
    }
});
