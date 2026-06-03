import { validators } from '../utils/helpers.js';

const ALLOWED_PHOTO_TYPES = [
    { extension: '.jpg', mime: 'image/jpeg' },
    { extension: '.jpeg', mime: 'image/jpeg' },
    { extension: '.png', mime: 'image/png' }
];

const MAX_PHOTO_SIZE_BYTES = 5 * 1024 * 1024;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 1000;

export class ContactForm {
    constructor(onSubmit = null) {
        this.onSubmit = onSubmit;
        this.allowedPhotoTypes = ALLOWED_PHOTO_TYPES;
        this.hasInvalidPhotoSelection = false;
        this.validators = {
            name: (val) => {
                const nameRegex = /^[а-яА-ЯёЁ]+(?:[\s-][а-яА-ЯёЁ]+){1,2}$/;
                const normalizedName = val.trim().replace(/\s+/g, ' ');
                return normalizedName.length <= 100 && nameRegex.test(normalizedName);
            },
            email: (val) => validators.isEmail(val.trim()) && val.trim().length <= 254,
            phone: (val) => validators.isPhone(val),
            date: (val) => {
                if (!val || !/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;

                const [year, month, day] = val.split('-').map(Number);
                const selectedDate = new Date(year, month - 1, day);
                const isRealDate = selectedDate.getFullYear() === year
                    && selectedDate.getMonth() === month - 1
                    && selectedDate.getDate() === day;
                if (!isRealDate) return false;

                const today = new Date();
                today.setHours(0, 0, 0, 0);

                return selectedDate >= today;
            },
            message: (val) => {
                const length = val.trim().length;
                return length >= MIN_MESSAGE_LENGTH && length <= MAX_MESSAGE_LENGTH;
            },
            photo: (file) => this.validatePhoto(file).isValid
        };
    }

    escapeHtml = (value) => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')

    parseFullName = (fullName) => {
        const parts = fullName.trim().replace(/\s+/g, ' ').split(/[\s-]+/);
        return {
            lastName: parts[0] || '',
            firstName: parts[1] || '',
            patronymic: parts[2] || ''
        };
    }

    validatePhoto = (file) => {
        if (!file) {
            return {
                isValid: !this.hasInvalidPhotoSelection,
                message: this.hasInvalidPhotoSelection ? 'Выбран неподдерживаемый файл. Прикрепите JPG/PNG или очистите поле' : ''
            };
        }

        const fileName = file.name.toLowerCase();
        const hasAllowedExtension = this.allowedPhotoTypes.some(({ extension }) => fileName.endsWith(extension));
        const hasAllowedMime = this.allowedPhotoTypes.some(({ mime }) => file.type === mime);

        if (!hasAllowedExtension || !hasAllowedMime) {
            return {
                isValid: false,
                message: 'Можно прикрепить только изображения JPG или PNG'
            };
        }

        if (file.size > MAX_PHOTO_SIZE_BYTES) {
            return {
                isValid: false,
                message: 'Размер файла не должен превышать 5 МБ'
            };
        }

        return { isValid: true, message: '' };
    }

    render = () => `
        <form id="contact-form" novalidate>
            <h2>Форма обратной связи</h2>
            
            <div class="form-group">
                <label for="name">ФИО (кириллица, 2–3 слова):</label>
                <input type="text" id="name" name="name" placeholder="Иван Петрович Сидоров" maxlength="100" autocomplete="name" required>
                <div id="name-error" class="form-error" aria-live="polite"></div>
                <div id="name-parts" style="margin-top: 10px; font-size: 12px; color: var(--secondary-pink);"></div>
            </div>
            
            <div class="form-group">
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" placeholder="example@example.com" maxlength="254" autocomplete="email" required>
                <div id="email-error" class="form-error" aria-live="polite"></div>
            </div>
            
            <div class="form-group">
                <label for="phone">Номер телефона:</label>
                <input type="tel" id="phone" name="phone" placeholder="+7 (999) 123-45-67" maxlength="18" autocomplete="tel" required>
                <div id="phone-error" class="form-error" aria-live="polite"></div>
            </div>
            
            <div class="form-group">
                <label for="date">Желаемая дата связи:</label>
                <input type="date" id="date" name="date" required>
                <div id="date-error" class="form-error" aria-live="polite"></div>
            </div>
            
            <div class="form-group">
                <label for="photo">Загрузить фото (JPG или PNG, до 5 МБ):</label>
                <input type="file" id="photo" name="photo" accept=".jpg,.jpeg,.png,image/jpeg,image/png">
                <div id="photo-error" class="form-error" aria-live="polite"></div>
                <div id="photo-preview" style="margin-top: 10px;"></div>
            </div>
            
            <div class="form-group">
                <label for="message">Сообщение:</label>
                <textarea id="message" name="message" rows="5" placeholder="Ваше сообщение..." minlength="${MIN_MESSAGE_LENGTH}" maxlength="${MAX_MESSAGE_LENGTH}" required></textarea>
                <div id="message-error" class="form-error" aria-live="polite"></div>
            </div>
            
            <button type="submit">Отправить сообщение</button>
        </form>
    `

    mount = (container) => {
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }

        if (!container) return;

        container.innerHTML = this.render();
        this.setupEventListeners();
    }

    setupEventListeners = () => {
        const form = document.getElementById('contact-form');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const dateInput = document.getElementById('date');
        const photoInput = document.getElementById('photo');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');

        if (dateInput) {
            dateInput.min = new Date().toISOString().split('T')[0];
        }

        if (nameInput) {
            nameInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^а-яА-ЯёЁ\s-]/g, '').replace(/\s{2,}/g, ' ');
                this.validateField('name');
            });

            nameInput.addEventListener('change', (e) => {
                const parts = this.parseFullName(e.target.value);
                const namePartsDiv = document.getElementById('name-parts');
                if (namePartsDiv && e.target.value.trim()) {
                    namePartsDiv.innerHTML = `
                        <strong>Распарсено:</strong><br>
                        Фамилия: ${this.escapeHtml(parts.lastName)}<br>
                        Имя: ${this.escapeHtml(parts.firstName)}<br>
                        Отчество: ${this.escapeHtml(parts.patronymic)}
                    `;
                } else if (namePartsDiv) {
                    namePartsDiv.textContent = '';
                }
            });
        }

        if (emailInput) {
            emailInput.addEventListener('input', () => this.validateField('email'));
        }

        if (dateInput) {
            dateInput.addEventListener('change', () => this.validateField('date'));
        }

        if (photoInput) {
            photoInput.addEventListener('change', (e) => this.handlePhotoChange(e));
        }

        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^\d+\-()\s]/g, '');
                this.validateField('phone');
            });
        }

        if (messageInput) {
            messageInput.addEventListener('input', () => this.validateField('message'));
        }

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }
    }

    handlePhotoChange = (event) => {
        const photoInput = event.target;
        const file = photoInput.files[0];
        const preview = document.getElementById('photo-preview');
        if (preview) preview.innerHTML = '';

        if (!file) {
            this.hasInvalidPhotoSelection = false;
            this.setFieldError('photo', '');
            return;
        }

        const validation = this.validatePhoto(file);
        this.setFieldError('photo', validation.message);

        if (!validation.isValid) {
            this.hasInvalidPhotoSelection = true;
            photoInput.value = '';
            photoInput.setCustomValidity(validation.message);
            return;
        }

        this.hasInvalidPhotoSelection = false;
        photoInput.setCustomValidity('');

        if (file) {
            const reader = new FileReader();
            reader.onload = (readerEvent) => {
                if (preview) {
                    preview.innerHTML = `<img src="${readerEvent.target.result}" alt="Предпросмотр загруженного фото" style="max-width: 100px; max-height: 100px; border-radius: 4px;">`;
                }
            };
            reader.readAsDataURL(file);
        }
    }

    setFieldError = (fieldName, message) => {
        const errorElement = document.getElementById(`${fieldName}-error`);
        const inputElement = document.getElementById(fieldName);

        if (errorElement) errorElement.textContent = message;
        if (inputElement) inputElement.setCustomValidity(message);
    }

    validateField = (fieldName) => {
        const inputElement = document.getElementById(fieldName);
        if (!inputElement) return true;

        const value = inputElement.value.trim();
        let message = '';

        switch (fieldName) {
            case 'name':
                if (!this.validators.name(value)) {
                    message = 'Введите ФИО кириллицей: минимум имя и фамилия, без цифр и спецсимволов';
                }
                break;
            case 'email':
                if (!this.validators.email(value)) {
                    message = 'Введите корректный email-адрес';
                }
                break;
            case 'phone':
                if (!this.validators.phone(value)) {
                    message = 'Введите корректный российский номер телефона';
                }
                break;
            case 'date':
                if (!this.validators.date(value)) {
                    message = 'Дата не может быть раньше сегодняшнего дня';
                }
                break;
            case 'message':
                if (!this.validators.message(value)) {
                    message = `Сообщение должно быть от ${MIN_MESSAGE_LENGTH} до ${MAX_MESSAGE_LENGTH} символов`;
                }
                break;
            case 'photo': {
                const validation = this.validatePhoto(inputElement.files[0]);
                message = validation.message;
                break;
            }
            default:
                break;
        }

        this.setFieldError(fieldName, message);
        return message === '';
    }

    validateForm = () => {
        const fields = ['name', 'email', 'phone', 'date', 'message', 'photo'];
        return fields.reduce((isFormValid, fieldName) => this.validateField(fieldName) && isFormValid, true);
    }

    handleSubmit = () => {
        if (!this.validateForm()) return;

        this.showSuccessModal();
        if (this.onSubmit) {
            this.onSubmit();
        }
    }

    showSuccessModal = () => {
        const modal = document.createElement('div');
        modal.id = 'success-modal';
        modal.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            padding: 16px;
        `;

        modal.innerHTML = `
            <div style="
                background: var(--card-bg);
                border: 2px solid var(--primary-green);
                padding: 30px;
                border-radius: 8px;
                text-align: center;
                max-width: 400px;
                width: 100%;
            ">
                <h2 style="color: var(--secondary-pink); margin-bottom: 20px;">✅ Успешно!</h2>
                <p style="color: var(--text-light); margin-bottom: 20px;">
                    Ваше сообщение отправлено. Спасибо за обращение!
                </p>
                <button id="close-modal" style="
                    background: var(--primary-green);
                    color: var(--bg-dark);
                    border: none;
                    padding: 10px 20px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-weight: bold;
                ">Закрыть</button>
            </div>
        `;

        document.body.appendChild(modal);

        const closeBtn = document.getElementById('close-modal');
        closeBtn.addEventListener('click', () => {
            modal.remove();
            const form = document.getElementById('contact-form');
            if (form) form.reset();

            const preview = document.getElementById('photo-preview');
            if (preview) preview.innerHTML = '';

            this.hasInvalidPhotoSelection = false;
            ['name', 'email', 'phone', 'date', 'message', 'photo'].forEach((fieldName) => this.setFieldError(fieldName, ''));
            const nameParts = document.getElementById('name-parts');
            if (nameParts) nameParts.textContent = '';
        });
    }
}

export default ContactForm;