export class VisitStats {
    constructor() {
        this.visitCount = parseInt(localStorage.getItem('visitCount') || '0');
        this.sessionStartTime = Date.now();
    }

    updateStats = () => {
        this.visitCount++;
        localStorage.setItem('visitCount', this.visitCount);
    }

    getAverageSessionTime = () => {
        return parseInt(localStorage.getItem('avgSessionTime') || '0');
    }

    saveSessionTime = () => {
        const sessionTime = Math.round((Date.now() - this.sessionStartTime) / 1000);
        const avgTime = this.getAverageSessionTime();
        const newAvgTime = Math.round((avgTime * (this.visitCount - 1) + sessionTime) / this.visitCount);
        localStorage.setItem('avgSessionTime', newAvgTime);
    }

    render = () => {
        const avgTime = this.getAverageSessionTime();
        return `
            <div id="visit-stats" style="
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: rgba(0, 255, 65, 0.9);
                color: #0d0208;
                padding: 15px 20px;
                border-radius: 8px;
                font-weight: bold;
                z-index: 1000;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
            ">
                <div>Посещений: <span id="visit-number">${this.visitCount}</span></div>
                <div>Среднее время: <span id="avg-time">${avgTime}</span> сек</div>
            </div>
        `;
    }

    mount = (container = document.body) => {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }

        this.updateStats();
        container.insertAdjacentHTML('beforeend', this.render());

        window.addEventListener('beforeunload', () => {
            this.saveSessionTime();
        });
    }
}

export default VisitStats;
