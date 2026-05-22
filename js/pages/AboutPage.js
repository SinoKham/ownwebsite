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
        const main = document.querySelector('main');
        if (main) {
            const converter = new CurrencyConverter();
            converter.mount(main);
        }
    }
}

export default AboutPage;
