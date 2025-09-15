// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // AI-Enhanced Service filter functionality
    const serviceTags = document.querySelectorAll('.category-filter .tag');
    const serviceCards = document.querySelectorAll('.service-card');

    // Add data attributes to service cards for better filtering
    serviceCards.forEach((card, index) => {
        const serviceTitle = card.querySelector('h3').textContent.trim();
        const categories = getServiceCategories(serviceTitle);
        card.setAttribute('data-categories', categories.join(','));
    });

    function getServiceCategories(serviceTitle) {
        const categoryMap = {
            'استخلاص البيانات': ['ai', 'data', 'ذكاء اصطناعي', 'بيانات'],
            'المحادثات الآلية': ['ai', 'automation', 'ذكاء اصطناعي', 'أتمتة', 'محادثات'],
            'والأتمتة DevOps': ['devops', 'automation', 'أتمتة', 'تطوير'],
            'تصميم UI/UX': ['design', 'ui', 'تصميم', 'واجهة'],
            'سحاب': ['cloud', 'infrastructure', 'سحاب', 'بنية'],
            'تطوير تطبيقات الويب': ['development', 'web', 'تطوير', 'ويب'],
            'تطوير تطبيقات الهاتف المحمول': ['development', 'mobile', 'تطوير', 'هاتف'],
            'تحليل البيانات': ['ai', 'data', 'analytics', 'ذكاء اصطناعي', 'تحليل'],
            'الأمان السيبراني': ['security', 'cyber', 'أمان', 'سيبراني'],
            'التكامل مع الأنظمة': ['integration', 'systems', 'تكامل', 'أنظمة'],
            'الاستشارات التقنية': ['consulting', 'tech', 'استشارات', 'تقنية']
        };
        
        return categoryMap[serviceTitle] || ['general'];
    }

    function filterServices(selectedCategory) {
        serviceCards.forEach(card => {
            const cardCategories = card.getAttribute('data-categories').split(',');
            const isMatch = selectedCategory === 'all' || selectedCategory === 'جميع الخدمات' || 
                          cardCategories.some(cat => cat.includes(selectedCategory.toLowerCase()));
            
            if (isMatch) {
                card.classList.remove('filtered-out');
                card.classList.add('filtered-in');
                card.style.display = 'block';
            } else {
                card.classList.remove('filtered-in');
                card.classList.add('filtered-out');
                setTimeout(() => {
                    if (card.classList.contains('filtered-out')) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
    }

    serviceTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Remove active class from all tags
            serviceTags.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tag
            this.classList.add('active');

            const filterText = this.textContent.trim();
            
            // Filter services with AI-enhanced animation
            filterServices(filterText);
        });
    });

    // Enhanced Project slider functionality
    const projectSlider = document.querySelector('.project-slider');
    const projectItems = document.querySelectorAll('.project-item');
    const prevBtn = document.getElementById('prevProject');
    const nextBtn = document.getElementById('nextProject');
    const dots = document.querySelectorAll('.slider-controls .dot');
    
    let currentSlide = 0;
    const totalSlides = projectItems.length;
    let slideInterval;

    function showSlide(index) {
        // Remove active class from all items
        projectItems.forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to current item
        if (projectItems[index]) {
            projectItems[index].classList.add('active');
        }
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Update slider position
        if (projectSlider) {
            projectSlider.style.transform = `translateX(-${index * 100}%)`;
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopAutoSlide();
            startAutoSlide();
        });
    });

    // Pause on hover
    if (projectSlider) {
        projectSlider.addEventListener('mouseenter', stopAutoSlide);
        projectSlider.addEventListener('mouseleave', startAutoSlide);
    }

    // Initialize
    showSlide(0);
    startAutoSlide();

    // Testimonial slider functionality
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialPrevBtn = document.querySelector('.testimonial-slider-controls .arrow.left');
    const testimonialNextBtn = document.querySelector('.testimonial-slider-controls .arrow.right');
    
    let currentTestimonial = 0;
    const totalTestimonials = testimonialCards.length;

    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.style.display = i === index ? 'block' : 'none';
        });
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        showTestimonial(currentTestimonial);
    }

    function prevTestimonial() {
        currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
        showTestimonial(currentTestimonial);
    }

    if (testimonialNextBtn) testimonialNextBtn.addEventListener('click', nextTestimonial);
    if (testimonialPrevBtn) testimonialPrevBtn.addEventListener('click', prevTestimonial);

    // Auto-slide for testimonials
    setInterval(nextTestimonial, 6000);


    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.service-card, .solution-card, .step, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.8)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });

    // Smooth scrolling for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const nextSection = document.querySelector('.services-overview');
            if (nextSection) {
                nextSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // AI Contact Modal Functionality
    const contactModal = document.getElementById('contactModal');
    const closeModal = document.getElementById('closeModal');
    const contactButtons = document.querySelectorAll('.contact-btn, .cta-btn');
    const contactForm = document.getElementById('contactForm');

    // Debug: Check if elements exist
    console.log('Contact Modal:', contactModal);
    console.log('Contact Buttons:', contactButtons);
    console.log('Contact Form:', contactForm);

    // Open modal function
    function openContactModal() {
        if (!contactModal) {
            console.error('Contact modal not found!');
            return;
        }
        
        console.log('Opening contact modal...');
        
        // Remove any existing active class first
        contactModal.classList.remove('active');
        
        // Force a reflow
        contactModal.offsetHeight;
        
        // Add active class
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        console.log('Modal classes:', contactModal.className);
        console.log('Modal display:', window.getComputedStyle(contactModal).display);
        
        // Add entrance animation to form elements
        const formElements = contactModal.querySelectorAll('.form-group, .form-checkbox, .ai-submit-btn, .contact-info');
        formElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            setTimeout(() => {
                element.style.transition = 'all 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 100 + (index * 100));
        });
    }

    // Close modal function
    function closeContactModal() {
        contactModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Reset form
        contactForm.reset();
        
        // Reset form elements animation
        const formElements = contactModal.querySelectorAll('.form-group, .form-checkbox, .ai-submit-btn, .contact-info');
        formElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'none';
        });
    }

    // Event listeners for opening modal
    console.log('Adding event listeners to', contactButtons.length, 'buttons');
    contactButtons.forEach((button, index) => {
        console.log(`Button ${index}:`, button);
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Button clicked!');
            openContactModal();
        });
    });

    // Event listeners for closing modal
    if (closeModal) {
        closeModal.addEventListener('click', closeContactModal);
    }

    // Close modal when clicking backdrop (re-enabled)
    if (contactModal) {
        contactModal.addEventListener('click', function(e) {
            if (e.target === contactModal || e.target.classList.contains('ai-modal-backdrop')) {
                closeContactModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && contactModal.classList.contains('active')) {
            closeContactModal();
        }
    });

    // Form submission with AI effects
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Validate form
            const requiredFields = ['name', 'email', 'subject', 'phone', 'message', 'terms'];
            let isValid = true;
            
            requiredFields.forEach(field => {
                const input = contactForm.querySelector(`[name="${field}"]`);
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff6b6b';
                    input.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.3)';
                } else {
                    input.style.borderColor = 'rgba(0, 255, 255, 0.3)';
                    input.style.boxShadow = 'none';
                }
            });
            
            if (isValid) {
                // Show success animation
                const submitBtn = contactForm.querySelector('.ai-submit-btn');
                const originalText = submitBtn.querySelector('.btn-text').textContent;
                
                submitBtn.querySelector('.btn-text').textContent = 'جاري الإرسال...';
                submitBtn.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.querySelector('.btn-text').textContent = 'تم الإرسال بنجاح!';
                    submitBtn.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
                    
                    // Show success message
                    showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
                    
                    // Reset form after delay
                    setTimeout(() => {
                        contactForm.reset();
                        submitBtn.querySelector('.btn-text').textContent = originalText;
                        submitBtn.style.background = 'linear-gradient(45deg, #00ffff, #ff00ff)';
                        submitBtn.disabled = false;
                        closeContactModal();
                    }, 2000);
                }, 1500);
            } else {
                showNotification('يرجى ملء جميع الحقول المطلوبة.', 'error');
            }
        });
    }

    // Notification system
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(45deg, #4ecdc4, #44a08d)' : 'linear-gradient(45deg, #ff6b6b, #ff8e8e)'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .tag.active {
        background: linear-gradient(45deg, #667eea, #764ba2) !important;
        color: white !important;
        transform: translateY(-2px);
    }
`;
document.head.appendChild(style);
