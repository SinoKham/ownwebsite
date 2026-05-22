import { ProjectCardList } from './components/ProjectCard.js';
import { DataTable } from './components/DataTable.js';
import { skills, projects, courseTable } from './data/constants.js';
import { IndexPage } from './pages/IndexPage.js';
import { AboutPage } from './pages/AboutPage.js';
import { SkillsPage } from './pages/SkillsPage.js';
import { PortfolioPage } from './pages/PortfolioPage.js';
import { ContactsPage } from './pages/ContactsPage.js';

class App {
    constructor() {
        this.data = { skills, projects, courseTable };
    }

    async init() {
        await this.loadPortfolioData();
    }

    async loadPortfolioData() {
        try {
            const projectsData = await this.fetchData('./data/projects.json').catch(() => this.data.projects);
            const coursesData = await this.fetchData('./data/courses.json').catch(() => this.data.courseTable);

            this.renderProjectsSection(projectsData);
            this.renderCoursesTable(coursesData);
        } catch (error) {
            console.error('Ошибка при загрузке данных:', error);
            this.renderProjectsSection(this.data.projects);
            this.renderCoursesTable(this.data.courseTable);
        }
    }

    async fetchData(url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Ошибка загрузки: ${url}`);
        return response.json();
    }

    renderProjectsSection(projectsData) {
        const container = document.getElementById('projects-list');
        if (!container) return;

        const projectList = new ProjectCardList(projectsData);
        this.addProjectFilters(container, projectList);
        container.innerHTML = projectList.renderAll();
    }

    addProjectFilters(container, projectList) {
        const existing = document.getElementById('project-filters');
        if (existing) existing.remove();

        const filterContainer = document.createElement('div');
        filterContainer.id = 'project-filters';
        filterContainer.style.cssText = `
            margin-bottom: 20px;
            padding: 15px;
            background: var(--card-bg);
            border-radius: 8px;
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        `;

        const technologies = [...new Set(projectList.projects.flatMap((p) => p.technologies))];

        filterContainer.innerHTML = `
            <input type="text" id="project-search" placeholder="Поиск по названию..." style="
                padding: 8px;
                background: var(--bg-dark);
                border: 1px solid var(--primary-green);
                color: var(--text-light);
                border-radius: 4px;
                flex: 1;
                min-width: 200px;
            ">
            <select id="project-tech-filter" style="
                padding: 8px;
                background: var(--bg-dark);
                border: 1px solid var(--primary-green);
                color: var(--text-light);
                border-radius: 4px;
            ">
                <option value="">Все технологии</option>
                ${technologies.map((tech) => `<option>${tech}</option>`).join('')}
            </select>
            <button id="project-reset" style="
                padding: 8px 16px;
                background: var(--primary-green);
                color: var(--bg-dark);
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-weight: bold;
            ">Сбросить</button>
        `;

        container.parentElement.insertBefore(filterContainer, container);

        const searchInput = document.getElementById('project-search');
        const techFilter = document.getElementById('project-tech-filter');
        const resetBtn = document.getElementById('project-reset');

        const renderFiltered = () => {
            const query = searchInput.value.trim();
            const selectedTech = techFilter.value;

            let filtered = new ProjectCardList(projectList.projects);
            if (query) filtered = filtered.filterByName(query);
            if (selectedTech) filtered = new ProjectCardList(filtered.getProjects()).filterByTechnology(selectedTech);

            container.innerHTML = filtered.renderAll();
        };

        searchInput.addEventListener('input', renderFiltered);
        techFilter.addEventListener('change', renderFiltered);
        resetBtn.addEventListener('click', () => {
            searchInput.value = '';
            techFilter.value = '';
            container.innerHTML = projectList.renderAll();
        });
    }

    renderCoursesTable(coursesData) {
        const container = document.getElementById('courses-table');
        if (!container) return;

        const table = new DataTable(coursesData, [
            { key: 'course', label: 'Курс' },
            { key: 'provider', label: 'Провайдер' },
            { key: 'duration', label: 'Продолжительность' },
            { key: 'status', label: 'Статус' },
            { key: 'rating', label: 'Рейтинг', render: (val) => (val > 0 ? '⭐'.repeat(val) : '-') }
        ]);

        container.innerHTML = table.render();
    }
}

const pageMap = {
    'index.html': IndexPage,
    'about.html': AboutPage,
    'skills.html': SkillsPage,
    'portfolio.html': PortfolioPage,
    'contacts.html': ContactsPage
};

function initCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const PageClass = pageMap[currentPage];

    if (PageClass) {
        const page = new PageClass();
        page.init();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
    initCurrentPage();
});

export default App;