import { render, screen } from "@testing-library/react"
import Notification from "./Notification"

test("displays message", () => {
  render(<Notification message="Hello!" />)
  expect(screen.getByText("Hello!")).toBeInTheDocument()
})

test("displays default", () => {
  render(<Notification />)
  expect(screen.getByText("No notifications.")).toBeInTheDocument()
})
