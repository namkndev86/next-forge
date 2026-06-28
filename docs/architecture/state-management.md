# State Management Strategy (Server vs Client State)

In enterprise applications, confusing server state (async remote data) with client state (transient UI toggles, active tabs) introduces unnecessary complexity. We enforce a strict separation of concerns.

## State Allocation Matrix

| State Type | Management Technology | Ownership & Lifetime |
| --- | --- | --- |
| **Server State** | TanStack Query (`@tanstack/react-query`) | Cached remote API data with automatic revalidation. |
| **Global Client State** | Zustand (`zustand`) | Application-wide transient UI state (sidebar, theme). |
| **Local Component State**| React `useState` / `useReducer` | Isolated component interactivity (input focus, open state). |
| **URL State** | Next.js `useSearchParams` / `useRouter` | Bookmarkable page state (search queries, filters). |
