TDD Showcase: Table-Driven Testing in Next.js

1. Overview & Scope

This project demonstrates a robust testing architecture for Next.js applications using Jest and React Testing Library.

The primary objective is to showcase Table-Driven Development (TDD), separating test data (scenarios) from test execution logic to ensure scalability and maintainability.

Audience: Engineering Team, QA, and Maintainers.

2. Tech Stack

Framework: Next.js 14 (App Router)

Language: TypeScript

Testing: Jest, React Testing Library, ts-node

Pattern: Table-Driven TDD (Arrays/Loops over manual blocks)

3. TDD Implementation Strategy

We adhere to the Red-Green-Refactor cycle using a strict Table-Driven approach.

3.1 Logic Layer (Unit Tests)

Location: app/utils/discount.ts

Strategy: Business logic is validated against an array of user scenarios (Standard, Premium, Employee).

3.2 UI Layer (Component Tests)

Location: app/components/PriceTag.tsx

Strategy: Visual states (Red/Green text) are verified by injecting prop variations defined in a test case array.

3.3 API Layer (Integration Tests)

Location: app/api/hello/route.ts

Strategy: NextRequest mocking is used to iterate through HTTP status code scenarios (200 vs 400) defined in a config array.

4. Getting Started

4.1 Installation

npm install


4.2 Running Tests

Run the full test suite:

npm test


Expected Output:

PASS  __tests__/discount.test.ts
PASS  __tests__/PriceTag.test.tsx
PASS  __tests__/api.hello.test.ts


5. Standards Compliance

This project follows Qotbit's engineering standards:

Strict TDD: Tests defined before implementation.

Scalable Tests: No repetitive it() blocks; loops are used.

Type Safety: Full TypeScript support for all tests.