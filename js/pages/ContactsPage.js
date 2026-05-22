import { BasePage } from './BasePage.js';
import { ContactForm } from '../components/ContactForm.js';

export class ContactsPage extends BasePage {
    constructor() {
        super('Contacts');
    }

    init() {
        super.init();
        this.initContactForm();
    }

    initContactForm() {
        const main = document.querySelector('main');
        if (main && main.querySelector('form')) {
            const formContainer = main.querySelector('form').parentElement;
            const contactForm = new ContactForm();
            contactForm.mount(formContainer);
        }
    }
}

export default ContactsPage;
