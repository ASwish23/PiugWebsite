/**
 * Cape Cod - Main JavaScript
 * Educational Project PIUG 2024-2025
 * 
 * This file handles:
 * - Navigation menu (hamburger menu for mobile)
 * - Scroll to top/bottom buttons
 * - Help modal
 * - Active navigation highlighting
 */

(function() {
    'use strict';
    
    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', initializeApp);
    
    function initializeApp() {
        setupNavigation();
        setupScrollButtons();
        setupHelpModal();
        highlightActiveNav();
    }
    
    /**
     * Setup Navigation Menu
     * Handles hamburger menu toggle for mobile devices
     */
    function setupNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            // Create overlay element for mobile menu
            const overlay = document.createElement('div');
            overlay.className = 'nav-overlay';
            document.body.appendChild(overlay);
            
            hamburger.addEventListener('click', () => {
                const isActive = navMenu.classList.contains('active');
                
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                overlay.classList.toggle('active');
                document.body.classList.toggle('menu-open');
                
                // Update ARIA attribute for accessibility
                hamburger.setAttribute('aria-expanded', !isActive);
            });
            
            // Close menu when clicking a nav link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', closeMenu);
            });
            
            // Close menu when clicking overlay
            overlay.addEventListener('click', closeMenu);
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                    closeMenu();
                }
            });
            
            // Close menu with Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                    closeMenu();
                }
            });
            
            function closeMenu() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        }
    }
    
    /**
     * Setup Scroll to Top and Bottom Buttons
     * Provides smooth scrolling functionality
     */
    function setupScrollButtons() {
        const scrollTopBtn = document.querySelector('.scroll-top');
        const scrollBottomBtn = document.querySelector('.scroll-bottom');
        
        // Scroll to top
        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
        
        // Scroll to bottom
        if (scrollBottomBtn) {
            scrollBottomBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: document.documentElement.scrollHeight,
                    behavior: 'smooth'
                });
            });
        }
        
        // Show/hide scroll buttons based on scroll position
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            
            // Show scroll-top button if scrolled down
            if (scrollTopBtn) {
                if (scrollPosition > 300) {
                    scrollTopBtn.style.opacity = '1';
                    scrollTopBtn.style.pointerEvents = 'auto';
                } else {
                    scrollTopBtn.style.opacity = '0';
                    scrollTopBtn.style.pointerEvents = 'none';
                }
            }
            
            // Show scroll-bottom button if not at bottom
            if (scrollBottomBtn) {
                if (scrollPosition + windowHeight < documentHeight - 100) {
                    scrollBottomBtn.style.opacity = '1';
                    scrollBottomBtn.style.pointerEvents = 'auto';
                } else {
                    scrollBottomBtn.style.opacity = '0';
                    scrollBottomBtn.style.pointerEvents = 'none';
                }
            }
        });
        
        // Initialize button visibility
        window.dispatchEvent(new Event('scroll'));
    }
    
    /**
     * Setup Help Modal
     * Handles opening, closing, and keyboard support for help modal
     */
    function setupHelpModal() {
        const helpBtn = document.querySelector('.help-btn');
        const helpModal = document.querySelector('.help-modal');
        const helpClose = document.querySelector('.help-close');
        
        if (!helpBtn || !helpModal) return;
        
        // Open modal
        helpBtn.addEventListener('click', openHelpModal);
        
        // Close modal
        if (helpClose) {
            helpClose.addEventListener('click', closeHelpModal);
        }
        
        // Close modal when clicking outside content
        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) {
                closeHelpModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !helpModal.hasAttribute('hidden')) {
                closeHelpModal();
            }
        });
        
        function openHelpModal() {
            helpModal.removeAttribute('hidden');
            helpModal.setAttribute('aria-hidden', 'false');
            // Focus first focusable element in modal
            const firstFocusable = helpModal.querySelector('button, a, input, [tabindex]:not([tabindex="-1"])');
            if (firstFocusable) firstFocusable.focus();
        }
        
        function closeHelpModal() {
            helpModal.setAttribute('hidden', '');
            helpModal.setAttribute('aria-hidden', 'true');
            helpBtn.focus(); // Return focus to help button
        }
    }
    
    /**
     * Highlight Active Navigation Link
     * Automatically highlights the current page in navigation
     */
    function highlightActiveNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            
            // Remove active class from all links
            link.classList.remove('active');
            link.removeAttribute('aria-current');
            
            // Add active class to current page
            if (linkPage === currentPage || 
                (currentPage === '' && linkPage === 'index.html')) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });
    }
    
    /**
     * Utility: Debounce function
     * Limits the rate at which a function can fire
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Export functions for potential use by other modules
    window.CapeCod = window.CapeCod || {};
    window.CapeCod.debounce = debounce;
    
})();
