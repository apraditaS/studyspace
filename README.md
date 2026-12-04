# StudySpace

> Your space. Your pace.

StudySpace is an all-in-one student productivity platform designed to help students organize academic tasks, manage schedules, track study progress, and build productive learning habits.

## Project Status

Currently in the planning and design phase.

## Objectives

- Build a modern student productivity platform.
- Improve full-stack development skills using Laravel and React.
- Implement secure and maintainable application architecture.
- Develop a professional portfolio project.

## Technology Stack

| Technology     | Version                |
| -------------- | ---------------------- |
| PHP            | 8.5.1                  |
| Laravel        | 13.45.0                |
| React          | 19.3.1                 |
| Inertia.js     | 3.11.0 (React adapter) |
| TypeScript     | 5.x                    |
| Tailwind CSS   | 4.3.5                  |
| Vite Plus      | 1.8.0                  |
| MySQL          | 8.0.30                 |
| Authentication | Laravel Fortify        |
| Testing        | Pest                   |
| Icons          | Lucide React           |
| Notifications  | Sonner                 |

## Installation

### Prerequisites

- PHP 8.5
- Composer
- Node.js 26
- npm
- MySQL 8
- Git
- PHP PDO MySQL extension
- PHP PDO SQLite extension for automated testing

### Getting Started

Clone the repository:

```bash
git clone https://github.com/apraditaS/studyspace.git
cd studyspace
```

Install dependencies:

```bash
composer install
npm ci
```

Create the environment configuration in PowerShell:

```powershell
Copy-Item .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

Create a MySQL database named `studyspace` and configure
the database credentials in the `.env` file.

Run database migrations:

```bash
php artisan migrate
```

Build frontend assets:

```bash
npm run build
```

Start the Laravel development server:

```bash
php artisan serve
```

In a separate terminal, start the frontend development server:

```bash
npm run dev
```

Open http://localhost:8000 in your browser.

## Testing

The application uses Pest for automated testing.

The testing environment uses an isolated SQLite in-memory
database to protect local development data.

Run the test suite:

```bash
php artisan test
```

Run TypeScript validation:

```bash
npm run types:check
```

Run frontend quality checks:

```bash
npm run check
```

Ensure the PHP `pdo_sqlite` extension is enabled
before running automated tests.

## Planned Features

### Phase 1 - Minimum Viable Product

- [ ] Landing page
- [ ] User authentication
- [ ] Dashboard
- [ ] Course management
- [ ] Task management
- [ ] Academic activity overview
- [ ] User profile

### Phase 2 - Academic Management

- [ ] Class schedules
- [ ] Academic calendar
- [ ] Lecture notes
- [ ] Activity checklists
- [ ] Search, filtering, and sorting
- [ ] Deadline reminders

### Phase 3 - Productivity Tools

- [ ] Pomodoro timer
- [ ] Study session tracker
- [ ] Daily and weekly goals
- [ ] Habit tracker
- [ ] Productivity statistics

### Phase 4 - Advanced Features

- [ ] Group workspaces
- [ ] Task collaboration
- [ ] Note sharing
- [ ] Notifications
- [ ] Report export
- [ ] Dark mode

### Phase 5 - Future Development

- [ ] AI study assistant
- [ ] External calendar integration
- [ ] Progressive Web App

## Architecture

StudySpace follows a modern monolithic architecture using Laravel, React, and Inertia.js within a single application.

The application uses session-based authentication, user-based resource ownership, and a relational MySQL database.

## System Documentation

| Document                                    | Description                                       |
| ------------------------------------------- | ------------------------------------------------- |
| [System Requirements](docs/requirements.md) | Functional and non-functional requirements        |
| [System Architecture](docs/architecture.md) | Application architecture and technical design     |
| [Database Design](docs/database-design.md)  | ERD, data dictionary, and database relationships  |
| [Project Status](PROJECT_STATUS.md)         | Development progress and milestone tracking       |
| [Design System](docs/design-system.md)      | Visual identity, design tokens, and UI components |
| [UI/UX Design](docs/ui-ux-design.md)        | Page layouts and user experience guidelines       |

## Installation

Installation instructions will be available after the application setup milestone.

## Development Progress

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for detailed development progress.

## License

To be determined.
