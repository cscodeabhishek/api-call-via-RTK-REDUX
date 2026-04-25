# API Calls with Redux Toolkit (RTK Query)

A modern frontend example showing how to handle API calls using **Redux Toolkit** and **RTK Query** in a clean, scalable, and production-friendly way.

This project demonstrates how to fetch and manage API data in a React application without relying on manual request handling patterns.

---

## Why This Project?

Most frontend applications need to fetch and manage API data.

A common approach is to use request libraries directly and manually handle:

- loading state
- error state
- caching
- retries
- stale data
- duplicate requests

That approach works, but in larger applications it often becomes harder to scale and maintain.

This project demonstrates a cleaner approach using **Redux Toolkit Query (RTK Query)** — a modern API layer built on top of Redux Toolkit that helps manage server state in a safer and more structured way.

---

## Why RTK Query Instead of Manual API Handling?

RTK Query provides a more structured and production-friendly way to manage API communication.

It gives you:

- built-in caching
- automatic request deduplication
- predictable state management
- centralized API handling
- loading and error state support
- scalable API architecture
- better maintainability in larger products

Instead of scattering request logic across components, RTK Query keeps API behavior centralized and easier to reason about.

---

## What This Project Demonstrates

This project shows how to:

- structure API logic using RTK Query
- create a centralized API layer
- fetch product data from a mock source
- render product lists
- fetch a single product by ID
- manage loading and UI state cleanly
- organize code using feature-first architecture

It is intentionally simple so the API flow is easy to understand and extend.

---

## Tech Stack

- Vite
- React
- TypeScript
- Redux Toolkit
- RTK Query
