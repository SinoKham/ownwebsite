export class Greeting {
    getGreeting = () => {
        const hour = new Date().getHours();
        const greetings = [
            { hours: [6, 12], text: 'Доброе утро!' },
            { hours: [12, 18], text: 'Добрый день!' },
            { hours: [18, 21], text: 'Добрый вечер!' },
            { hours: [21, 6], text: 'Доброй ночи!' }
        ];

        return greetings.find(g => {
            const [start, end] = g.hours;
            if (start < end) {
                return hour >= start && hour < end;
            } else {
                return hour >= start || hour < end;
            }
        })?.text || 'Добро пожаловать!';
    }

    render = () => {
        return `
            <div id="greeting-message" style="
                position: absolute;
                left: 50%;
                transform: translateX(-50%);
                bottom: -22px;
                font-size: 14px;
                color: var(--primary-green);
                white-space: nowrap;
            ">${this.getGreeting()}</div>
        `;
    }

    mount = () => {
        const header = document.querySelector('header');
        if (!header) return;

        if (document.getElementById('greeting-message')) return;

        header.insertAdjacentHTML('beforeend', this.render());
    }
}

export default Greeting;
