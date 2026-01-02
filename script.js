$(document).ready(function() {
    // Theme Toggle Functionality
    const themeToggle = $('#themeToggle');
    const themeIcon = $('#themeIcon');
    const html = $('html');
    
    // Check for saved theme preference or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.attr('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    // Theme toggle click handler
    themeToggle.on('click', function() {
        const currentTheme = html.attr('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.attr('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add transition effect
        $('body').addClass('theme-transitioning');
        setTimeout(() => {
            $('body').removeClass('theme-transitioning');
        }, 300);
    });
    
    // Update theme icon based on current theme
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.removeClass('fa-moon').addClass('fa-sun');
        } else {
            themeIcon.removeClass('fa-sun').addClass('fa-moon');
        }
    }

    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000, 'easeInOutCubic');
        }
    });

    // Navbar background on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // Scroll to top button
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#scrollTop').fadeIn();
        } else {
            $('#scrollTop').fadeOut();
        }
    });

    $('#scrollTop').click(function() {
        $('html, body').animate({scrollTop: 0}, 800, 'easeInOutCubic');
        return false;
    });

    // Active navigation link highlighting
    $(window).scroll(function() {
        var scrollPosition = $(this).scrollTop() + 100;
        
        $('.navbar-nav .nav-link').each(function() {
            var currentLink = $(this);
            var refElement = $(currentLink.attr('href'));
            
            if (refElement.length && refElement.position().top <= scrollPosition && 
                refElement.position().top + refElement.height() > scrollPosition) {
                $('.navbar-nav .nav-link').removeClass('active');
                currentLink.addClass('active');
            } else {
                currentLink.removeClass('active');
            }
        });
    });

    // Animate elements on scroll
    function animateOnScroll() {
        $('.skill-card, .timeline-item, .education-card, .project-card').each(function() {
            var element = $(this);
            var elementTop = element.offset().top;
            var elementBottom = elementTop + element.outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                element.addClass('animate-in');
            }
        });
    }

    // Initial animation check
    animateOnScroll();

    // Check animations on scroll
    $(window).scroll(animateOnScroll);

    // Add hover effect to project cards
    $('.project-card').hover(
        function() {
            $(this).find('.btn-primary').addClass('btn-lg');
        },
        function() {
            $(this).find('.btn-primary').removeClass('btn-lg');
        }
    );

    // Typing effect for hero title
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.html('');
        
        function type() {
            if (i < text.length) {
                element.html(text.substring(0, i + 1));
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Initialize typing effect
    var heroTitle = $('.hero-content h1');
    if (heroTitle.length) {
        var originalText = heroTitle.text();
        setTimeout(function() {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }

    // Parallax effect for hero section
    $(window).scroll(function() {
        var scrolled = $(this).scrollTop();
        $('.hero-section').css('background-position', 'center ' + (scrolled * 0.5) + 'px');
    });

    // Add loading animation
    $(window).on('load', function() {
        $('.hero-content').addClass('loaded');
        animateOnScroll();
    });

    // Form validation (if contact form is added later)
    function validateForm(form) {
        var isValid = true;
        form.find('input, textarea').each(function() {
            var input = $(this);
            if (input.val().trim() === '') {
                input.addClass('is-invalid');
                isValid = false;
            } else {
                input.removeClass('is-invalid');
            }
        });
        return isValid;
    }

    // Add ripple effect to buttons
    $('.btn').on('click', function(e) {
        var button = $(this);
        var ripple = $('<span class="ripple"></span>');
        
        button.append(ripple);
        
        var diameter = Math.max(button.outerWidth(), button.outerHeight());
        var radius = diameter / 2;
        
        ripple.css({
            width: diameter,
            height: diameter,
            left: (e.pageX - button.offset().left - radius) + 'px',
            top: (e.pageY - button.offset().top - radius) + 'px'
        });
        
        setTimeout(function() {
            ripple.remove();
        }, 600);
    });

    // Add CSS for ripple effect and theme transition
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            .btn {
                position: relative;
                overflow: hidden;
            }
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
            }
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            .navbar.scrolled {
                background-color: rgba(33, 37, 41, 0.98) !important;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            }
            .animate-in {
                animation: fadeInUp 0.6s ease-out forwards;
            }
            .hero-content.loaded {
                opacity: 1;
            }
            .theme-transitioning {
                transition: background-color 0.3s ease, color 0.3s ease;
            }
        `)
        .appendTo('head');

    // Mobile menu close on link click
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });

    // Add hover sound effect (optional - requires audio file)
    $('.btn, .nav-link').hover(
        function() {
            // Add hover sound effect here if needed
        },
        function() {
            // Remove hover sound effect here if needed
        }
    );

    // Initialize tooltips (if needed)
    $('[data-toggle="tooltip"]').tooltip();

    // Initialize popovers (if needed)
    $('[data-toggle="popover"]').popover();

    // Console welcome message
    console.log('%c Muhammad Ilyas - Full Stack Web Developer Portfolio', 
                'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
});
