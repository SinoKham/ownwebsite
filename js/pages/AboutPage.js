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
               if (document.querySelector('main #currency-converter')) {
            return;
        }
        const main = document.querySelector('main');
        if (!main) return;

        const widgetHost = document.createElement('div');
        main.appendChild(widgetHost);

        const converter = new CurrencyConverter();
        converter.mount(widgetHost);
    }
}

export default AboutPage;
