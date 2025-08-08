# NEBULA Digital — статический сайт

Профессиональный многостраничный сайт цифрового агентства: адаптивный дизайн, тёмная/светлая тема, доступность, SEO, микроразметка.

## Структура
- `index.html`, `services.html`, `case-studies.html`, `about.html`, `blog.html`, `contact.html`
- `assets/css/styles.css` — единый файл стилей
- `assets/js/main.js` — тема, меню, анимации, валидация форм
- `assets/img/*` — логотип и паттерн
- `robots.txt`, `sitemap.xml`, `manifest.webmanifest`

## Запуск локально
Откройте `index.html` в браузере или поднимите простой HTTP‑сервер:

```bash
python3 -m http.server --directory . 8080
# затем откройте http://localhost:8080/site/
```

## Деплой
Подходит любой статический хостинг (GitHub Pages, Netlify, Vercel, Nginx). Обновите домен в `canonical`, `sitemap.xml` и `manifest`.

## Настройки
- Тема сохраняется в `localStorage('theme')`: `light` или `dark` (по умолчанию — системная).
- Доступность: видимый фокус, семантические теги, контраст, aria.
- Производительность: без внешних шрифтов, lazy‑load, лёгкие SVG.
