# TimeLog — Employee Time & Attendance Tracker

A small, production-style employee time tracking app built as a portfolio
project. Employees can be managed (CRUD), and their working hours are logged
either via quick check-in/check-out or by adding entries manually with a
specific date and time range.

This is **not** a real-time tracker — time is recorded to the minute, and
there's no live clock or websocket. The focus of this project is clean
architecture and state management, not real-time infrastructure.

## Tech stack

- **Vue 3** (`<script setup>`, Composition API)
- **TypeScript** (strict mode)
- **Pinia** (state management)
- **Vuetify 3** (UI components)
- **Vue Router 4**
- **Vitest** + **@vue/test-utils** (unit testing)
- **ESLint** (flat config)
- Data layer: mocked, persisted to `localStorage` (see [Architecture](#architecture) below)

## Architecture

The most deliberate decision in this project is the **service layer
abstraction**. There is no real backend, but the codebase is structured as
if there were one, so swapping in a real API later requires changing exactly
one line.

## Getting started

```bash
yarn install
yarn dev
```

The app will be available at `http://localhost:3000`.

## Available scripts

| Command         | Description                                    |
|-----------------|-------------------------------------------------|
| `yarn dev`      | Start the development server                    |
| `yarn build`    | Type-check and build for production              |
| `yarn preview`  | Preview the production build locally             |
| `yarn lint`     | Run ESLint across the project                    |
| `yarn vitest run`           | Run the test suite once                |
| `yarn vitest run --coverage`| Run tests with a coverage report       |