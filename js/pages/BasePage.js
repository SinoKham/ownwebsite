export class BasePage {
    constructor(pageName) {
        this.pageName = pageName;
        this.currentTheme = localStorage.getItem('theme') || 'dark';
    }

    $(selector) {
        return document.querySelector(selector);
    }

    $$(selector) {
        return document.querySelectorAll(selector);
    }

    init() {
        console.log(`Инициализирована страница: ${this.pageName}`);
        this.setupThemeToggle();
        this.setupMenuToggle();
    }

    setupThemeToggle() {
        const themeBtn = this.$('#theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }

    setupMenuToggle() {
        const menuToggle = this.$('#menu-toggle');
        const navLinks = this.$$('nav a');

        if (menuToggle && navLinks.length > 0) {
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    menuToggle.checked = false;
                });
            });
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        if (this.currentTheme === 'light') {
            document.body.setAttribute('data-theme', 'light');
        } else {
            document.body.removeAttribute('data-theme');
        }
        localStorage.setItem('theme', this.currentTheme);
    }

    render(html, container) {
        if (typeof container === 'string') {
            container = this.$(container);
        }
        if (container) {
            container.innerHTML = html;
        }
    }

    addClass(element, className) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (element) {
            element.classList.add(className);
        }
    }

    removeClass(element, className) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (element) {
            element.classList.remove(className);
        }
    }

    hasClass(element, className) {
        if (typeof element === 'string') {
            element = this.$(element);
        }
        if (element) {
            return element.classList.contains(className);
        }
        return false;
    }
}

export default BasePage;
