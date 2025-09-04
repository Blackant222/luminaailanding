// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Email forms now handled by Formspree
document.addEventListener('DOMContentLoaded', function() {
    // Simplified animations without scroll effects
    const sections = document.querySelectorAll('.features, .preview, .pricing');
    sections.forEach(section => {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
    });

    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });

    // Removed parallax effect to prevent flickering

    // Add hover effects to feature cards
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02) translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });

    // Add click ripple effect to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .btn-primary, .btn-secondary {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Interactive Playground - Drag and Drop functionality
    let isDragging = false;
    let currentElement = null;
    let offset = { x: 0, y: 0 };

    const movableObjects = document.querySelectorAll('.movable-object');
    const playground = document.getElementById('playground');

    movableObjects.forEach(obj => {
        obj.addEventListener('mousedown', startDrag);
        obj.addEventListener('touchstart', startDrag, { passive: false });
    });

    function startDrag(e) {
        e.preventDefault();
        isDragging = true;
        currentElement = e.target;
        
        const rect = currentElement.getBoundingClientRect();
        const playgroundRect = playground.getBoundingClientRect();
        
        if (e.type === 'mousedown') {
            offset.x = e.clientX - rect.left;
            offset.y = e.clientY - rect.top;
        } else {
            offset.x = e.touches[0].clientX - rect.left;
            offset.y = e.touches[0].clientY - rect.top;
        }
        
        currentElement.style.zIndex = '1000';
        currentElement.style.transform += ' scale(1.1)';
        
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', stopDrag);
        document.addEventListener('touchmove', drag, { passive: false });
        document.addEventListener('touchend', stopDrag);
    }

    function drag(e) {
        if (!isDragging || !currentElement) return;
        
        e.preventDefault();
        
        const playgroundRect = playground.getBoundingClientRect();
        let clientX, clientY;
        
        if (e.type === 'mousemove') {
            clientX = e.clientX;
            clientY = e.clientY;
        } else {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        }
        
        let newX = clientX - playgroundRect.left - offset.x;
        let newY = clientY - playgroundRect.top - offset.y;
        
        // Constrain to playground boundaries
        const objWidth = currentElement.offsetWidth;
        const objHeight = currentElement.offsetHeight;
        
        newX = Math.max(0, Math.min(newX, playground.offsetWidth - objWidth));
        newY = Math.max(0, Math.min(newY, playground.offsetHeight - objHeight));
        
        currentElement.style.left = newX + 'px';
        currentElement.style.top = newY + 'px';
        
        // Update connection lines dynamically
        updateConnectionLines();
    }

    function stopDrag() {
        if (currentElement) {
            currentElement.style.zIndex = '';
            currentElement.style.transform = currentElement.style.transform.replace(' scale(1.1)', '');
        }
        
        isDragging = false;
        currentElement = null;
        
        document.removeEventListener('mousemove', drag);
        document.removeEventListener('mouseup', stopDrag);
        document.removeEventListener('touchmove', drag);
        document.removeEventListener('touchend', stopDrag);
    }

    function updateConnectionLines() {
        const brushObj = document.querySelector('.brush-object');
        const frameObj = document.querySelector('.frame-object');
        const ideaObj = document.querySelector('.idea-object');
        const line1 = document.getElementById('line1');
        const line2 = document.getElementById('line2');
        
        if (brushObj && frameObj && line1) {
            const brushRect = brushObj.getBoundingClientRect();
            const frameRect = frameObj.getBoundingClientRect();
            const playgroundRect = playground.getBoundingClientRect();
            
            const x1 = brushRect.left - playgroundRect.left + brushObj.offsetWidth / 2;
            const y1 = brushRect.top - playgroundRect.top + brushObj.offsetHeight / 2;
            const x2 = frameRect.left - playgroundRect.left + frameObj.offsetWidth / 2;
            const y2 = frameRect.top - playgroundRect.top + frameObj.offsetHeight / 2;
            
            const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
            const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
            
            line1.style.width = length + 'px';
            line1.style.left = x1 + 'px';
            line1.style.top = y1 + 'px';
            line1.style.transform = `rotate(${angle}deg)`;
            line1.style.transformOrigin = '0 50%';
        }
        
        if (frameObj && ideaObj && line2) {
            const frameRect = frameObj.getBoundingClientRect();
            const ideaRect = ideaObj.getBoundingClientRect();
            const playgroundRect = playground.getBoundingClientRect();
            
            const x1 = frameRect.left - playgroundRect.left + frameObj.offsetWidth / 2;
            const y1 = frameRect.top - playgroundRect.top + frameObj.offsetHeight / 2;
            const x2 = ideaRect.left - playgroundRect.left + ideaObj.offsetWidth / 2;
            const y2 = ideaRect.top - playgroundRect.top + ideaObj.offsetHeight / 2;
            
            const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
            const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
            
            line2.style.width = length + 'px';
            line2.style.left = x1 + 'px';
            line2.style.top = y1 + 'px';
            line2.style.transform = `rotate(${angle}deg)`;
            line2.style.transformOrigin = '0 50%';
        }
    }

    // Initial connection lines setup
    setTimeout(updateConnectionLines, 100);

    // Removed scroll indicator to prevent flickering
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Removed throttled scroll events to prevent flickering

// Canvas Mockup Toolbar Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mockupToolbar = document.querySelector('.mockup-toolbar');
    if (mockupToolbar) {
        const mockupButtons = mockupToolbar.querySelectorAll('.mockup-toolbar-btn');

        mockupToolbar.addEventListener('click', (event) => {
            const clickedButton = event.target.closest('.mockup-toolbar-btn');

            if (clickedButton) {
                // Remove 'active' class from all buttons
                mockupButtons.forEach(btn => {
                    btn.classList.remove('active');
                });

                // Add 'active' class to the clicked button
                clickedButton.classList.add('active');
            }
        });
    }
});