export class CurrencyConverter {
    constructor(exchangeRates = {}) {
        this.exchangeRates = {
            USD: 1,
            RUB: 90,
            EUR: 0.92,
            GBP: 0.79,
            CNY: 7.24,
            JPY: 149.50,
            ...exchangeRates
        };
        this.root = null;
        this.amountInput = null;
        this.fromSelect = null;
        this.toSelect = null;
        this.resultEl = null;
        this.button = null;
    }

    convert = (amount, fromCurrency, toCurrency) => {
        if (!this.exchangeRates[fromCurrency] || !this.exchangeRates[toCurrency]) {
            return null;
        }

        const amountInUSD = amount / this.exchangeRates[fromCurrency];
        return (amountInUSD * this.exchangeRates[toCurrency]).toFixed(2);
    }

    getCurrencies = () => Object.keys(this.exchangeRates)

    createCurrencySelect = (defaultCurrency) => {
        const select = document.createElement('select');
        select.className = 'converter-select';

        this.getCurrencies().forEach((currency) => {
            const option = document.createElement('option');
            option.value = currency;
            option.textContent = currency;
            option.selected = currency === defaultCurrency;
            select.appendChild(option);
        });

        return select;
    }

    createElement = () => {
        const section = document.createElement('section');
        section.id = 'currency-converter';
        section.className = 'interactive-card currency-converter';

        const title = document.createElement('h2');
        title.textContent = 'Конвертер валют';

        const controls = document.createElement('div');
        controls.className = 'converter-controls';

        this.amountInput = document.createElement('input');
        this.amountInput.type = 'text';
        this.amountInput.inputMode = 'decimal';
        this.amountInput.placeholder = 'Сумма';
        this.amountInput.value = '1';
        this.amountInput.className = 'converter-input';
        this.amountInput.setAttribute('aria-label', 'Сумма для конвертации');

        this.fromSelect = this.createCurrencySelect('USD');
        this.fromSelect.setAttribute('aria-label', 'Исходная валюта');

        const arrow = document.createElement('span');
        arrow.className = 'converter-arrow';
        arrow.textContent = '→';

        this.toSelect = this.createCurrencySelect('RUB');
        this.toSelect.setAttribute('aria-label', 'Целевая валюта');

        this.button = document.createElement('button');
        this.button.type = 'button';
        this.button.className = 'converter-button';
        this.button.textContent = 'Конвертировать';

        this.resultEl = document.createElement('div');
        this.resultEl.className = 'converter-result';
        this.resultEl.setAttribute('aria-live', 'polite');

        controls.append(this.amountInput, this.fromSelect, arrow, this.toSelect, this.button);
        section.append(title, controls, this.resultEl);

        this.root = section;
        return section;
    }

    mount = (container) => {
        const target = typeof container === 'string' ? document.querySelector(container) : container;
        if (!target) return;

        target.replaceChildren(this.createElement());
        this.setupEventListeners();
        this.performConversion();
    }

    setupEventListeners = () => {
        this.button.addEventListener('click', this.performConversion);
        this.amountInput.addEventListener('input', this.performConversion);
        this.amountInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.performConversion();
        });
        this.fromSelect.addEventListener('change', this.performConversion);
        this.toSelect.addEventListener('change', this.performConversion);
    }

    getAmount = () => {
        const value = this.amountInput.value.trim().replace(',', '.');
        const isDecimalNumber = /^(?:\d+|\d+\.\d+|\.\d+)$/.test(value);

        if (!isDecimalNumber) return null;

        const amount = Number(value);
        return Number.isFinite(amount) && amount > 0 ? amount : null;
    }

    performConversion = () => {
        const amount = this.getAmount();

        if (amount === null) {
            this.resultEl.textContent = 'Введите корректную положительную сумму';
            this.resultEl.classList.add('converter-result_error');
            return;
        }

        const from = this.fromSelect.value;
        const to = this.toSelect.value;
        const result = this.convert(amount, from, to);

        this.resultEl.classList.remove('converter-result_error');
        this.resultEl.textContent = result ? `${amount} ${from} = ${result} ${to}` : 'Ошибка конверсии';
    }
}

export default CurrencyConverter;
