import Profile from './components/Profile.js';
import Preferences from './components/Preferences.js';
import Donation from './components/Donation.js';
import Course from './components/Course.js';

class App {
  constructor() {
    this.container = document.querySelector('#component-render-area');
    this.tabs = document.querySelectorAll('.tab-btn');
    this.photoImg = document.querySelector('#dog-photo');
    this.themeToggleBtn = document.querySelector('#theme-toggle');
    this.themeIcon = document.querySelector('#theme-icon');
    
    this.currentTab = 'profile';
    this.photoState = 0; // 0 for IMG_0418, 1 for IMG_0556
    this.photos = ['./picture/IMG_0418.JPG', './picture/IMG_0556.JPG'];
    
    this.components = {
      profile: new Profile(this.container),
      preferences: new Preferences(this.container),
      donation: new Donation(this.container),
      course: new Course(this.container)
    };
  }

  init() {
    // 1. Set up theme toggle click event
    if (this.themeToggleBtn && this.themeIcon) {
      this.updateThemeIcon();
      this.themeToggleBtn.addEventListener('click', () => {
        this.toggleTheme();
      });
    }

    // 2. Set up navigation tab click events
    this.tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const targetTab = e.currentTarget.dataset.tab;
        this.switchTab(targetTab);
      });
    });

    // 3. Set up image click interaction (Toggle Podong's photos)
    const photoFrame = document.querySelector('.photo-frame');
    if (photoFrame && this.photoImg) {
      photoFrame.addEventListener('click', () => {
        this.togglePhoto();
      });
    }

    // 4. Sequential Animation flow:
    // Initial enter: header fades in (handled by CSS).
    // After 1.5s (when header animation completes), content section fades in and default tab loads.
    setTimeout(() => {
      this.switchTab('profile');
    }, 1500);
  }

  updateThemeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (this.themeIcon) {
      this.themeIcon.textContent = isDark ? '🌙' : '☀️';
    }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    this.updateThemeIcon();
  }

  async switchTab(tabName) {
    if (!this.components[tabName]) return;
    
    // Update active class on tab buttons
    this.tabs.forEach(tab => {
      if (tab.dataset.tab === tabName) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    this.currentTab = tabName;
    
    // Smooth transition: temporary fade out of the render area
    this.container.style.opacity = 0;
    this.container.style.transform = 'translateY(10px)';
    
    setTimeout(async () => {
      await this.components[tabName].render();
      
      // Fade in the new component content
      this.container.style.opacity = 1;
      this.container.style.transform = 'translateY(0)';
    }, 200);
  }

  togglePhoto() {
    this.photoState = (this.photoState + 1) % this.photos.length;
    
    // Smooth image transition using fade animation
    this.photoImg.style.opacity = 0;
    this.photoImg.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      this.photoImg.src = this.photos[this.photoState];
      this.photoImg.style.opacity = 1;
      this.photoImg.style.transform = 'scale(1)';
    }, 200);
  }
}

// Instantiate and start the application when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
