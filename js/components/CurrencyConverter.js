export class CurrencyConverter {
    constructor(exchangeRates = {}) {
        this.exchangeRates = {
            'USD': 1,
            'RUB': 90,
            'EUR': 0.92,
            'GBP': 0.79,
            'CNY': 7.24,
            'JPY': 149.50,
            ...exchangeRates
        };
    }

    convert = (amount, fromCurrency, toCurrency) => {
        if (!this.exchangeRates[fromCurrency] || !this.exchangeRates[toCurrency]) {
            return null;
        }

        const amountInUSD = amount / this.exchangeRates[fromCurrency];
        return (amountInUSD * this.exchangeRates[toCurrency]).toFixed(2);
    }

    getCurrencies = () => Object.keys(this.exchangeRates)

    render = () => {
        const currencies = this.getCurrencies();
        const options = currencies.map(c => `<option>${c}</option>`).join('');

        return `
            <section id="currency-converter" style="
                margin-top: 40px;
                padding: 20px;
                background: var(--card-bg);
                border: 2px solid var(--primary-green);
                border-radius: 8px;
            ">
                <h2>Конвертер валют</h2>
                <div style="display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap;">
                    <input type="number" id="converter-amount" placeholder="Сумма" value="1" style="
                        padding: 10px;
                        background: var(--bg-dark);
                        color: var(--primary-green);
                        border: 2px solid var(--primary-green);
                        border-radius: 4px;
                    ">
                    <select id="converter-from" style="
                        padding: 10px;
                        background: var(--bg-dark);
                        color: var(--primary-green);
                        border: 2px solid var(--primary-green);
                        border-radius: 4px;
                    ">
                        ${options}
                    </select>
                    <span style="color: var(--primary-green); font-weight: bold; align-self: center;">→</span>
                    <select id="converter-to" style="
                        padding: 10px;
                        background: var(--bg-dark);
                        color: var(--primary-green);
                        border: 2px solid var(--primary-green);
                        border-radius: 4px;
                    ">
                        ${options}
                    </select>
                    <button id="converter-btn" style="
                        padding: 10px 20px;
                        background: var(--primary-green);
                        color: var(--bg-dark);
                        border: none;
                        border-radius: 4px;
                        cursor: pointer;
                        font-weight: bold;
                    ">Конвертировать</button>
                </div>
                <div id="converter-result" style="margin-top: 20px; font-size: 18px; color: var(--secondary-pink);"></div>
            </section>
        `;
    }

    mount = (container) => {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }

        if (!container) return;

        container.innerHTML = this.render();
        this.setupEventListeners();
    }

    setupEventListeners = () => {
        const btn = document.getElementById('converter-btn');
        if (btn) {
            btn.addEventListener('click', this.performConversion);
        }

        const amountInput = document.getElementById('converter-amount');
        if (amountInput) {
            amountInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performConversion();
                }
            });
        }
    }

    performConversion = () => {
        const amount = parseFloat(document.getElementById('converter-amount').value) || 0;
        const from = document.getElementById('converter-from').value;
        const to = document.getElementById('converter-to').value;

        const result = this.convert(amount, from, to);
        const resultDiv = document.getElementById('converter-result');

        if (resultDiv) {
            resultDiv.textContent = result ? `${amount} ${from} = ${result} ${to}` : 'Ошибка конверсии';
        }
    }
}

export default CurrencyConverter;
