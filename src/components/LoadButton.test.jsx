import { render, screen, fireEvent } from "@testing-library/react"
import LoadButton from "./LoadButton"

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ username: "Alice" })
  })
)

test("shows initial text", () => {
  render(<LoadButton />)
  expect(screen.getByText("Click to load.")).toBeInTheDocument()
})

test("loads username on click", async () => {
  render(<LoadButton />)

  fireEvent.click(screen.getByText("Click to load."))

  expect(await screen.findByText("Loaded: Alice")).toBeInTheDocument()
})
