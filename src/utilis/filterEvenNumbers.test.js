const filterEven = require("./filterEvenNumbers")

test("mixed numbers", () => {
  expect(filterEven([1,2,3,4])).toEqual([2,4])
})

test("only odd numbers", () => {
  expect(filterEven([1,3,5])).toEqual([])
})

test("only even numbers", () => {
  expect(filterEven([2,4,6])).toEqual([2,4,6])
})

test("empty array", () => {
  expect(filterEven([])).toEqual([])
})
