# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# Product Management Assessment

This project is a React-based Product Management application built as part of a technical assessment.

## Features

- Display products in **List View (Table)** and **Grid View (Cards)**
- Toggle between List and Grid views
- Real-time **Search with 500ms debounce**
- **Add and Edit Product** functionality
- Form validation for required fields
- Client-side **Pagination** (10 products per page)
- In-memory state management using dummy JSON data
- Responsive UI with clean component-based architecture

## Tech Stack

- React (Hooks)
- JavaScript (ES6)
- CSS (separate stylesheets)
- Lodash (for debounce)
- Vite / Create React App

## Project Setup

```bash
npm install
npm run dev
