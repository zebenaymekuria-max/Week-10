import { render, screen, fireEvent } from "@testing-library/react"
import Counter from "./Counter"

test("initial value is 0", () => {
  render(<Counter />)
  expect(screen.getByTestId("count").textContent).toBe("0")
})

test("increments by 5", () => {
  render(<Counter />)
  fireEvent.click(screen.getByText("Increment"))
  expect(screen.getByTestId("count").textContent).toBe("5")
})
