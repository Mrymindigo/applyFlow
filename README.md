# ApplyFlow — Job Application Tracker

ApplyFlow is a bilingual job-search companion that helps people organize applications, keep track of interview dates, and reflect on what they learn throughout the job-search process.

The goal of the project is to turn a scattered job search into a clearer, more manageable workflow. Instead of keeping company names, application statuses, interview schedules, and personal notes in separate places, users can manage them from one lightweight dashboard.

> **Project note:** ApplyFlow is currently a client-side portfolio project. Its data is stored locally in the user's browser; it does not use a remote database or user authentication service.

## Why ApplyFlow?

A job search often involves applying to many companies at once. It can become difficult to remember:
- Which roles have already been applied for.
- Which stage each application has reached.
- When the next interview or follow-up is scheduled.
- What happened in previous interviews and what should be improved next time.

ApplyFlow was created to bring these tasks together in one simple interface, so users can focus more on preparing for opportunities and less on remembering details.

## Features

### Dashboard
- A quick overview of total applications, interviews, offers, and rejected applications.
- A chart showing the interview rate.
- A list of recent applications.
- An **Upcoming Interviews** panel showing the next scheduled interviews, including the company, role, date, time, and an optional meeting link.
- Loading and empty states so the dashboard remains understandable while local data is being loaded or when no interviews have been scheduled.

### Application tracking
- Add, view, edit, and delete job applications.
- Track application status: Applied, Interview, Offer, and Rejected.
- Save role details such as company, job title, work type, location, application date, source, salary, contact, follow-up date, job link, and notes where available in the form.
- Filter and sort applications.
- Search applications from the shared header search.
- Load sample data to explore the app without entering everything manually.

### Interview planning and reminders
- Save scheduled interviews as part of an application.
- View upcoming interviews on the dashboard.
- Use the header bell to open **in-app reminders** for interviews scheduled within the next seven days.
- The reminder count is calculated from upcoming interview records.
- Open the Calendar from the reminder panel to review the schedule.

**No browser notifications are requested or sent.** ApplyFlow does not ask for notification permission and does not use the browser Notification API or background push notifications. Reminders are displayed only while using the app.

### Interview experiences
- Write down notes and lessons learned from interviews.
- Add the company, job position, experience text, and a pastel card color.
- Edit or delete saved experiences.
- Keep experiences in a responsive card grid.

### Calendar
- Browse the calendar by month.
- View scheduled interview markers.
- Add a personal note to an individual day.
- Edit or delete daily notes.
- Display dates using the selected language's calendar conventions while storing dates in ISO format.

### Language support
- Persian (RTL) and English (LTR).
- All interface copy is managed through the dictionary files.
- Persian dates are displayed using the Jalali calendar; stored dates remain Gregorian ISO values.

### User experience
- Responsive layouts for desktop and mobile.
- Loading placeholders, empty states, route-level error handling, and a custom 404 page.
- A lightweight profile setup and settings experience.

## Tech stack

| Technology | Usage |
|---|---|
| [Next.js](https://nextjs.org/) 16 | React framework, App Router, layouts, routes, and error boundaries |
| [React](https://react.dev/) 19 | Component-based user interface |
| [TypeScript](https://www.typescriptlang.org/) | Static typing for application data and components |
| [Tailwind CSS](https://tailwindcss.com/) 4 | Responsive styling and design system |
| [React Icons](https://react-icons.github.io/react-icons/) | Interface icons |
| [Recharts](https://recharts.org/) | Dashboard statistics chart |
| [React Day Picker](https://daypicker.dev/) and Persian adapter | Calendar-related date selection support |
| Browser LocalStorage | Local persistence for applications, profile, calendar notes, and interview experiences |
| `next/font` | Optimized Inter, Plus Jakarta Sans, and Vazirmatn fonts |

## Getting started

### Requirements
- Node.js compatible with the installed Next.js version.
- npm.

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Create a production build

```bash
npm run build
npm run start
```

### Run lint checks

```bash
npm run lint
```

No environment variables are required for the current local-only version.

## How to use ApplyFlow

1. **Set up your profile.** Enter a display name and choose an avatar when prompted.
2. **Choose your language.** Switch between Persian and English using the language control in the sidebar.
3. **Add an application.** Open Applications and record the company, role, status, and any useful details.
4. **Schedule an interview.** Open an application and add an interview date and time. Add a meeting link or interview notes if needed.
5. **Check your dashboard.** Upcoming Interviews shows the next scheduled interviews. The bell in the header shows in-app reminders for interviews within the next seven days.
6. **Use the Calendar.** Select a date to review scheduled interviews or save a personal reminder note for that day.
7. **Record what you learn.** Open Interviews to save an experience note after each interview. Choose a card color and edit it later whenever needed.

## Data and privacy

The current version stores data in the browser's LocalStorage. This means:
- Data stays in the browser profile and device where it was entered.
- There is no account-based cloud sync or remote backup.
- Clearing browser site data can remove saved ApplyFlow data.
- Opening the app in another browser or on another device will not automatically transfer the data.
- The app can continue to work without a backend because its current data stores are client-side.

Do not use the current version as the only copy of important information. A future version could add authentication, a database, cloud sync, and export/import tools.

## Project structure

```text
src/
├── app/
│   ├── applications/       # Application tracking route
│   ├── calendar/           # Calendar route
│   ├── interviews/         # Interview experience notes route
│   ├── setting/            # Profile and app settings
│   ├── error.tsx           # Route-level error boundary
│   ├── global-error.tsx    # Root-level error boundary
│   ├── loading.tsx         # Route loading UI
│   ├── not-found.tsx       # Custom 404 page
│   └── page.tsx            # Dashboard
├── components/
│   ├── application/        # Application forms, rows, details, and status UI
│   ├── calendar/           # Calendar and daily note UI
│   ├── interviews/         # Interview experience cards and modal
│   ├── layout/             # Header, sidebar, and dashboard widgets
│   └── profile/            # Profile and avatar UI
├── context/                # Locale, search, and sidebar contexts
├── dictionary/             # Persian and English dictionaries and date formatting
├── hooks/                  # Reusable application, profile, and local-data hooks
├── modals/                 # Shared application modals
├── shared/                 # Shared UI components
├── storage/                # LocalStorage-backed stores
├── types/                  # TypeScript models and enums
├── utils/                  # Date, application, formatting, and ID helpers
└── validation/             # Data normalization and validation
```

## Current limitations

- Data is stored locally and is not synchronized between devices.
- In-app interview reminders are visible when the app is open; they are not scheduled operating-system notifications.
- There is no server-side user account, shared workspace, or cloud backup.
- The current reminder panel focuses on interviews in the next seven days.

## Possible future improvements

- Import and export application data.
- Optional cloud synchronization and authentication.
- More flexible reminder windows and follow-up reminders.
- Interview preparation checklists and reusable question notes.
- Dashboard filters and additional job-search analytics.
- Automated tests for storage, date handling, and application workflows.

## License

No license has been specified yet. Add a `LICENSE` file before distributing or reusing this project under an open-source license.
