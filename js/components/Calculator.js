export class Calculator {
    constructor() {
        this.display = '';
        this.result = 0;
        this.operation = null;
        this.shouldResetDisplay = false;
        this.root = null;
    }

    add(num) {
        if (this.shouldResetDisplay) {
            this.display = '';
            this.shouldResetDisplay = false;
        }

        if (num === '.' && this.display.includes('.')) {
            return this;
        }
        this.display += num;
        return this;
    }

    clear() {
        this.display = '';
        this.result = 0;
        this.operation = null;
        this.shouldResetDisplay = false;
        return this;
    }

    getCurrentNumber() {
        const value = String(this.display || '0');
        return /^-?(?:\d+|\d+\.\d+|\.\d+)$/.test(value) ? Number(value) : 0;
    }

    calculate(op) {
        const current = this.getCurrentNumber();

        if (this.operation !== null && !this.shouldResetDisplay) {
            this.result = this.performOperation(this.result, current, this.operation);
        } else if (this.operation === null) {
            this.result = current;
        }

        
        this.operation = op;
        this.shouldResetDisplay = true;
        this.display = String(this.result);
        return this;
    }

    performOperation(prev, current, op) {
        const operations = {
            '+': (a, b) => a + b,
            '-': (a, b) => a - b,
            '*': (a, b) => a * b,
            '/': (a, b) => b !== 0 ? a / b : 0,
        };
        return operations[op] ? operations[op](prev, current) : current;
    }

    equals() {
        const current = this.getCurrentNumber();
        if (this.operation !== null) {
            this.result = this.performOperation(this.result, current, this.operation);
            this.display = this.result;
            this.operation = null;
            this.shouldResetDisplay = true;
        }
        return this;
    }

    getDisplay() {
        return this.display || '0';
    }

    render() {
        return `
            <section id="calculator-section" style="
                margin-top: 40px;
                padding: 20px;
                background: var(--card-bg);
                border: 2px solid var(--primary-green);
                border-radius: 8px;
            ">
                <h2>Калькулятор</h2>
                <div style="margin: 20px 0;">
                    <input type="text" id="calc-display" readonly style="
                        width: 100%;
                        padding: 10px;
                        font-size: 24px;
                        background: var(--bg-dark);
                        color: var(--primary-green);
                        border: 2px solid var(--primary-green);
                        border-radius: 4px;
                        text-align: right;
                        margin-bottom: 10px;
                    " value="0">
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;">
                        <button class="calc-btn" data-action="clear">C</button>
                        <button class="calc-btn" data-action="divide">/</button>
                        <button class="calc-btn" data-action="multiply">*</button>
                        <button class="calc-btn" data-action="subtract">-</button>
                        <button class="calc-btn" data-action="num">7</button>
                        <button class="calc-btn" data-action="num">8</button>
                        <button class="calc-btn" data-action="num">9</button>
                        <button class="calc-btn" data-action="add">+</button>
                        <button class="calc-btn" data-action="num">4</button>
                        <button class="calc-btn" data-action="num">5</button>
                        <button class="calc-btn" data-action="num">6</button>
                        <button class="calc-btn" data-action="decimal">.</button>
                        <button class="calc-btn" data-action="num">1</button>
                        <button class="calc-btn" data-action="num">2</button>
                        <button class="calc-btn" data-action="num">3</button>
                        <button class="calc-btn" data-action="num">0</button>
                        <button class="calc-btn calc-equals" data-action="equals" style="grid-column: span 2;">=</button>
                    </div>
                </div>
            </section>
        `;
    }

    mount(container) {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }

        if (!container) return;

        container.innerHTML = this.render();
        this.root = container.querySelector('#calculator-section');
        this.setupEventListeners();
    }

    setupEventListeners() {
        const buttons = this.root.querySelectorAll('.calc-btn');
        const display = this.root.querySelector('#calc-display');

        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = btn.dataset.action;
                const text = btn.textContent;

                if (action === 'clear') {
                    this.clear();
                } else if (action === 'num') {
                    this.add(text);
                } else if (action === 'decimal') {
                    this.add('.');
                } else if (action === 'add') {
                    this.calculate('+');
                } else if (action === 'subtract') {
                    this.calculate('-');
                } else if (action === 'multiply') {
                    this.calculate('*');
                } else if (action === 'divide') {
                    this.calculate('/');
                } else if (action === 'equals') {
                    this.equals();
                }

                if (display) {
                    display.value = this.getDisplay();
                }
            });
        });

        this.addStyles();
    }

    addStyles() {
        if (document.getElementById('calc-styles')) return;

        const style = document.createElement('style');
        style.id = 'calc-styles';
        style.textContent = `
            .calc-btn {
                padding: 10px;
                background: transparent;
                border: 2px solid var(--primary-green);
                color: var(--primary-green);
                cursor: pointer;
                font-weight: bold;
                border-radius: 4px;
                transition: all 0.2s;
            }
            
            .calc-btn:hover {
                background: var(--primary-green);
                color: var(--bg-dark);
            }

            .calc-equals {
                background: var(--secondary-pink);
                border-color: var(--secondary-pink);
                color: var(--text-light);
            }

            .calc-equals:hover {
                background: var(--secondary-pink);
                opacity: 0.8;
            }
        `;
        document.head.appendChild(style);
    }
}

export default Calculator;
