# TARIH STORE — лендинг бренда

Одностраничный адаптивный сайт: React 19 + TypeScript + Vite, CSS, Vitest + Testing Library, Playwright.

## Команды
```bash
npm install
npm run dev          # разработка
npm test             # модульные тесты (Vitest)
npm run test:e2e     # Playwright (сам собирает и запускает preview; нужен `npx playwright install chromium`)
npm run typecheck && npm run lint
npm run build && npm run preview
```

## Изображения
Оригиналы лежат в `originals/` (не изменяются). Сайт использует оптимизированные WebP из `public/images/`.
Чтобы заменить фото: положите новые файлы в `originals/` с теми же именами (`G_Front.jpg`, `G_Back.jpg`, `G_Fon.jpg`) и выполните `npm run images`.

## Добавление товаров
Каталог — `src/data/products.ts`. Добавьте объект `Product` (фото, `price`, `sizes`, `status: "available" | "coming-soon" | "hidden"`).
Пока нет `price`, показывается «Стоимость и наличие уточняйте при заказе». Для футболки добавьте `images` — заглушка исчезнет, `status` смените на `available`.
Ссылки и email — `src/data/brandConfig.ts`. Письмо заказа формирует `src/utils/mailto.ts`.

## Публикация
`npm run build` → папка `dist/` (относительные пути, подходит для Vercel, Netlify, GitHub Pages). Vercel/Netlify: build `npm run build`, output `dist`.
Домен пока неизвестен, поэтому canonical, sitemap и абсолютный URL для og:image не заданы — добавьте после выбора домена.
