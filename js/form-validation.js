/**
 * Cape Cod - Form Validation
 * Educational Project PIUG 2024-2025
 * 
 * Features:
 * - Client-side validation for contact form
 * - Real-time error messages
 * - Email format validation
 * - Phone number format validation
 * - Required field checking
 */

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', initializeFormValidation);
    
    function initializeFormValidation() {
        const form = document.getElementById('contact-form');
        if (!form) return;
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');
        const successMessage = document.getElementById('success-message');
        
        // Validation patterns
        const patterns = {
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            // Accepts formats: (123) 456-7890, 123-456-7890, 1234567890, +1 (123) 456-7890
            phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/
        };
        
        /**
         * Validate a single field
         */
        function validateField(input, errorElementId, validationFunction) {
            const errorElement = document.getElementById(errorElementId);
            const value = input.value.trim();
            
            const error = validationFunction(value);
            
            if (error) {
                input.classList.add('error');
                input.setAttribute('aria-invalid', 'true');
                if (errorElement) {
                    errorElement.textContent = error;
                }
                return false;
            } else {
                input.classList.remove('error');
                input.setAttribute('aria-invalid', 'false');
                if (errorElement) {
                    errorElement.textContent = '';
                }
                return true;
            }
        }
        
        /**
         * Validation functions
         */
        const validators = {
            name: (value) => {
                if (!value) return 'Name is required';
                if (value.length < 2) return 'Name must be at least 2 characters';
                if (value.length > 50) return 'Name must be less than 50 characters';
                return null;
            },
            
            email: (value) => {
                if (!value) return 'Email is required';
                if (!patterns.email.test(value)) return 'Please enter a valid email address (e.g., name@example.com)';
                return null;
            },
            
            phone: (value) => {
                if (!value) return 'Phone number is required';
                if (!patterns.phone.test(value)) return 'Please enter a valid phone number (e.g., (123) 456-7890)';
                return null;
            },
            
            message: (value) => {
                if (!value) return 'Message is required';
                if (value.length < 10) return 'Message must be at least 10 characters';
                if (value.length > 1000) return 'Message must be less than 1000 characters';
                return null;
            }
        };
        
        /**
         * Validate all fields
         */
        function validateAllFields() {
            let isValid = true;
            
            if (nameInput) {
                isValid = validateField(nameInput, 'name-error', validators.name) && isValid;
            }
            
            if (emailInput) {
                isValid = validateField(emailInput, 'email-error', validators.email) && isValid;
            }
            
            if (phoneInput) {
                isValid = validateField(phoneInput, 'phone-error', validators.phone) && isValid;
            }
            
            if (messageInput) {
                isValid = validateField(messageInput, 'message-error', validators.message) && isValid;
            }
            
            return isValid;
        }
        
        /**
         * Handle form submission - Direct email sending via Formspree
         */
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Track form submission attempt in Google Analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_start', {
                    'event_category': 'contact',
                    'event_label': 'Contact Form Submission Attempt'
                });
            }
            
            // Validate all fields
            const isValid = validateAllFields();
            
            if (!isValid) {
                // Track validation failure
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'form_error', {
                        'event_category': 'contact',
                        'event_label': 'Validation Failed'
                    });
                }
                
                // Scroll to first error
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                return;
            }
            
            // Get submit button
            const submitBtn = form.querySelector('.btn-submit');
            const originalBtnText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            submitBtn.classList.add('loading');
            
            try {
                // Send email directly via Formspree
                const response = await fetch('https://formspree.io/f/mblwodjo', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: nameInput.value.trim(),
                        email: emailInput.value.trim(),
                        phone: phoneInput.value.trim(),
                        subject: document.getElementById('subject')?.value || 'General Inquiry',
                        message: messageInput.value.trim(),
                        _replyto: emailInput.value.trim(),
                        _subject: 'New Contact Form Submission - Cuffy\'s of Cape Cod'
                    })
                });
                
                if (!response.ok) {
                    throw new Error('Failed to send message');
                }
                
                console.log('✅ Email sent successfully!');
                
                // Track successful form submission in Google Analytics
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'form_submit', {
                        'event_category': 'contact',
                        'event_label': 'Contact Form Submitted Successfully',
                        'value': 1
                    });
                }
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                submitBtn.classList.remove('loading');
                
                // Show success message with animation
                if (successMessage) {
                    successMessage.removeAttribute('hidden');
                    successMessage.style.opacity = '0';
                    successMessage.style.transform = 'translateY(-10px)';
                    
                    // Trigger animation
                    setTimeout(() => {
                        successMessage.style.transition = 'all 0.3s ease';
                        successMessage.style.opacity = '1';
                        successMessage.style.transform = 'translateY(0)';
                    }, 10);
                    
                    // Scroll to success message
                    setTimeout(() => {
                        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }, 100);
                }
                
                // Reset form
                form.reset();
                
                // Clear any error states
                const inputs = form.querySelectorAll('.form-input');
                inputs.forEach(input => {
                    input.classList.remove('error');
                    input.setAttribute('aria-invalid', 'false');
                });
                
                const errorMessages = form.querySelectorAll('.error-message');
                errorMessages.forEach(msg => msg.textContent = '');
                
                // Hide success message after 8 seconds
                setTimeout(() => {
                    if (successMessage) {
                        successMessage.style.transition = 'all 0.3s ease';
                        successMessage.style.opacity = '0';
                        successMessage.style.transform = 'translateY(-10px)';
                        
                        setTimeout(() => {
                            successMessage.setAttribute('hidden', '');
                            successMessage.style.opacity = '';
                            successMessage.style.transform = '';
                        }, 300);
                    }
                }, 8000);
                
            } catch (error) {
                console.error('❌ Error sending email:', error);
                
                // Track error in Google Analytics
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'exception', {
                        'description': 'Form submission failed: ' + error.message,
                        'fatal': false
                    });
                }
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                submitBtn.classList.remove('loading');
                
                // Show user-friendly error message
                alert('Oops! Something went wrong sending your message.\n\nPlease try again or contact us directly:\nPhone: (508) 398-9517\nEmail: dianaberariu12@yahoo.com');
            }
        });
        
        /**
         * Real-time validation on blur (when user leaves field)
         */
        if (nameInput) {
            nameInput.addEventListener('blur', () => {
                validateField(nameInput, 'name-error', validators.name);
            });
        }
        
        if (emailInput) {
            emailInput.addEventListener('blur', () => {
                validateField(emailInput, 'email-error', validators.email);
            });
        }
        
        if (phoneInput) {
            phoneInput.addEventListener('blur', () => {
                validateField(phoneInput, 'phone-error', validators.phone);
            });
            
            // Optional: Format phone number as user types
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 0) {
                    if (value.length <= 3) {
                        value = `(${value}`;
                    } else if (value.length <= 6) {
                        value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
                    } else {
                        value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
                    }
                }
                // Only update if different to avoid cursor jumping
                if (e.target.value !== value) {
                    e.target.value = value;
                }
            });
        }
        
        if (messageInput) {
            messageInput.addEventListener('blur', () => {
                validateField(messageInput, 'message-error', validators.message);
            });
        }
        
        /**
         * Clear error when user starts typing
         */
        const inputs = [nameInput, emailInput, phoneInput, messageInput];
        inputs.forEach(input => {
            if (input) {
                input.addEventListener('input', () => {
                    if (input.classList.contains('error')) {
                        input.classList.remove('error');
                        input.setAttribute('aria-invalid', 'false');
                        const errorId = `${input.id}-error`;
                        const errorElement = document.getElementById(errorId);
                        if (errorElement) {
                            errorElement.textContent = '';
                        }
                    }
                });
            }
        });
    }
    
})();
