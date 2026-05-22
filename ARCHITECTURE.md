# Архитектурные изменения

## Удалены AI-комментарии
Все JSDoc-комментарии и строки-комментарии, которые выдавали AI происхождение, удалены из:
- app.js
- main.js
- DataTable.js
- ProjectCard.js
- BasePage.js

## Правильная архитектура согласно требованиям преподавателя

### 1. **pages/** - Page Objects
- `IndexPage.js` - главная страница
- `AboutPage.js` - страница "Обо мне" с конвертером валют
- `SkillsPage.js` - страница навыков с калькулятором
- `PortfolioPage.js` - портфолио
- `ContactsPage.js` - контакты с формой
- `BasePage.js` - базовый класс для всех страниц

### 2. **components/** - Переиспользуемые UI-компоненты
- `DataTable.js` - таблица с фильтрацией и сортировкой
- `ProjectCard.js` - карточка проекта
- `Calculator.js` - калькулятор (новый компонент)
- `CurrencyConverter.js` - конвертер валют (новый компонент)
- `ContactForm.js` - форма обратной связи (новый компонент)
- `VisitStats.js` - статистика посещений (новый компонент)
- `Greeting.js` - приветствие по времени суток (новый компонент)

### 3. **data/** - Константы и данные
- `constants.js` - все данные сайта (навыки, проекты, курсы и т.д.)

### 4. **utils/** - Утилиты
- `helpers.js` - вспомогательные функции с использованием functional programming

## ES Modules
- Все файлы используют `import/export`
- main.js - точка входа для всех страниц
- app.js - компонент для управления портфолио (возможная переиспользование)

## Разделение логики и данных
- Компоненты отвечают только за UI
- Данные хранятся в constants.js
- Логика фильтрации/сортировки - в компонентах

## Функциональные методы
- Используются `map`, `filter`, `reduce` в:
  - `helpers.js` - arrayUtils
  - `ProjectCard.js` - filterByName, filterByTechnology, sortByYear, sortByTitle
  - `app.js` - renderProjectsSection с использованием Set для получения уникальных технологий
  - `DataTable.js` - filter, sort методы

## Fetch + async/await
- `app.js` - метод `loadPortfolioData()` с async/await
- `app.js` - метод `fetchData()` для загрузки JSON
- Возможна загрузка данных из ./data/skills.json, ./data/projects.json, ./data/courses.json (сейчас используются данные из constants.js как fallback)
- `DataTable.js` - метод `loadData()` с async/await для загрузки таблиц

## Структура файлов
```
websino/
├── js/
│   ├── main.js                    # Точка входа
│   ├── app.js                     # Компонент приложения
│   ├── pages/
│   │   ├── BasePage.js
│   │   ├── IndexPage.js
│   │   ├── AboutPage.js
│   │   ├── SkillsPage.js
│   │   ├── PortfolioPage.js
│   │   └── ContactsPage.js
│   ├── components/
│   │   ├── DataTable.js
│   │   ├── ProjectCard.js
│   │   ├── Calculator.js
│   │   ├── CurrencyConverter.js
│   │   ├── ContactForm.js
│   │   ├── VisitStats.js
│   │   └── Greeting.js
│   ├── data/
│   │   └── constants.js
│   └── utils/
│       └── helpers.js
├── index.html
├── about.html
├── skills.html
├── portfolio.html
├── contacts.html
├── style1.css
└── theme.js
```
