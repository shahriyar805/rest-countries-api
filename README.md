# داشبورد اطلاعات کشورها — REST Countries API

اپلیکیشن تک‌صفحه‌ای (SPA) برای جستجو، فیلتر و نمایش اطلاعات ۲۵۰+ کشور جهان با استفاده از REST Countries API.

## ✨ ویژگی‌ها

### عملکرد اصلی
- نمایش تمام کشورها به صورت کارت‌های گرافیکی (پرچم، نام، جمعیت، منطقه، پایتخت)
- جستجوی لحظه‌ای کشورها بر اساس نام
- فیلتر کشورها بر اساس منطقه (آفریقا، آمریکا، آسیا، اروپا، اقیانوسیه)
- کلیک روی هر کارت برای مشاهده صفحه جزئیات کامل
- نمایش اطلاعات تکمیلی: زبان‌های رسمی، واحد پول، دامنه اینترنتی، کشورهای همسایه

### ویژگی‌های شخصی‌سازی شده (فراتر از چالش اصلی)
- **حالت تاریک (Dark Mode):** پیاده‌سازی Theme Switcher با Context API و ذخیره‌سازی تنظیمات در LocalStorage
- **وجود TypeScript سراسری:** تعریف Interfaceهای دقیق برای تمام responseهای API (بدون استفاده از `any`)
- **واکنش‌گرایی سفارشی:** طراحی responsive با TailwindCSS شامل:
  - دسکتاپ: نمایش ۴ کارت در هر ردیف
  - تبلت: نمایش ۲ کارت در هر ردیف
  - موبایل: نمایش ۱ کارت در هر ردیف
- **حالت های Loading:** نمایش اسکلتون‌های بارگذاری حین fetch داده‌ها
- **مدیریت Error:** مدیریت خطاهای API با نمایش پیام مناسب به کاربر

## 🛠️ تکنولوژی‌ها

| دسته | تکنولوژی | دلیل انتخاب |
|------|----------|-------------|
| Framework | React 18 | پایه اصلی پروژه |
| Language | TypeScript | type safety و کاهش خطاهای runtime |
| State Management | Context API | مدیریت تم (روشن/تاریک) در سراسر اپ |
| Styling | TailwindCSS | توسعه سریع و responsive design |
| HTTP Client | Fetch API | سادگی و عدم نیاز به کتابخانه اضافه |
| Storage | LocalStorage | ذخیره‌سازی تنظیمات تم کاربر |

# REST Countries API — Country Information Dashboard

A single-page application (SPA) for searching, filtering, and displaying information about 250+ countries using the REST Countries API.

## ✨ Features

### Core Functionality
- Display all countries as graphical cards (flag, name, population, region, capital)
- Real-time country search by name
- Filter countries by region (Africa, Americas, Asia, Europe, Oceania)
- Click on any card to view detailed country page
- Detailed view includes: official languages, currencies, top-level domain, border countries

### Custom Enhancements (Beyond Original Challenge)
- **Dark Mode:** Theme switcher with Context API and LocalStorage persistence
- **Full TypeScript Coverage:** Precise interfaces for all API responses (zero `any` types)
- **Custom Responsive Design:** TailwindCSS breakpoints including:
  - Desktop: 4 cards per row
  - Tablet: 2 cards per row
  - Mobile: 1 card per row
- **Loading States:** Skeleton loaders during data fetching
- **Error Handling:** Graceful API error handling with user-friendly messages

## 🛠️ Tech Stack

| Category | Technology | Rationale |
|----------|------------|-----------|
| Framework | React 18 | Core library |
| Language | TypeScript | Type safety and runtime error prevention |
| State Management | Context API | Theme management across app |
| Styling | TailwindCSS | Rapid development and responsive design |
| HTTP Client | Fetch API | Simplicity, no extra dependencies |
| Storage | LocalStorage | Theme preference persistence |

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
   parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
   },
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
