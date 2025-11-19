/**
 * Cape Cod - Carousel Component
 * Educational Project PIUG 2024-2025
 * 
 * Features:
 * - Automatic slide rotation
 * - Manual navigation (prev/next buttons)
 * - Indicator dots
 * - Keyboard support (arrow keys)
 * - Pause on hover
 */

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', initializeCarousel);
    
    function initializeCarousel() {
        const carousel = document.querySelector('.carousel');
        if (!carousel) return;
        
        const items = carousel.querySelectorAll('.carousel-item');
        const prevBtn = carousel.querySelector('.carousel-control.prev');
        const nextBtn = carousel.querySelector('.carousel-control.next');
        const indicators = carousel.querySelectorAll('.carousel-indicators button');
        
        let currentIndex = 0;
        let autoPlayInterval;
        const autoPlayDelay = 5000; // 5 seconds
        
        if (items.length === 0) return;
        
        /**
         * Show slide at given index
         */
        function showSlide(index) {
            // Wrap around if index is out of bounds
            if (index >= items.length) {
                currentIndex = 0;
            } else if (index < 0) {
                currentIndex = items.length - 1;
            } else {
                currentIndex = index;
            }
            
            // Remove active class from all items and indicators
            items.forEach(item => item.classList.remove('active'));
            indicators.forEach(indicator => {
                indicator.classList.remove('active');
                indicator.setAttribute('aria-selected', 'false');
            });
            
            // Add active class to current item and indicator
            items[currentIndex].classList.add('active');
            if (indicators[currentIndex]) {
                indicators[currentIndex].classList.add('active');
                indicators[currentIndex].setAttribute('aria-selected', 'true');
            }
        }
        
        /**
         * Go to next slide
         */
        function nextSlide() {
            showSlide(currentIndex + 1);
        }
        
        /**
         * Go to previous slide
         */
        function prevSlide() {
            showSlide(currentIndex - 1);
        }
        
        /**
         * Start auto-play
         */
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
        }
        
        /**
         * Stop auto-play
         */
        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
        }
        
        // Event Listeners
        
        // Previous button
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                stopAutoPlay();
                startAutoPlay(); // Restart auto-play after manual interaction
            });
        }
        
        // Next button
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                stopAutoPlay();
                startAutoPlay();
            });
        }
        
        // Indicator dots
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showSlide(index);
                stopAutoPlay();
                startAutoPlay();
            });
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            // Only respond to arrow keys if carousel is in viewport
            const rect = carousel.getBoundingClientRect();
            const inViewport = rect.top < window.innerHeight && rect.bottom >= 0;
            
            if (!inViewport) return;
            
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevSlide();
                stopAutoPlay();
                startAutoPlay();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextSlide();
                stopAutoPlay();
                startAutoPlay();
            }
        });
        
        // Pause auto-play on hover
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
        
        // Pause auto-play when tab is not visible (Page Visibility API)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        });
        
        // Initialize carousel
        showSlide(0);
        startAutoPlay();
    }
    
})();
