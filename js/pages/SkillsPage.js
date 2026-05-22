import { BasePage } from './BasePage.js';
import { Calculator } from '../components/Calculator.js';

export class SkillsPage extends BasePage {
    constructor() {
        super('Skills');
    }

    init() {
        super.init();
        this.initCalculator();
    }

    initCalculator() {
        const skillsSection = document.querySelector('.skills-table');
        if (skillsSection && !document.getElementById('calculator-section')) {
            const wrapper = document.createElement('div');
            skillsSection.parentElement.insertBefore(wrapper, skillsSection.nextSibling);

            const calculator = new Calculator();
            calculator.mount(wrapper);
        }
    }
}

export default SkillsPage;
