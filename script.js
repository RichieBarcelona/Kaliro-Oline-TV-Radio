// KALIRO ONLINE TV & RADIO - JavaScript Functionality
// Modern ES6+ JavaScript with comprehensive features

// Global State Management
const AppState = {
    currentStation: 'kaliro-fm',
    isPlaying: false,
    volume: 70,
    favorites: (() => {
        try {
            const stored = localStorage.getItem('kaliro-favorites');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error('Failed to load favorites:', e);
            return [];
        }
    })(),
    currentChannel: null,
    isModalOpen: false,
    audioPlayer: null // HTML5 Audio element for radio
};

// Station Data Configuration
const StationData = {
    'kaliro-fm': {
        name: 'KALIRO ONLINE RADIO',
        show: 'Top Hits & Latest Music',
        genre: 'Pop • Rock • Hip-Hop',
        icon: 'fas fa-music',
        streamUrl: 'https://example.com/kaliro-fm.mp3'
    },
    'kaliro-news': {
        name: 'KALIRO ONLINE News',
        show: 'News & Talk Shows',
        genre: 'News • Talk • Current Affairs',
        icon: 'fas fa-newspaper',
        streamUrl: 'https://example.com/kaliro-news.mp3'
    },
    'kaliro-classic': {
        name: 'KALIRO ONLINE Classic',
        show: 'Classic Hits & Oldies',
        genre: 'Classic Rock • Oldies • Retro',
        icon: 'fas fa-compact-disc',
        streamUrl: 'https://example.com/kaliro-classic.mp3'
    },
    'kaliro-jazz': {
        name: 'KALIRO ONLINE Jazz',
        show: 'Smooth Jazz & Blues',
        genre: 'Jazz • Blues • Smooth',
        icon: 'fas fa-microphone',
        streamUrl: 'https://example.com/kaliro-jazz.mp3'
    }
};

// Channel Data Configuration
const ChannelData = {
    'news': {
        name: 'KALIRO online News',
        description: 'Breaking News & Updates',
        icon: 'fas fa-newspaper',
        streamUrl: 'https://example.com/kaliro-news-tv.m3u8'
    },
    'entertainment': {
        name: 'KALIRO online Entertainment',
        description: 'Movies & Shows',
        icon: 'fas fa-film',
        streamUrl: 'https://example.com/kaliro-entertainment-tv.m3u8'
    },
    'sports': {
        name: 'KALIRO online Sports',
        description: 'Live Sports Events',
        icon: 'fas fa-futbol',
        streamUrl: 'https://example.com/kaliro-sports-tv.m3u8'
    },
    'music': {
        name: 'KALIRO online Music',
        description: 'Music Videos & Concerts',
        icon: 'fas fa-music',
        streamUrl: 'https://example.com/kaliro-music-tv.m3u8'
    }
};

// DOM Elements - initialize after DOM is ready
let elements = {};

// Utility Functions
const utils = {
    // Smooth scroll to section
    scrollToSection: (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const offsetTop = section.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    },

    // Show notification
    showNotification: (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(() => {
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
        });

        // Auto remove
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    },

    // Format time
    formatTime: (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    },

    // Debounce function
    debounce: (func, wait) => {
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
};

// Navigation Functions
const navigation = {
    init: () => {
        // Mobile menu toggle
        if (elements.navToggle) {
            elements.navToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                navigation.toggleMobileMenu();
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (elements.navMenu && elements.navToggle) {
                const isClickInside = elements.navMenu.contains(e.target) || elements.navToggle.contains(e.target);
                if (!isClickInside && elements.navMenu.classList.contains('active')) {
                    navigation.closeMobileMenu();
                }
            }
        });

        // Smooth scroll for nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    utils.scrollToSection(href.substring(1));
                    navigation.setActiveLink(link);
                    navigation.closeMobileMenu();
                }
            });
        });

        // Navbar scroll effect
        if (elements.navbar) {
            window.addEventListener('scroll', utils.debounce(navigation.handleScroll, 10));
        }
    },

    toggleMobileMenu: () => {
        if (elements.navMenu && elements.navToggle) {
            elements.navMenu.classList.toggle('active');
            elements.navToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (elements.navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }
    },

    closeMobileMenu: () => {
        if (elements.navMenu) {
            elements.navMenu.classList.remove('active');
        }
        if (elements.navToggle) {
            elements.navToggle.classList.remove('active');
        }
        document.body.style.overflow = '';
    },

    setActiveLink: (activeLink) => {
        if (!activeLink) return;
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    },

    handleScroll: () => {
        if (!elements.navbar) return;
        
        const scrolled = window.scrollY > 50;
        elements.navbar.classList.toggle('scrolled', scrolled);

        // Update active nav link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink && scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navigation.setActiveLink(navLink);
            }
        });
    }
};

// Radio Player Functions
const radioPlayer = {
    init: () => {
        // Initialize audio player
        if (!AppState.audioPlayer) {
            AppState.audioPlayer = new Audio();
            AppState.audioPlayer.volume = AppState.volume / 100;
            AppState.audioPlayer.preload = 'none';
            
            // Handle audio events
            AppState.audioPlayer.addEventListener('ended', () => {
                AppState.isPlaying = false;
                radioPlayer.updatePlayButton();
            });
            
            AppState.audioPlayer.addEventListener('error', (e) => {
                console.error('Audio error:', e);
                AppState.isPlaying = false;
                radioPlayer.updatePlayButton();
                utils.showNotification('Unable to load audio stream', 'error');
            });
        }

        // Initialize volume
        if (elements.volumeSlider) {
            elements.volumeSlider.value = AppState.volume;
            elements.volumeSlider.addEventListener('input', (e) => {
                radioPlayer.setVolume(e.target.value);
            });
        }

        // Load saved favorites
        radioPlayer.updateFavorites();
    },

    updatePlayButton: () => {
        if (elements.playBtn) {
            const icon = elements.playBtn.querySelector('i');
            if (icon) {
                icon.className = AppState.isPlaying ? 'fas fa-pause' : 'fas fa-play';
            }
        }
    },

    selectStation: (stationId) => {
        if (!StationData[stationId]) return;

        const wasPlaying = AppState.isPlaying;

        // Stop current stream if playing
        if (wasPlaying && AppState.audioPlayer) {
            AppState.audioPlayer.pause();
            AppState.isPlaying = false;
        }

        // Update active station
        document.querySelectorAll('.station-item').forEach(item => {
            item.classList.remove('active');
        });
        const stationElement = document.querySelector(`[data-station="${stationId}"]`);
        if (stationElement) {
            stationElement.classList.add('active');
        }

        // Update current station info
        const station = StationData[stationId];
        AppState.currentStation = stationId;

        if (elements.currentStation) {
            elements.currentStation.textContent = station.name;
        }
        if (elements.currentShow) {
            elements.currentShow.textContent = station.show;
        }

        // Update genre display
        const genreElement = document.querySelector('.station-genre');
        if (genreElement) {
            genreElement.textContent = station.genre;
        }

        // Update station logo icon
        const stationLogo = document.querySelector('.station-logo');
        if (stationLogo && stationLogo.querySelector('i')) {
            stationLogo.querySelector('i').className = station.icon;
        }

        // Restart stream if it was playing
        if (wasPlaying) {
            setTimeout(() => {
                radioPlayer.togglePlay();
            }, 100);
        } else {
            radioPlayer.updatePlayButton();
        }

        utils.showNotification(`Switched to ${station.name}`, 'success');
    },

    togglePlay: () => {
        if (!AppState.audioPlayer) {
            radioPlayer.init();
        }

        const station = StationData[AppState.currentStation];
        if (!station) return;

        if (AppState.isPlaying) {
            // Stop playing
            AppState.audioPlayer.pause();
            AppState.isPlaying = false;
            radioPlayer.stopStreaming();
            utils.showNotification('Radio stopped', 'info');
        } else {
            // Start playing
            try {
                AppState.audioPlayer.src = station.streamUrl;
                AppState.audioPlayer.play().then(() => {
                    AppState.isPlaying = true;
                    radioPlayer.startStreaming();
                    utils.showNotification(`Now playing: ${station.name}`, 'success');
                }).catch(error => {
                    console.error('Playback failed:', error);
                    // Fallback to simulated mode
                    AppState.isPlaying = true;
                    radioPlayer.startStreaming();
                    utils.showNotification(`Playing: ${station.name} (Simulated)`, 'success');
                });
            } catch (error) {
                console.error('Error starting stream:', error);
                // Fallback to simulated mode
                AppState.isPlaying = true;
                radioPlayer.startStreaming();
                utils.showNotification(`Playing: ${station.name} (Simulated)`, 'success');
            }
        }
        
        radioPlayer.updatePlayButton();
    },

    startStreaming: () => {
        // Visual feedback
        document.querySelectorAll('.signal-bars span').forEach(bar => {
            bar.style.animationPlayState = 'running';
        });
        
        // Update station logo animation
        const stationLogo = document.querySelector('.station-logo');
        if (stationLogo) {
            stationLogo.style.animationPlayState = 'running';
        }
    },

    stopStreaming: () => {
        // Stop visual feedback
        document.querySelectorAll('.signal-bars span').forEach(bar => {
            bar.style.animationPlayState = 'paused';
        });
        
        // Update station logo animation
        const stationLogo = document.querySelector('.station-logo');
        if (stationLogo) {
            stationLogo.style.animationPlayState = 'paused';
        }
    },

    setVolume: (volume) => {
        AppState.volume = parseInt(volume);
        
        // Update audio player volume
        if (AppState.audioPlayer) {
            AppState.audioPlayer.volume = AppState.volume / 100;
        }
        
        // Update volume icon
        const volumeIcon = document.querySelector('.volume-control i');
        if (volumeIcon) {
            if (AppState.volume === 0) {
                volumeIcon.className = 'fas fa-volume-mute';
            } else if (AppState.volume < 50) {
                volumeIcon.className = 'fas fa-volume-down';
            } else {
                volumeIcon.className = 'fas fa-volume-up';
            }
        }
    },

    previousStation: () => {
        const stations = Object.keys(StationData);
        const currentIndex = stations.indexOf(AppState.currentStation);
        const previousIndex = currentIndex > 0 ? currentIndex - 1 : stations.length - 1;
        radioPlayer.selectStation(stations[previousIndex]);
    },

    nextStation: () => {
        const stations = Object.keys(StationData);
        const currentIndex = stations.indexOf(AppState.currentStation);
        const nextIndex = currentIndex < stations.length - 1 ? currentIndex + 1 : 0;
        radioPlayer.selectStation(stations[nextIndex]);
    },

    updateFavorites: () => {
        document.querySelectorAll('.btn-favorite').forEach(btn => {
            const parent = btn.closest('[data-channel]') || btn.closest('[data-station]');
            if (!parent) return;
            
            const channel = parent.dataset.channel || parent.dataset.station;
            if (!channel) return;
            
            const icon = btn.querySelector('i');
            if (!icon) return;
            
            if (AppState.favorites.includes(channel)) {
                btn.classList.add('active');
                icon.className = 'fas fa-heart';
            } else {
                btn.classList.remove('active');
                icon.className = 'far fa-heart';
            }
        });
    }
};

// TV Channel Functions
const tvPlayer = {
    playChannel: (channelId) => {
        if (!ChannelData[channelId]) return;

        const channel = ChannelData[channelId];
        AppState.currentChannel = channelId;
        AppState.isModalOpen = true;

        // Update modal title
        if (elements.modalTitle) {
            elements.modalTitle.textContent = `Now Playing - ${channel.name}`;
        }

        // Show modal
        if (elements.mediaModal) {
            elements.mediaModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // In a real implementation, this would load the actual video stream
        if (elements.mediaPlayer) {
            elements.mediaPlayer.innerHTML = `
                <div class="player-placeholder">
                    <i class="fas fa-tv"></i>
                    <h3>${channel.name}</h3>
                    <p>${channel.description}</p>
                    <div class="loading"></div>
                    <p>Loading stream...</p>
                </div>
            `;

            // Simulate loading
            setTimeout(() => {
                elements.mediaPlayer.innerHTML = `
                    <div class="video-container">
                        <video controls autoplay style="width: 100%; height: 100%; border-radius: var(--radius-md);">
                            <source src="${channel.streamUrl}" type="application/x-mpegURL">
                            Your browser does not support the video tag.
                        </video>
                    </div>
                `;
            }, 2000);
        }

        utils.showNotification(`Playing ${channel.name}`, 'success');
    },

    toggleFavorite: (channelId) => {
        if (!channelId) return;
        
        const index = AppState.favorites.indexOf(channelId);
        if (index > -1) {
            AppState.favorites.splice(index, 1);
            utils.showNotification('Removed from favorites', 'info');
        } else {
            AppState.favorites.push(channelId);
            utils.showNotification('Added to favorites', 'success');
        }

        // Save to localStorage
        try {
            localStorage.setItem('kaliro-favorites', JSON.stringify(AppState.favorites));
        } catch (e) {
            console.error('Failed to save favorites:', e);
        }
        
        radioPlayer.updateFavorites();
    }
};

// Schedule Functions
const schedule = {
    init: () => {
        // Initialize schedule tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const btnText = e.target.textContent.toLowerCase();
                const type = btnText.includes('tv') ? 'tv' : 'radio';
                schedule.showSchedule(type);
            });
        });

        // Update schedule times in real-time
        schedule.updateScheduleTimes();
        setInterval(schedule.updateScheduleTimes, 60000); // Update every minute
        
        // Set initial schedule view
        const activeTab = document.querySelector('.tab-btn.active');
        if (activeTab) {
            const btnText = activeTab.textContent.toLowerCase();
            const type = btnText.includes('tv') ? 'tv' : 'radio';
            schedule.showSchedule(type);
        }
    },

    showSchedule: (type) => {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            // Check if this button is for the requested type
            const btnText = btn.textContent.toLowerCase();
            if ((type === 'tv' && btnText.includes('tv')) || (type === 'radio' && btnText.includes('radio'))) {
                btn.classList.add('active');
            }
        });

        // Show/hide schedule content
        document.querySelectorAll('.schedule-tv, .schedule-radio').forEach(schedule => {
            schedule.classList.remove('active');
        });
        const targetSchedule = document.getElementById(`schedule-${type}`);
        if (targetSchedule) {
            targetSchedule.classList.add('active');
        }
    },

    updateScheduleTimes: () => {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        // Update live status for current shows
        document.querySelectorAll('.schedule-item').forEach(item => {
            const timeElement = item.querySelector('.schedule-time');
            const statusElement = item.querySelector('.schedule-status');
            
            if (timeElement && statusElement) {
                const scheduleTime = timeElement.textContent.split(':');
                const scheduleHour = parseInt(scheduleTime[0]);
                const scheduleMinute = parseInt(scheduleTime[1]);
                
                const scheduleTimeMinutes = scheduleHour * 60 + scheduleMinute;
                const currentTimeMinutes = currentHour * 60 + currentMinute;
                
                if (Math.abs(scheduleTimeMinutes - currentTimeMinutes) <= 30) {
                    statusElement.textContent = 'Live';
                    statusElement.className = 'schedule-status live';
                } else if (scheduleTimeMinutes > currentTimeMinutes) {
                    statusElement.textContent = 'Upcoming';
                    statusElement.className = 'schedule-status upcoming';
                } else {
                    statusElement.textContent = 'Ended';
                    statusElement.className = 'schedule-status ended';
                }
            }
        });
    }
};

// Contact Form Functions
const contactForm = {
    init: () => {
        if (elements.contactForm) {
            elements.contactForm.addEventListener('submit', contactForm.handleSubmit);
            
            // Add real-time validation feedback
            const inputs = elements.contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    contactForm.validateField(input);
                });
                
                input.addEventListener('input', () => {
                    // Remove error state on input
                    if (input.classList.contains('error')) {
                        input.classList.remove('error');
                        const errorMsg = input.parentElement.querySelector('.error-message');
                        if (errorMsg) {
                            errorMsg.remove();
                        }
                    }
                });
            });
        }

        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', contactForm.handleNewsletter);
        }
    },
    
    validateField: (field) => {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Remove previous error
        field.classList.remove('error');
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${field.name || 'This field'} is required`;
        } else if (field.type === 'email' && value && !contactForm.validateEmail(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
        
        if (!isValid) {
            field.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = errorMessage;
            field.parentElement.appendChild(errorDiv);
        }
        
        return isValid;
    },

    handleSubmit: (e) => {
        e.preventDefault();
        
        if (!elements.contactForm) return;
        
        // Validate all fields
        const inputs = elements.contactForm.querySelectorAll('input[required], textarea[required]');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!contactForm.validateField(input)) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            utils.showNotification('Please fix the errors in the form', 'error');
            return;
        }
        
        const formData = new FormData(elements.contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        // Validate form data
        if (!contactForm.validateForm(data)) {
            return;
        }

        // Show loading state
        const submitBtn = elements.contactForm.querySelector('button[type="submit"]');
        if (!submitBtn) return;
        
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            // In a real implementation, this would send data to a server
            console.log('Contact form submitted:', data);
            
            // Reset form
            elements.contactForm.reset();
            
            // Remove all error states
            elements.contactForm.querySelectorAll('.error').forEach(el => {
                el.classList.remove('error');
            });
            elements.contactForm.querySelectorAll('.error-message').forEach(el => {
                el.remove();
            });
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            utils.showNotification('Message sent successfully!', 'success');
        }, 2000);
    },

    handleNewsletter: (e) => {
        e.preventDefault();
        
        const email = e.target.querySelector('input[type="email"]').value;
        
        if (!contactForm.validateEmail(email)) {
            utils.showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate newsletter subscription
        setTimeout(() => {
            e.target.reset();
            utils.showNotification('Successfully subscribed to newsletter!', 'success');
        }, 1000);
    },

    validateForm: (data) => {
        if (!data.name.trim()) {
            utils.showNotification('Please enter your name', 'error');
            return false;
        }
        
        if (!contactForm.validateEmail(data.email)) {
            utils.showNotification('Please enter a valid email address', 'error');
            return false;
        }
        
        if (!data.subject.trim()) {
            utils.showNotification('Please enter a subject', 'error');
            return false;
        }
        
        if (!data.message.trim()) {
            utils.showNotification('Please enter a message', 'error');
            return false;
        }
        
        return true;
    },

    validateEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
};

// Modal Functions
const modal = {
    closeModal: () => {
        if (elements.mediaModal) {
            elements.mediaModal.classList.remove('active');
            document.body.style.overflow = '';
            AppState.isModalOpen = false;
            
            // Stop any playing video
            const video = elements.mediaPlayer?.querySelector('video');
            if (video) {
                video.pause();
                video.src = '';
            }
        }
    },

    init: () => {
        // Close modal on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && AppState.isModalOpen) {
                modal.closeModal();
            }
        });

        // Close modal on backdrop click
        if (elements.mediaModal) {
            elements.mediaModal.addEventListener('click', (e) => {
                if (e.target === elements.mediaModal || e.target.closest('.modal-close')) {
                    modal.closeModal();
                }
            });
        }
        
        // Close button handler
        const closeBtn = elements.mediaModal?.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', modal.closeModal);
        }
    }
};

// Animation Functions
const animations = {
    init: () => {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.tv-card, .station-item, .feature-item, .stat-item').forEach(el => {
            observer.observe(el);
        });

        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            .tv-card, .station-item, .feature-item, .stat-item {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            
            .tv-card.animate-in, .station-item.animate-in, 
            .feature-item.animate-in, .stat-item.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);
    }
};

// Keyboard Shortcuts
const keyboardShortcuts = {
    init: () => {
        document.addEventListener('keydown', (e) => {
            // Only handle shortcuts when not in form inputs
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            switch (e.key) {
                case ' ':
                    e.preventDefault();
                    if (AppState.isModalOpen) {
                        // Handle video play/pause in modal
                    } else {
                        radioPlayer.togglePlay();
                    }
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    radioPlayer.previousStation();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    radioPlayer.nextStation();
                    break;
                case 'm':
                case 'M':
                    e.preventDefault();
                    // Toggle mute
                    const currentVolume = AppState.volume;
                    if (currentVolume > 0) {
                        keyboardShortcuts.lastVolume = currentVolume;
                        radioPlayer.setVolume(0);
                    } else {
                        radioPlayer.setVolume(keyboardShortcuts.lastVolume || 70);
                    }
                    break;
            }
        });
    }
};

// Performance Optimization
const performance = {
    init: () => {
        // Lazy load images (if any are added later)
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        // Preload critical resources
        performance.preloadResources();
    },

    preloadResources: () => {
        // Preload fonts
        const fontLinks = [
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400;700;900&display=swap'
        ];

        fontLinks.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = href;
            document.head.appendChild(link);
        });
    }
};

// Global Functions (called from HTML)
window.scrollToSection = utils.scrollToSection;
window.playChannel = tvPlayer.playChannel;
window.toggleFavorite = tvPlayer.toggleFavorite;
window.selectStation = radioPlayer.selectStation;
window.togglePlay = radioPlayer.togglePlay;
window.setVolume = radioPlayer.setVolume;
window.previousStation = radioPlayer.previousStation;
window.nextStation = radioPlayer.nextStation;
window.showSchedule = schedule.showSchedule;
window.closeModal = modal.closeModal;

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    console.log('KALIRO ONLINE TV & RADIO - Initializing...');
    
    // Initialize DOM elements
    elements = {
        navbar: document.getElementById('navbar'),
        navMenu: document.getElementById('nav-menu'),
        navToggle: document.getElementById('nav-toggle'),
        playBtn: document.getElementById('play-btn'),
        volumeSlider: document.getElementById('volume-slider'),
        currentStation: document.getElementById('current-station'),
        currentShow: document.getElementById('current-show'),
        mediaModal: document.getElementById('media-modal'),
        modalTitle: document.getElementById('modal-title'),
        mediaPlayer: document.getElementById('media-player'),
        contactForm: document.getElementById('contact-form')
    };
    
    // Initialize all modules
    if (elements.navbar || elements.navMenu || elements.navToggle) {
        navigation.init();
    }
    
    if (elements.playBtn || elements.volumeSlider || elements.currentStation) {
        radioPlayer.init();
    }
    
    schedule.init();
    
    if (elements.contactForm) {
        contactForm.init();
    }
    
    if (elements.mediaModal) {
        modal.init();
    }
    
    animations.init();
    keyboardShortcuts.init();
    performance.init();
    
    // Show welcome message
    setTimeout(() => {
        utils.showNotification('Welcome to KALIRO ONLINE TV & RADIO!', 'success');
    }, 1000);
    
    console.log('KALIRO ONLINE TV & RADIO - Initialization complete!');
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AppState,
        StationData,
        ChannelData,
        utils,
        radioPlayer,
        tvPlayer,
        schedule,
        contactForm
    };
}
