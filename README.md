

# Assignment 2 – Contacts API

## Student Information

- **Name:** Kamila Ahmadzada
- **Group:** SE-2530
- **Variant:** 8
- **Resource:** Contacts

## Project Description

This project is a Contacts API built using Express 5 and Node.js. It is a continuation of Assignment 1. The API allows users to create, read, update, replace, and delete contacts.

## Installation and Running

1. Open the project folder in the terminal.
2. Install the dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

4. Open the API at:

`http://localhost:3000`

For development mode, run:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/api/contacts` | Get all contacts |
| GET | `/api/contacts?group=family` | Filter contacts by group |
| GET | `/api/contacts/:id` | Get one contact |
| POST | `/api/contacts` | Create a contact |
| PUT | `/api/contacts/:id` | Replace a contact |
| PATCH | `/api/contacts/:id` | Update selected fields |
| DELETE | `/api/contacts/:id` | Delete a contact |

## Project Architecture

The project uses the MVC architecture.

- **Models:** Manage contact data, validation, and JSON file operations.
- **Controllers:** Handle requests and responses.
- **Routes:** Connect API endpoints to controllers and middleware.
- **Middleware:** Handle request IDs, logging, validation, errors, and unknown routes.

## What Express Replaces from Assignment 1

1. Express routing replaces manual URL and HTTP method checking.
2. `express.json()` replaces manual request body parsing.
3. Express middleware replaces manually repeated request processing.
4. Centralized error handling makes error responses easier to manage.

## Testing

The Postman collection is located in the `postman` folder. It contains requests for the main API endpoints and error cases, including invalid JSON, validation errors, 404 Not Found, and 405 Method Not Allowed.

## AI Usage Statement

AI tools were used for learning support, understanding Express and MVC architecture, debugging, and improving project documentation. The project was tested using Postman.

