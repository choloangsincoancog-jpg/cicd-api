const { calculateDiscount } = require("../src/utils/calculator");

describe("Unit Tests: Discount Calculation", () => {
  test("calculates 20% discount properly", () => {
    expect(calculateDiscount(100, 20)).toBe(80);
  });

  test("throws error on invalid discount percentage", () => {
    expect(() => calculateDiscount(100, 150)).toThrow("Invalid price or discount percentage");
  });
});