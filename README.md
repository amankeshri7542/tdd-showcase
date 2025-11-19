TDD Showcase: Table-Driven Testing in Next.js

1. Overview & Purpose

This document defines the testing standards and architecture for the tdd-showcase project. It demonstrates a robust Table-Driven Development (TDD) pattern using Jest and React Testing Library.

The purpose of this repository is to serve as a reference implementation for separating test data (scenarios) from execution logic to ensure scalability.

Audience: Engineering Team, QA, and Maintainers.

2. Standards

This project enforces the following testing standards:

TDD Cycle: Developers must follow the Red-Green-Refactor cycle (write failing tests first).

Table-Driven Pattern: Tests must be defined as arrays of scenarios (testCases) rather than individual it() blocks.

Integration: API routes should be tested using NextRequest mocks to verify HTTP status codes.

Isolation: Logic unit tests must not depend on UI components.

3. Implementation Strategy

3.1 Logic Layer (Unit Tests)

Location: app/utils/discount.ts

Strategy: Business logic is validated against an array of user scenarios (Standard, Premium, Employee).

3.2 UI Layer (Component Tests)

Location: app/components/PriceTag.tsx

Strategy: Visual states (Red/Green text) are verified by injecting prop variations defined in a test case array.

3.3 API Layer (Integration Tests)

Location: app/api/hello/route.ts

Strategy: Iterates through HTTP status code scenarios (200 vs 400) defined in a config array.

4. Do's and Don'ts

Do's

Do define a testCases array for every test suite.

Do use descriptive id and scenario keys for debugging clarity.

Do use npm test to verify all suites pass before pushing.

Don'ts

Don't write repetitive manual it() blocks for similar test cases.

Don't mix logic testing inside UI component tests.

5. Getting Started

5.1 Installation

npm install


5.2 Running Tests

npm test


Expected Output:

PASS  __tests__/discount.test.ts
PASS  __tests__/PriceTag.test.tsx
PASS  __tests__/api.hello.test.ts
