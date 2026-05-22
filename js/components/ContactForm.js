import { validators } from '../utils/helpers.js';

export class ContactForm {
    constructor(onSubmit = null) {
        this.onSubmit = onSubmit;
        this.validators = {
            name: (val) => {
                const nameRegex = /^[а-яА-ЯёЁ\s]+$/;
                return val.trim().length > 0 && nameRegex.test(val);
            },
            email: (val) => validators.isEmail(val),
            phone: (val) => validators.isPhone(val),
            date: (val) => new Date(val) >= new Date(new Date().setHours(0, 0, 0, 0))
        };
    }

    parseFullName = (fullName) => {
        const parts = fullName.trim().split(/\s+/);
        return {
            lastName: parts[0] || '',
            firstName: parts[1] || '',
            patronymic: parts[2] || ''
        };
    }

    render = () => `
        <form id="contact-form">
            <h2>Форма обратной связи</h2>
            
            <div class="form-group">
                <label for="name">ФИО (только буквы):</label>
                <input type="text" id="name" name="name" placeholder="Иван Петрович Сидоров" required>
                <div id="name-error" style="color: #ff6b6b; font-size: 12px;"></div>
                <div id="name-parts" style="margin-top: 10px; font-size: 12px; color: var(--secondary-pink);"></div>
            </div>
            
            <div class="form-group">
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" placeholder="example@example.com" required>
            </div>
            
            <div class="form-group">
                <label for="phone">Номер телефона:</label>
                <input type="tel" id="phone" name="phone" placeholder="+7 (999) 123-45-67" required>
                <div id="phone-error" style="color: #ff6b6b; font-size: 12px;"></div>
            </div>
            
            <div class="form-group">
                <label for="date">Желаемая дата связи:</label>
                <input type="date" id="date" name="date" required>
                <div id="date-error" style="color: #ff6b6b; font-size: 12px;"></div>
            </div>
            
            <div class="form-group">
                <label for="photo">Загрузить фото:</label>
                <input type="file" id="photo" name="photo" accept="image/*">
                <div id="photo-preview" style="margin-top: 10px;"></div>
            </div>
            
            <div class="form-group">
                <label for="message">Сообщение:</label>
                <textarea id="message" name="message" rows="5" placeholder="Ваше сообщение..." required></textarea>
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
        const dateInput = document.getElementById('date');
        const photoInput = document.getElementById('photo');
        const phoneInput = document.getElementById('phone');

        if (nameInput) {
            nameInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^а-яА-ЯёЁ\s]/g, '');
            });

            nameInput.addEventListener('change', (e) => {
                const parts = this.parseFullName(e.target.value);
                const namePartsDiv = document.getElementById('name-parts');
                if (namePartsDiv && e.target.value.trim()) {
                    namePartsDiv.innerHTML = `
                        <strong>Распарсено:</strong><br>
                        Фамилия: ${parts.lastName}<br>
                        Имя: ${parts.firstName}<br>
                        Отчество: ${parts.patronymic}
                    `;
                }
            });
        }

        if (dateInput) {
            dateInput.addEventListener('change', (e) => {
                const dateError = document.getElementById('date-error');
                if (this.validators.date(e.target.value)) {
                    dateError.textContent = '';
                } else {
                    dateError.textContent = 'Дата не может быть раньше сегодняшнего дня';
                }
            });
        }

        if (photoInput) {
            photoInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const preview = document.getElementById('photo-preview');
                        preview.innerHTML = `<img src="${event.target.result}" style="max-width: 100px; max-height: 100px; border-radius: 4px;">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^\d+\-()]/g, '');
            });
        }

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }
    }

    handleSubmit = () => {
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const nameValue = nameInput.value.trim();
        const phoneValue = phoneInput.value.trim();

        let isValid = true;

        if (!this.validators.name(nameValue)) {
            document.getElementById('name-error').textContent = 'ФИО обязательно и может содержать только буквы';
            isValid = false;
        } else {
            document.getElementById('name-error').textContent = '';
        }

        if (!this.validators.phone(phoneValue)) {
            document.getElementById('phone-error').textContent = 'Некорректный номер телефона';
            isValid = false;
        } else {
            document.getElementById('phone-error').textContent = '';
        }

        if (isValid) {
            this.showSuccessModal();
            if (this.onSubmit) {
                this.onSubmit();
            }
        }
    }

    showSuccessModal = () => {
        const modal = document.createElement('div');
        modal.id = 'success-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;

        modal.innerHTML = `
            <div style="
                background: var(--card-bg);
                border: 2px solid var(--primary-green);
                padding: 30px;
                border-radius: 8px;
                text-align: center;
                max-width: 400px;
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
            if (document.getElementById('contact-form')) {
                document.getElementById('contact-form').reset();
            }
        });
    }
}

export default ContactForm;
