export class ProjectCard {
    constructor(project) {
        this.project = project;
    }

    render() {
        const techTags = this.project.technologies
            .map(tech => `<span class="tech-tag">${tech}</span>`)
            .join('');

        return `
            <div class="project-card" data-project-id="${this.project.id}">
                <h3>${this.project.title}</h3>
                <p>${this.project.description}</p>
                <p><strong>Год:</strong> ${this.project.year}</p>
                <p><strong>Описание:</strong> ${this.project.details}</p>
                ${this.project.status ? `<p><strong>Статус:</strong> ${this.project.status}</p>` : ''}
                <div class="tech-stack">
                    ${techTags}
                </div>
            </div>
        `;
    }
}

export class ProjectCardList {
    constructor(projects = []) {
        this.projects = projects;
        this.filteredProjects = [...this.projects];
    }

    filterByName(searchTerm) {
        this.filteredProjects = this.projects.filter(project =>
            project.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        return this;
    }

    filterByTechnology(tech) {
        this.filteredProjects = this.projects.filter(project =>
            project.technologies.some(t => t.toLowerCase() === tech.toLowerCase())
        );
        return this;
    }

    filterByStatus(status) {
        this.filteredProjects = this.projects.filter(project =>
            !status || project.status === status
        );
        return this;
    }

    sortByYear(order = 'desc') {
        this.filteredProjects.sort((a, b) => {
            return order === 'asc' ? a.year - b.year : b.year - a.year;
        });
        return this;
    }

    sortByTitle(order = 'asc') {
        this.filteredProjects.sort((a, b) => {
            const nameA = a.title.toLowerCase();
            const nameB = b.title.toLowerCase();
            return order === 'asc'
                ? nameA.localeCompare(nameB)
                : nameB.localeCompare(nameA);
        });
        return this;
    }

    getProjects() {
        return this.filteredProjects;
    }

    renderAll() {
        return this.filteredProjects
            .map(project => new ProjectCard(project).render())
            .join('');
    }

    reset() {
        this.filteredProjects = [...this.projects];
        return this;
    }
}

export default ProjectCardList;
