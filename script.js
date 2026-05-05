const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        const productName = button.getAttribute('data-product');
        alert('✨ ' + productName + ' has been added to your cart!');
    });
});

const navLinksItems = document.querySelectorAll('.nav-links a');

navLinksItems.forEach(function(link) {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(href);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
        }
    });
});

const sliderImages = [
    'https://public.youware.com/users-website-assets/prod/d62d7c91-9b8d-4bd0-9e78-7260ad80a563/3b57e75318f1464c9a710247dc899c57.jpg',
    'https://public.youware.com/users-website-assets/prod/d62d7c91-9b8d-4bd0-9e78-7260ad80a563/0d601a3a6b084661b86ff3835f7e2845.jpg',
    'https://public.youware.com/users-website-assets/prod/d62d7c91-9b8d-4bd0-9e78-7260ad80a563/deb58574d88846f6bd458f4f29607b34.png'
];

let currentSlide = 0;

function updateHeroImage() {
    const heroImage = document.querySelector('.hero-image img');
    heroImage.src = sliderImages[currentSlide];
}

setInterval(function() {
    currentSlide = (currentSlide + 1) % sliderImages.length;
    updateHeroImage();
}, 5000);
