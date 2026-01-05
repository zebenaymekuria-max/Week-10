import { render, screen } from "@testing-library/react"
import Login from "./Login"

test("shows welcome message", () => {
  render(<Login isLoggedIn={true} />)
  expect(screen.getByText("Welcome back!")).toBeInTheDocument();
})

test("shows login request", () => {
  render(<Login isLoggedIn={false} />)
  expect(screen.getByText("Please log in.")).toBeInTheDocument()
})
