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
        const formRoot = document.querySelector('#contact-form-root');
        if (!formRoot) return;

        const contactForm = new ContactForm();
        contactForm.mount(formRoot);
    }
}

export default ContactsPage;
