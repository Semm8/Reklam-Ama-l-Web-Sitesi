// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
        // Close mobile menu after clicking a link
        const navLinks = document.querySelector('.nav-links');
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
        header.style.backgroundColor = '#fff';
    }
});

// Mobile menu toggle
const mobileMenuButton = document.querySelector('.mobile-menu-button');
const navLinks = document.querySelector('.nav-links');

mobileMenuButton.addEventListener('click', function() {
    const icon = this.querySelector('i');
    navLinks.classList.toggle('active');
    
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!navLinks.contains(e.target) && !mobileMenuButton.contains(e.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = mobileMenuButton.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuButton.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Slider functionality
function initSlider(slider) {
    const container = slider.querySelector('.slider-container');
    const images = container.querySelectorAll('img');
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');
    let currentIndex = 0;
    let interval;

    function showImage(index) {
        images.forEach(img => img.classList.remove('active'));
        images[index].classList.add('active');
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }

    function startAutoSlide() {
        interval = setInterval(nextImage, 3000);
    }

    function stopAutoSlide() {
        clearInterval(interval);
    }

    prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        prevImage();
        startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        nextImage();
        startAutoSlide();
    });

    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);

    // Start auto-sliding
    startAutoSlide();
}

// Initialize all sliders
document.querySelectorAll('.livestock-slider').forEach(initSlider);

// Image Modal functionality
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');
const modalPrevBtn = document.querySelector('.modal-btn.prev');
const modalNextBtn = document.querySelector('.modal-btn.next');

let currentModalIndex = 0;
let currentSliderImages = [];

function openModal(imgElement, images) {
    modal.style.display = 'block';
    modalImg.src = imgElement.src;
    currentSliderImages = images;
    currentModalIndex = Array.from(images).indexOf(imgElement);
}

function closeModalFunc() {
    modal.style.display = 'none';
}

function showModalImage(index) {
    if (currentSliderImages.length > 0) {
        currentModalIndex = (index + currentSliderImages.length) % currentSliderImages.length;
        modalImg.src = currentSliderImages[currentModalIndex].src;
    }
}

// Initialize all sliders with modal functionality
document.querySelectorAll('.livestock-slider').forEach(slider => {
    const images = slider.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('click', () => openModal(img, images));
    });
});

// Modal navigation
modalPrevBtn.addEventListener('click', () => showModalImage(currentModalIndex - 1));
modalNextBtn.addEventListener('click', () => showModalImage(currentModalIndex + 1));

// Close modal when clicking the close button or outside the image
closeModal.addEventListener('click', closeModalFunc);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModalFunc();
    }
});

// Instagram butonuna tıklandığında yönlendirme
document.querySelector('.instagram-link').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'https://www.instagram.com/surreya_besicilik?igsh=bTA0MDducndlMWhm';
}); 