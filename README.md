# TaskFlow

A modern, responsive task management app built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- Dashboard with animated stats, greeting hero, and an "up next" task list
- My Tasks, Completed, Important, Calendar, and Settings pages
- Add / edit / delete / complete tasks with a scale-and-fade modal
- Search, filter (priority/category), and sort
- Priority badges, category tags, and animated progress bars
- Light/dark mode toggle, persisted to local storage
- Responsive layout with a desktop sidebar and a mobile slide-out menu
- Skeleton loaders, empty states, stagger animations, ripple buttons, and a floating action button
- Tasks persist to local storage — no backend required

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   Reusable UI building blocks (Sidebar, Navbar, TaskCard, TaskModal, ...)
  pages/        Route-level views (Dashboard, MyTasks, Completed, Important, Calendar, Settings)
  hooks/        useLocalStorage, useCountUp
  context/      TaskContext (CRUD + filters), ThemeContext (light/dark)
  data/         Sample seed tasks for first run
  utils/        Formatting and styling helpers
```

## Tech stack

React 19 · Vite · Tailwind CSS v4 · Framer Motion · lucide-react · react-router-dom
