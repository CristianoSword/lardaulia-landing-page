/**
 * Lardaulia Landing Page - Main JavaScript
 * Handles mobile navigation and image carousel functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Lardaulia landing page loaded.');

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.classList.toggle('active');
        });
    }

    // Carousel Logic
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-btn.next');
    const prevButton = document.querySelector('.carousel-btn.prev');

    if (track && slides.length > 0) {
        let currentSlideIndex = 0;

        const updateSlidePosition = () => {
            track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        };

        nextButton.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateSlidePosition();
        });

        prevButton.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            updateSlidePosition();
        });

        // Auto advance
        setInterval(() => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateSlidePosition();
        }, 5000);
    }
});
