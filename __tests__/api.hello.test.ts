/**
 * @jest-environment node
 */
import { GET } from "@/app/api/hello/route";
import { NextRequest } from "next/server";

describe("API Route: /api/hello (Table Driven)", () => {
  // 1. The Table
  const testCases = [
    {
      id: "API_1",
      scenario: "Returns 400 if 'name' param is missing",
      url: "http://localhost:3000/api/hello", // No params
      expectedStatus: 400,
      expectedBody: { error: "Name is required" },
    },
    {
      id: "API_2",
      scenario: "Returns 200 and greeting if 'name' is provided",
      url: "http://localhost:3000/api/hello?name=Aman",
      expectedStatus: 200,
      expectedBody: { message: "Hello, Aman!" },
    },
  ];

  // The Loop
  testCases.forEach((tc) => {
    it(`${tc.id}: ${tc.scenario}`, async () => {
      const req = new NextRequest(tc.url);
      const res = await GET(req);
      const json = await res.json();

      expect(res.status).toBe(tc.expectedStatus);
      expect(json).toEqual(tc.expectedBody);
    });
  });
});