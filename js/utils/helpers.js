// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ 
export const arrayUtils = {
    map: (arr, fn) => arr.map(fn),
    
    filter: (arr, predicate) => arr.filter(predicate),
    
    reduce: (arr, fn, initial) => arr.reduce(fn, initial),
    
    forEach: (arr, fn) => {
        arr.forEach(fn);
        return arr;
    },
    
    find: (arr, predicate) => arr.find(predicate),
    
    every: (arr, predicate) => arr.every(predicate),
    
    some: (arr, predicate) => arr.some(predicate)
};

export const objectUtils = {
    keys: (obj) => Object.keys(obj),
    
    values: (obj) => Object.values(obj),
    
    entries: (obj) => Object.entries(obj),
    
    merge: (...objs) => Object.assign({}, ...objs),
    
    clone: (obj) => JSON.parse(JSON.stringify(obj))
};

export const stringUtils = {
    capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
    
    trim: (str) => str.trim(),
    
    toLowerCase: (str) => str.toLowerCase(),
    
    toUpperCase: (str) => str.toUpperCase(),
    
    includes: (str, substr) => str.includes(substr),
    
    replace: (str, search, replacement) => str.replace(new RegExp(search, 'g'), replacement),
    
    split: (str, separator) => str.split(separator)
};

export const dateUtils = {
    now: () => new Date(),
    
    format: (date, format = 'DD.MM.YYYY') => {
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        
        return format
            .replace('DD', day)
            .replace('MM', month)
            .replace('YYYY', year);
    },
    addDays: (date, days) => {
        const d = new Date(date);
        d.setDate(d.getDate() + days);
        return d;
    },
    
    daysBetween: (date1, date2) => {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const diff = Math.abs(d2 - d1);
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    },
    
    isPast: (date) => new Date(date) < new Date(),
    
    isFuture: (date) => new Date(date) > new Date()
};

export const validators = {
    isEmail: (email) => {
        const normalizedEmail = String(email).trim();
        if (normalizedEmail.length === 0 || normalizedEmail.length > 254) return false;
        if (normalizedEmail.includes('..')) return false;

        const parts = normalizedEmail.split('@');
        if (parts.length !== 2) return false;

        const [localPart, domain] = parts;
        if (!localPart || !domain) return false;
        if (localPart.startsWith('.') || localPart.endsWith('.')) return false;
        if (domain.startsWith('.') || domain.endsWith('.')) return false;
        if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(localPart)) return false;

        const domainParts = domain.split('.');
        if (domainParts.length < 2 || domainParts.at(-1).length < 2) return false;

        return domainParts.every((part) => /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(part));
    },
    
    isPhone: (phone) => /^(\+7|7|8)?(\d{10})$/.test(phone.replace(/[-\s()]/g, '')),
    
    isUrl: (url) => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },
    
    isNotEmpty: (str) => str && str.trim().length > 0,
    
    minLength: (str, length) => str && str.length >= length,
    
    maxLength: (str, length) => str && str.length <= length,
    
    isNumber: (value) => !isNaN(value) && isFinite(value),
    
    isAlpha: (str) => /^[a-zA-Zа-яА-ЯёЁ\s]+$/.test(str)
};

export const domUtils = {
    get: (selector) => document.querySelector(selector),
    
    getAll: (selector) => document.querySelectorAll(selector),
    
    create: (tag, className = '') => {
        const el = document.createElement(tag);
        if (className) el.className = className;
        return el;
    },
    
    addClass: (el, className) => {
        if (el) el.classList.add(className);
    },
    
    removeClass: (el, className) => {
        if (el) el.classList.remove(className);
    },
    
    setText: (el, text) => {
        if (el) el.textContent = text;
    },
    
    setHtml: (el, html) => {
        if (el) el.innerHTML = html;
    },
    
    show: (el) => {
        if (el) el.style.display = 'block';
    },
    
    hide: (el) => {
        if (el) el.style.display = 'none';
    }
};

export default {
    arrayUtils,
    objectUtils,
    stringUtils,
    dateUtils,
    validators,
    domUtils
};
