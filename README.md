# Track B — TaskTide

TaskTide is a React and TypeScript task tracker for Growfin Mini Project 3.

## Run locally

```sh
npm install
npm run dev
```

Sign in through TaskTide with a GoREST v3 token. The Tasks screen supports shareable filters, cursor pagination, and task creation from a modal. Open a task to edit it, or use the row actions to edit or delete it.

## Check the production build

```sh
npm run lint
npm run build
npm run preview
```

Use the preview to check a direct task-detail refresh, the light/dark preference across a reload, and the Tasks layout at desktop and 375 px widths.

### Route chunks from the local build

| Page | File in `dist/assets/` | Minified bytes |
| --- | --- | --- |
| Tasks | `dist/assets/TasksPage-V7aDjbdq.js` | 42,641 |
| Task detail | `dist/assets/TaskDetailPage-C-bDm9Zh.js` | 5,405 |

These are the route entry chunks. Vite may also load shared assets for a route.

<!-- Review notes to complete in your own words: explain why React Query Devtools is a dev dependency, what dist/index.html contains, and how the browser loads the Tasks route. Add a screenshot from the local UI review. -->

See [REPORT.md](REPORT.md) for the project plan and session log.
