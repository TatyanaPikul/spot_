const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', function () {
    navigation.classList.toggle('open');
    menuButton.classList.toggle('open');
});

document.querySelectorAll('.navigation a').forEach(function (link) {
    link.addEventListener('click', function () {
        navigation.classList.remove('open');
        menuButton.classList.remove('open');
    });
});
const revealItems = document.querySelectorAll('.reveal');

revealItems.forEach(function (section) {
    const elements = section.querySelectorAll('h2, p, .feature-card, .contact-card, .review-card, .slider-controls, .button');

    elements.forEach(function (element, index) {
        element.classList.add('reveal-item');
        element.style.transitionDelay = Math.min(index * 100, 500) + 'ms';
    });
});

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.reveal-item').forEach(function (element) {
                element.classList.add('visible');
            });
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealItems.forEach(function (item) {
    revealObserver.observe(item);
});
const track = document.querySelector('.reviews-track');
const reviewCards = document.querySelectorAll('.review-card');
const dotsBox = document.querySelector('.slider-dots');
const prevButton = document.querySelector('.slider-arrow.prev');
const nextButton = document.querySelector('.slider-arrow.next');
let currentSlide = 0;

function getVisibleCards() {
    return window.innerWidth <= 700 ? 1 : 2;
}

function getMaxSlide() {
    return Math.max(0, reviewCards.length - getVisibleCards());
}

function createDots() {
    dotsBox.innerHTML = '';
    for (let i = 0; i <= getMaxSlide(); i++) {
        const dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Показать отзывы ' + (i + 1));
        dot.addEventListener('click', function () {
            currentSlide = i;
            updateSlider();
        });
        dotsBox.appendChild(dot);
    }
}

function updateSlider() {
    if (currentSlide > getMaxSlide()) currentSlide = getMaxSlide();
    const cardWidth = reviewCards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    track.style.transform = 'translateX(-' + (currentSlide * (cardWidth + gap)) + 'px)';

    document.querySelectorAll('.slider-dot').forEach(function (dot, index) {
        dot.classList.toggle('active', index === currentSlide);
    });
}

prevButton.addEventListener('click', function () {
    currentSlide = currentSlide <= 0 ? getMaxSlide() : currentSlide - 1;
    updateSlider();
});

nextButton.addEventListener('click', function () {
    currentSlide = currentSlide >= getMaxSlide() ? 0 : currentSlide + 1;
    updateSlider();
});

window.addEventListener('resize', function () {
    createDots();
    updateSlider();
});

createDots();
updateSlider();
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const status = document.querySelector('.form-status');
    status.textContent = 'Спасибо! Сообщение подготовлено.';
    contactForm.reset();
});
if (window.matchMedia('(pointer: fine)').matches) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');

    document.addEventListener('mousemove', function (event) {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
        dot.style.left = event.clientX + 'px';
        dot.style.top = event.clientY + 'px';
        ring.style.left = event.clientX + 'px';
        ring.style.top = event.clientY + 'px';
    });

    document.querySelectorAll('a, button, input, textarea').forEach(function (item) {
        item.addEventListener('mouseenter', function () {
            ring.classList.add('hover');
        });
        item.addEventListener('mouseleave', function () {
            ring.classList.remove('hover');
        });
    });
}
