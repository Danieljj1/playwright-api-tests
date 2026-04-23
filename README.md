# Playwright API Test Suite

API test suite built with Playwright's request context, targeting the JSONPlaceholder REST API. Covers all core HTTP methods, response validation, schema checks, and negative testing.

---

## What It Tests

| Method | Endpoint         | Description                                         |
| ------ | ---------------- | --------------------------------------------------- |
| GET    | /posts           | Returns all posts, validates array response         |
| GET    | /posts/1         | Returns a single post, validates response schema    |
| POST   | /posts           | Creates a new post, validates 201 and response body |
| PUT    | /posts/1         | Updates an existing post, validates updated fields  |
| DELETE | /posts/1         | Deletes a post, validates 200 response              |
| GET    | /posts/99999     | Non-existent resource, expects 404                  |
| GET    | /invalidendpoint | Invalid endpoint, expects 404                       |

---

## Tech Stack

- **Playwright** - API request context and test runner
- **TypeScript** - Type-safe test authoring
- **JSONPlaceholder** - Free public REST API used as the test target

---

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright:

```bash
npx playwright install
```

---

## Running the Tests

Run all tests:

```bash
npx playwright test
```

Run with verbose output:

```bash
npx playwright test --reporter=list
```

---

## Project Structure

```
playwright-api-tests/
├── tests/
│   └── api.spec.ts       # All API test cases
├── playwright.config.ts  # Playwright configuration
├── package.json
└── README.md
```

---

## Key Concepts Demonstrated

- HTTP method coverage: GET, POST, PUT, DELETE
- Status code assertions
- Response body and schema validation
- Negative testing for invalid resources and endpoints
- Reusable base URL configuration via playwright.config.ts
