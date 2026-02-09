# StreakUp: Habit tracking with community accountability

## Assignment:

How might we keep habit tracking simple and motivating without adding friction to daily life?

Develop a web app that allows users to define daily or weekly habits (e.g., exercise, water intake, reading) and log their progress. The app should visualize streaks, progress charts, and personal achievements. A motivational layer can include group challenges with leaderboards, encouraging accountability through friendly competition. Mock users can simulate group participation.

Expected target users: Students trying to improve study/work routines, young professionals building healthy habits, fitness enthusiasts.

UX challenges: Keep daily logging simple and rewarding, design streaks and charts that motivate without discouraging, balance between individual and group views.

Tech challenges: CRUD for habits and logs, streak and progress calculations, visualization dashboards, and a basic leaderboard or group challenge mechanism.

## Tech overview

- Frontend: React + TypeScript, bundled with Vite
- UI: Material UI (MUI) with custom light/dark theme and responsive layout
- State & data: TanStack React Query over localStorage (mocked backend)
- Routing: React Router
- Internationalization: react-i18next (English copy, public/locales/sk)
- Project structure: main app lives in the app/ subfolder

## How to run
All commands are executed from the app directory:

Install dependencies
- cd app
- npm install

Start the dev server
- npm start
- App runs on the Vite dev port (usually http://localhost:5173/)

Optional scripts
- Lint: npm run lint
- Format: npm run format
- Production build: npm run build

## Changes after user testing
Based on several usability sessions, we iterated on the app in these areas:

Navigation & information hierarchy

Removed the standalone “Progress” tab and focused the top navigation on Habits and Challenges.
Moved progress information into a per-habit detail view that opens directly from each habit card (calendar modal), instead of a separate, chart-heavy page.
Habit cards & logging

Simplified the habit card layout: one primary “Mark as done” action, compact streak stats and a small 7‑day strip instead of large global graphs.
Added the ability to log also previous days in the current week and made these changes visible in the monthly calendar.
Added search and filter controls above the habit list so users don’t have to scroll through many habits.
Habit detail & safety

Implemented a per-habit calendar modal that shows completed days across months and serves as a clear “detail view” for a single habit.
Added an edit habit modal so existing habits can be updated without recreating them.
Added a confirmation dialog before deleting a habit to prevent accidental removals.
Tuned colors and theming (including dark mode) to reduce visual noise and improve overall readability.
Challenges & social features

Reworked the Challenges page with search/filter controls for easier discovery.
Added the option to join a challenge via invite link to better support smaller, invite-only groups instead of only large public leaderboards.

## Current functionality

### Implemented workflows

- Create a new habit from the main screen (via "New Habit" button).
- See the new habit at the top of the habit list.
- Log completion for today directly from the habit card ("Mark as done" button).
- Log previous days in the current week via the 7-day strip on each habit card.
- Open a per-habit monthly calendar to see completed days across months.
- Edit an existing habit via an edit modal.
- Delete a habit with a confirmation dialog.
- Filter and search habits on the main page.
- Browse challenges, create new challenges, join/leave existing ones.
- Join a challenge via invite link (which can also create a related habit).

### Planned but not yet implemented

- More advanced progress/analytics views beyond the per-habit calendar.
- Direct invitations/QR-code sharing for existing invite-only challenges from the UI.
- Notification/reminder system for habits (currently only conceptual).

### Out of scope for this project

- Real backend and authentication (the app uses localStorage and a mocked user).
- Complex settings pages (advanced profile settings, detailed notification preferences, etc.).

## Test data

On first run, the app seeds several mock entities into localStorage:

- **Habits** – defined in `app/src/context/habit/mocks.ts`, showcasing different streaks, colours and histories.
- **Challenges** – defined in `app/src/context/challenge/mocks.ts`, used on the Challenges page (including joinable examples).
- **Achievements** – defined in `app/src/context/achievement/mocks.ts`, used to trigger the unlock modal.
- **User** – a single mocked user stored in the auth context; no login flow is required.

All data is stored locally in the browser using `localStorage`. To reset the state to the default mock data, you can clear the browser storage for this site and refresh the page.
