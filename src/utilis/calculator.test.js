const { add, subtract, multiply, divide } = require("./calculator")

test("adds two numbers", () => {
  expect(add(2, 3)).toBe(5);
})

test("subtracts numbers", () => {
  expect(subtract(7, 2)).toBe(5)
})

test("multiplies numbers", () => {
  expect(multiply(3, 4)).toBe(12)
})

test("divides numbers", () => {
  expect(divide(10, 2)).toBe(5)
})

test("division by zero throws error", () => {
  expect(() => divide(5, 0)).toThrow("Cannot divide by zero")
})
