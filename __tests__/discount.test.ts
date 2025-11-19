import { calculateDiscount } from "@/app/utils/discount";

// THE TABLE DRIVEN APPROACH 
describe("Discount Logic (Table Driven)", () => {
  
  // 1. Define the Table (The Array)
  const testCases = [
    {
      id: "TC_1",
      scenario: "Standard user gets no discount",
      userType: "standard",
      price: 100,
      expected: 100,
    },
    {
      id: "TC_2",
      scenario: "Premium user gets 10% off",
      userType: "premium",
      price: 100,
      expected: 90, 
    },
    {
      id: "TC_3",
      scenario: "Employee gets 20% off",
      userType: "employee",
      price: 50,
      expected: 40, 
    },
  ];

  // 2. The Loop (The Execution)
  testCases.forEach((tc) => {
    it(`${tc.id}: Should return ${tc.expected} when ${tc.scenario}`, () => {
      const result = calculateDiscount(tc.price, tc.userType);
      expect(result).toBe(tc.expected);
    });
  });
});