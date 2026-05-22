import { IndexPage } from './pages/IndexPage.js';
import { AboutPage } from './pages/AboutPage.js';
import { SkillsPage } from './pages/SkillsPage.js';
import { PortfolioPage } from './pages/PortfolioPage.js';
import { ContactsPage } from './pages/ContactsPage.js';

import { Greeting } from './components/Greeting.js';
import { VisitStats } from './components/VisitStats.js';

const pageMap = {
    'index.html': IndexPage,
    'about.html': AboutPage,
    'skills.html': SkillsPage,
    'portfolio.html': PortfolioPage,
    'contacts.html': ContactsPage
};

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    initGreeting();
    initVisitStats();
    initCurrentPage();
}

function initGreeting() {
    const greeting = new Greeting();
    greeting.mount();
}

function initVisitStats() {
    const stats = new VisitStats();
    stats.mount();
}

function initCurrentPage() {
    const currentPage = getCurrentPageName();
    const PageClass = pageMap[currentPage];

    if (PageClass) {
        const page = new PageClass();
        page.init();
    }
}

function getCurrentPageName() {
    const href = window.location.href;
    return href.substring(href.lastIndexOf('/') + 1) || 'index.html';
}
