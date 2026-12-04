# StudySpace - Database Design

## 1. Database Overview

StudySpace uses MySQL as its relational database management system.

The MVP database contains three primary business entities:

- Users
- Courses
- Tasks

Laravel may provide additional infrastructure tables depending on the application configuration.

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ COURSES : owns
    USERS ||--o{ TASKS : owns
    COURSES o|--o{ TASKS : contains

    USERS {
        bigint id PK
        varchar name
        varchar email UK
        timestamp email_verified_at
        varchar password
        varchar remember_token
        timestamp created_at
        timestamp updated_at
    }

    COURSES {
        bigint id PK
        bigint user_id FK
        varchar name
        varchar code
        varchar lecturer
        tinyint semester
        varchar color
        timestamp created_at
        timestamp updated_at
    }

    TASKS {
        bigint id PK
        bigint user_id FK
        bigint course_id FK
        varchar title
        text description
        datetime due_date
        varchar priority
        varchar status
        datetime completed_at
        timestamp created_at
        timestamp updated_at
    }
```

## 3. Data Dictionary

### 3.1 Users

Stores registered user accounts.

| Column            | Data Type       | Nullable | Constraint  |
| ----------------- | --------------- | -------- | ----------- |
| id                | BIGINT UNSIGNED | No       | Primary Key |
| name              | VARCHAR(255)    | No       |             |
| email             | VARCHAR(255)    | No       | Unique      |
| email_verified_at | TIMESTAMP       | Yes      |             |
| password          | VARCHAR(255)    | No       |             |
| remember_token    | VARCHAR(100)    | Yes      |             |
| created_at        | TIMESTAMP       | Yes      |             |
| updated_at        | TIMESTAMP       | Yes      |             |

### 3.2 Courses

Stores user-owned academic courses.

| Column     | Data Type        | Nullable | Constraint       |
| ---------- | ---------------- | -------- | ---------------- |
| id         | BIGINT UNSIGNED  | No       | Primary Key      |
| user_id    | BIGINT UNSIGNED  | No       | Foreign Key      |
| name       | VARCHAR(150)     | No       |                  |
| code       | VARCHAR(30)      | Yes      |                  |
| lecturer   | VARCHAR(150)     | Yes      |                  |
| semester   | TINYINT UNSIGNED | Yes      |                  |
| color      | VARCHAR(7)       | No       | Default: #6366F1 |
| created_at | TIMESTAMP        | Yes      |                  |
| updated_at | TIMESTAMP        | Yes      |                  |

### 3.3 Tasks

Stores academic and personal tasks.

| Column       | Data Type       | Nullable | Constraint      |
| ------------ | --------------- | -------- | --------------- |
| id           | BIGINT UNSIGNED | No       | Primary Key     |
| user_id      | BIGINT UNSIGNED | No       | Foreign Key     |
| course_id    | BIGINT UNSIGNED | Yes      | Foreign Key     |
| title        | VARCHAR(255)    | No       |                 |
| description  | TEXT            | Yes      |                 |
| due_date     | DATETIME        | Yes      |                 |
| priority     | VARCHAR(20)     | No       | Default: medium |
| status       | VARCHAR(20)     | No       | Default: todo   |
| completed_at | DATETIME        | Yes      |                 |
| created_at   | TIMESTAMP       | Yes      |                 |
| updated_at   | TIMESTAMP       | Yes      |                 |

## 4. Relationships

| Parent | Child  | Relationship         |
| ------ | ------ | -------------------- |
| User   | Course | One-to-Many          |
| User   | Task   | One-to-Many          |
| Course | Task   | Optional One-to-Many |

Each task may belong to zero or one course.

## 5. Eloquent Relationships

### User Model

- hasMany Courses
- hasMany Tasks

### Course Model

- belongsTo User
- hasMany Tasks

### Task Model

- belongsTo User
- belongsTo Course (optional)

## 6. Foreign Key Constraints

| Table   | Foreign Key | References | On Delete |
| ------- | ----------- | ---------- | --------- |
| courses | user_id     | users.id   | CASCADE   |
| tasks   | user_id     | users.id   | CASCADE   |
| tasks   | course_id   | courses.id | SET NULL  |

Deleting a course must not delete its associated tasks.

## 7. Task Status

| Value       | Display Label |
| ----------- | ------------- |
| todo        | To Do         |
| in_progress | In Progress   |
| completed   | Completed     |

Default status: todo.

## 8. Task Priority

| Value  | Display Label |
| ------ | ------------- |
| low    | Low           |
| medium | Medium        |
| high   | High          |

Default priority: medium.

## 9. Business Logic

### Task Completion

When a task becomes completed:

- Set its status to completed.
- Set completed_at to the current date and time.

When a completed task is reopened:

- Update its status.
- Set completed_at to NULL.

Editing an already completed task without changing its status must preserve the existing completion timestamp.

### Overdue Tasks

A task is overdue when:

- due_date is not NULL.
- due_date is earlier than the current date and time.
- status is not completed.

Overdue is a calculated condition, not a stored task status.

### Task Completion Rate

Completion Rate = (Completed Tasks / Total Tasks) x 100

If the user has no tasks, the completion rate is zero.

## 10. Data Ownership

Every course and task must belong to an authenticated user.

A task can only be associated with a course owned by the same user.

Foreign keys alone do not guarantee matching ownership between a task and its associated course.

This rule must be enforced through server-side validation and authorization.

## 11. Indexing Strategy

Initial indexes:

- users.email (unique)
- courses.user_id
- tasks.user_id
- tasks.course_id

Additional composite indexes:

- tasks (user_id, status)
- tasks (user_id, due_date)

Additional indexes will be evaluated based on actual query requirements.

## 12. Data Validation

### Courses

- Name is required.
- Code is optional.
- Lecturer is optional.
- Semester must be a positive integer within the accepted range.
- Color must use a valid hexadecimal color format.

### Tasks

- Title is required.
- Description is optional.
- Deadline is optional.
- Course is optional.
- Priority must match an allowed value.
- Status must match an allowed value.
- Associated courses must belong to the authenticated user.

## 13. Date and Time Strategy

Application dates and times will be stored consistently in UTC.

The user interface will display dates and deadlines using the user's local timezone.

## 14. Data Integrity and Security

- Use foreign key constraints.
- Use server-side request validation.
- Hash user passwords.
- Scope resource queries to their owners.
- Prevent unauthorized resource modification.
- Test foreign key deletion behavior.
- Never expose confidential account data.

## 15. Future Database Extensions

Future modules may introduce additional tables:

- schedules
- notes
- study_sessions
- goals
- habits
- notifications
- workspaces
- workspace_members

These tables are outside the current MVP scope.
