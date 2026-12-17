# Vantastic!

[¿Quieres leer este README en español?](./README.es.md)

Vantastic! is a React single-page app for browsing and booking vintage-style camper vans. You can explore the home page and fleet, filter vans by type, save favorites, view individual van details, and fill out a booking form.

The project is a React assignment for a master's program in Full Stack Development. It demonstrates frontend architecture, routing, state management, context, hooks, integration with a mock API, form validation, and responsive design.

Bookings are simulated in the browser. The app does not send or store booking details. Favorites stay in memory until you reload the page.

## Documentation

- [Development notes](./docs/dev-notes.md) cover the project architecture, data flow, and key decisions.
- [Requirements rationale](./docs/justificacion-requisitos.md) explains how the implementation meets the assignment requirements.
- [Improvements after review](./docs/cambios-despues-feedback.md) documents the changes made in response to instructor feedback, their goals and supporting evidence, and the test coverage added afterward.

## Quick Start

You'll need Node.js 22.12 or later and npm.

Install dependencies.

```bash
npm ci
```

Start the local development server.

```bash
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

Create a production build.

```bash
npm run build
```

Preview the production build.

```bash
npm run preview
```

Run the unit tests.

```bash
npm test
```

Run the tests in watch mode while developing.

```bash
npm run test:watch
```

## Stack

- React 19
- Vite 7
- Vitest 5, React Testing Library, and JSDOM
- React Router DOM 7
- React Hook Form
- MirageJS for the mock API
- Tailwind CSS 3 and CSS organized by app section
- Lucide React for icons

## Main Features

- Responsive home page with a hero, fleet preview, gallery, newsletter, About section, and testimonials.
- Van catalog with filters for van type and favorites, plus an option to clear all filters.
- Reusable van cards with a favorites button.
- Van details page with an image, description, price, type badge, specifications, ratings, and a booking form.
- Booking form with dedicated components, validation, a city list from the mock API, and an accessible confirmation dialog.
- Accessible loading indicators for the catalog, van details, and booking form city list.
- Global favorites state managed with the Context API.
- Route-based navigation and hash links to home page sections.
- A 404 page for unknown routes.

## Screenshots

| Section | Widescreen | Mobile |
| --- | --- | --- |
| Home | ![Home Widescreen Screenshot](./docs/shots/scsh-home-page-wide.png) | ![Home Mobile Screenshot](./docs/shots/scsh-home-page-mobile.png) |
| Vans | ![Vans Widescreen Screenshot](./docs/shots/scsh-vans-page-wide.png) | ![Vans Mobile Screenshot](./docs/shots/scsh-vans-page-mobile.png) |
| VanDetail | ![VanDetail Widescreen Screenshot](./docs/shots/scsh-vandetails-wide.png) | ![VanDetail Mobile Screenshot](./docs/shots/scsh-vandetails-mobile.png) |

## Project Structure

```text
public/
`-- images/       # Static assets available at /images/...

src/
|-- api/          # MirageJS mock data and endpoints
|-- components/   # Layout, Header, Footer, VanCard, BookingForm, Heart
|   `-- booking/  # Booking fields and confirmation dialog
|-- context/      # FavoritesContext and the useFavorites hook
|-- hooks/        # useFetch for API requests
|-- pages/        # Home, Vans, VanDetail, NotFound
|-- pages/sections/
|   |-- Home*     # Home page sections
|   |-- VanSpecs  # Reusable van specifications
|   `-- VanRatings
|-- styles/       # CSS organized by app section
|-- test/         # Shared test setup and utilities
|-- utils/        # Filters and small utilities
|-- App.jsx       # Routes
`-- main.jsx      # React entry point and global providers
```

## Key Files

- `src/main.jsx` mounts React, enables `BrowserRouter`, starts MirageJS, and wraps the app in the favorites provider.
- `src/App.jsx` defines the main routes and nested routes for the van details page.
- `src/api/server.js` creates the mock API for vans, specifications, ratings, and locations.
- `src/hooks/useFetch.jsx` handles data fetching, loading states, and errors in one place.
- `src/context/FavoritesContext.jsx` shares favorites across the catalog, van cards, and van details page.
- `src/pages/Vans.jsx` reads filters from the URL and displays the filtered catalog.
- `src/pages/VanDetail.jsx` displays the van details and connects the booking button to the form.
- `src/components/BookingForm.jsx` coordinates loading the city list, submitting the form, handling dependent dates, and showing the confirmation dialog.
- `src/components/booking/` contains separate components for contact fields, rental details, error messages, and confirmation, keeping validation rules close to each input.
- `src/test/` configures the test suite and provides a helper that renders components with the router and favorites provider.

## Project Checks

Run the following commands to verify the project.

```bash
npm test
npm run build
```
