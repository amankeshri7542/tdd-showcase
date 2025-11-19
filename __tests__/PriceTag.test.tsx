import { render, screen } from "@testing-library/react";
import PriceTag from "@/app/components/PriceTag";
import "@testing-library/jest-dom";

describe("PriceTag Component (Table Driven)", () => {
  
  // The Table
  const uiCases = [
    {
      id: "UI_1",
      scenario: "Renders expensive items in red",
      props: { price: 200, currency: "$" },
      expectedText: "$200",
      expectedClass: "text-red-500",
    },
    {
      id: "UI_2",
      scenario: "Renders cheap items in green",
      props: { price: 20, currency: "$" },
      expectedText: "$20",
      expectedClass: "text-green-500",
    },
  ];

  // The Loop
  uiCases.forEach((tc) => {
    it(`${tc.id}: ${tc.scenario}`, () => {
      render(<PriceTag price={tc.props.price} currency={tc.props.currency} />);
      
      const element = screen.getByText(tc.expectedText);
      
      expect(element).toBeInTheDocument();
      expect(element).toHaveClass(tc.expectedClass);
    });
  });
});