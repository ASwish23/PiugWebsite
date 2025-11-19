/**
 * Cape Cod - Theme Toggle
 * Educational Project PIUG 2024-2025
 * 
 * Features:
 * - Light/Dark mode toggle
 * - Persists theme choice in localStorage
 * - Smooth transition between themes
 */

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', initializeThemeToggle);
    
    function initializeThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;
        
        // Check for saved theme preference or default to 'light'
        const currentTheme = localStorage.getItem('theme') || 'light';
        
        // Apply saved theme
        document.documentElement.setAttribute('data-theme', currentTheme);
        
        // Update button ARIA label based on current theme
        updateAriaLabel(currentTheme);
        
        // Toggle theme on button click
        themeToggle.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme');
            const newTheme = theme === 'light' ? 'dark' : 'light';
            
            // Apply new theme
            document.documentElement.setAttribute('data-theme', newTheme);
            
            // Save preference
            localStorage.setItem('theme', newTheme);
            
            // Update ARIA label
            updateAriaLabel(newTheme);
            
            // Optional: Add animation class
            document.body.classList.add('theme-transitioning');
            setTimeout(() => {
                document.body.classList.remove('theme-transitioning');
            }, 300);
        });
        
        /**
         * Update ARIA label for accessibility
         */
        function updateAriaLabel(theme) {
            const label = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
            themeToggle.setAttribute('aria-label', label);
            themeToggle.setAttribute('title', label);
        }
        
        // Listen for system theme preference changes (optional enhancement)
        if (window.matchMedia) {
            const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
            
            darkModeQuery.addEventListener('change', (e) => {
                // Only auto-switch if user hasn't manually set a preference
                if (!localStorage.getItem('theme')) {
                    const newTheme = e.matches ? 'dark' : 'light';
                    document.documentElement.setAttribute('data-theme', newTheme);
                    updateAriaLabel(newTheme);
                }
            });
        }
    }
    
})();
