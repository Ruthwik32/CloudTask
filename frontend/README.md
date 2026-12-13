# CloudTask Frontend

React + Vite frontend for the CloudTask MERN task management system.
It talks to the existing backend in `../backend` — no backend changes needed.

## Prerequisites

- Node.js 18+ and npm
- The CloudTask backend running on `http://localhost:5000` (MongoDB connected)

## Setup

```bash
cd frontend
npm install
```

Create the environment file (defaults already point at the local backend):

```bash
# Windows (PowerShell / cmd)
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

`.env` contents:

```env
VITE_API_URL=http://localhost:5000/api
```

> Vite only exposes variables prefixed with `VITE_` to the browser.
> Restart `npm run dev` after changing `.env`.

## Run

```bash
npm run dev      # development server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## Project structure

```
frontend/
├── index.html                  # Vite entry page (#root)
├── vite.config.js
├── .env.example                # VITE_API_URL template
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Routes (/ , /create, /edit/:id)
    ├── services/
    │   └── api.js              # Axios instance + task API functions
    ├── pages/
    │   ├── Dashboard.jsx       # Summary cards, search, filters, table
    │   ├── TaskCreate.jsx      # Create task page
    │   └── TaskEdit.jsx        # Edit / delete task page
    ├── components/
    │   ├── layout/             # DashboardLayout, Sidebar, Header
    │   ├── tasks/              # TaskTable, StatCard
    │   ├── forms/              # TaskForm (shared create/edit form)
    │   └── common/             # Toast, ConfirmDialog
    └── styles/
        └── index.css           # All styling (responsive, accessible)
```

## Backend contract used

| Operation | Request | Success response |
|---|---|---|
| List tasks | `GET /api/tasks` | `{ success, count, data: Task[] }` |
| Get one | `GET /api/tasks/:id` | `{ success, data: Task }` |
| Create | `POST /api/tasks` | `201 { success, data: Task }` |
| Update | `PUT /api/tasks/:id` | `{ success, data: Task }` |
| Delete | `DELETE /api/tasks/:id` | `{ success, message }` |

Errors come back as `{ success: false, message }` and are shown as toasts.

Task fields: `_id`, `title` (required), `description` (optional),
`priority` (`low` | `medium` | `high`),
`status` (`pending` | `in-progress` | `completed`), `dueDate` (required date).

## Notes

- No authentication yet (by design, per assessment scope).
- Search filters by title when you press Enter / the Search button.
- Status & priority filters apply instantly; the summary cards always
  show counts for all tasks.
- Delete always asks for confirmation first.
