import { BasePage } from './BasePage.js';
import { CurrencyConverter } from '../components/CurrencyConverter.js';

export class AboutPage extends BasePage {
    constructor() {
        super('About');
    }

    init() {
        super.init();
        this.initCurrencyConverter();
    }

    initCurrencyConverter() {
        const mountPoint = document.querySelector('#currency-converter-root');
        if (!mountPoint) return;

        const converter = new CurrencyConverter();
        converter.mount(mountPoint);
    }
}

export default AboutPage;
