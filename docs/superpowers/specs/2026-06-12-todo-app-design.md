# Todo App Design — Java + React

**Date:** 2026-06-12
**Status:** Approved

## Overview

A simple todo list app for learning how Java (Spring Boot) and React connect via REST API. The goal is understanding the full-stack flow, not production readiness.

## Architecture

```
Browser (React, port 5173)
     ↕ HTTP JSON (fetch)
Spring Boot (port 8080)
     ↕ JPA / Hibernate
H2 In-Memory Database
```

React and Spring Boot run as separate processes. React calls Spring Boot over HTTP. Spring Boot persists data in H2 (resets on restart).

## Project Structure

```
todo-app/
  backend/
    src/main/java/com/example/todo/
      Todo.java               # Entity model: id, title, done
      TodoRepository.java     # JPA repository interface
      TodoService.java        # Business logic
      TodoController.java     # REST endpoints, CORS config
    src/main/resources/
      application.properties  # H2 config, JPA settings
  frontend/
    src/
      App.jsx                 # Root: state + API calls
      components/
        AddTodo.jsx           # Input + submit button
        TodoList.jsx          # Renders list of TodoItem
        TodoItem.jsx          # Checkbox + title + delete button
```

## Backend API

| Method   | URL                  | Request Body                | Response         | Status Codes      |
|----------|----------------------|-----------------------------|------------------|-------------------|
| GET      | /api/todos           | none                        | Array of Todo    | 200               |
| POST     | /api/todos           | `{ "title": "..." }`        | Created Todo     | 201               |
| PUT      | /api/todos/{id}      | none (server toggles done)  | Updated Todo     | 200, 404          |
| DELETE   | /api/todos/{id}      | none                        | no body          | 204, 404          |

### Todo Model

```json
{
  "id": 1,
  "title": "Buy groceries",
  "done": false
}
```

### POST Request Body

Only `title` is required. The `done` field defaults to `false` on the server. The client never sends `id` or `done` when creating.

```json
{ "title": "Buy groceries" }
```

### PUT Behavior

The client sends no request body. Spring Boot reads the current `done` value of the todo and flips it (`false` → `true`, `true` → `false`). Returns the updated Todo object.

### CORS Configuration

Spring Boot uses `@CrossOrigin` (or a global `CorsConfiguration` bean) to allow requests from `http://localhost:5173`. The allowed methods must explicitly include `GET`, `POST`, `PUT`, and `DELETE`, because PUT and DELETE trigger a browser preflight request and will fail without this.

## Frontend

State is managed in `App.jsx` with `useState`. On mount, `useEffect` fetches all todos from the API.

**State update strategy:** after each mutation (add, toggle, delete), the frontend updates local state directly using the API response — no full re-fetch. This means:
- Add: append the returned Todo object to the list
- Toggle: replace the matching item in the list with the returned updated Todo
- Delete: filter out the deleted item by id (no response body on 204)

No external state management library. Plain `fetch` API.

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Backend  | Java 17+, Spring Boot 3 |
| Database | H2 (in-memory)          |
| Frontend | React 18, Vite          |
| Build    | Maven (backend)         |

## Features

- View all todos
- Add a new todo (title only)
- Mark todo as done/undone (toggle via checkbox)
- Delete a todo

## Out of Scope

- User authentication
- Editing todo text
- Filtering by status
- Deadlines, priorities, categories
- Persistent database
