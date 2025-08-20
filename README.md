## Flats List (Nuxt 3 + TypeScript + Pinia)

Коротко о проекте: список квартир с фильтрами и таблицей, адаптив по макету (mobile-first). Состояние фильтров, сортировки и пагинации сохраняется между перезагрузками. Без CSS‑фреймворков, стили на SCSS с BEM.

### Технологии
- Nuxt 3 (SPA, SSR отключён)
- Vue 3 (Composition API)
- TypeScript (типы в `types/`)
- Pinia (`stores/flats.ts`)
- SCSS (`assets/styles/` с `_variables.scss` и `_mixins.scss`)
- Данные из `public/data/flats.json`

### Быстрый старт
```bash
npm install
npm run dev   # http://localhost:3000
```

### Скрипты
```bash
npm run dev       # запуск дев-сервера
npm run build     # сборка
npm run preview   # предпросмотр прод-сборки
```

### Структура
- `pages/index.vue` — главная, подключение фильтра/таблицы
- `components/filter/*` — сайдбар с фильтрами и табами комнат
- `components/flat/*` — таблица, строки, заголовки
- `stores/flats.ts` — фильтрация, сортировка, пагинация, сохранение состояния
- `assets/styles/_variables.scss`, `_mixins.scss` — переменные и миксины (mobile-first)

### Сохранение состояния
- Без плагинов: используется `localStorage` (ключ `flats-store-v1`).
- Сохраняются: фильтры (`currentFilter`), сортировка (`sortBy`, `sortOrder`), пагинация (`currentPage`).

