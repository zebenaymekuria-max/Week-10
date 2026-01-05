import { render, screen } from "@testing-library/react"
import UserProfile from "./UserProfile"
import { fetchUser } from "../api/api"

jest.mock("../api/api")

test("loading state", () => {
  fetchUser.mockImplementation(() => new Promise(() => {}))
  render(<UserProfile userId={1} />)
  expect(screen.getByText("Loading...")).toBeInTheDocument()
})

test("renders user data", async () => {
  fetchUser.mockImplementation(() =>
    Promise.resolve({ name: "Alice", email: "alice@example.com" })
  )

  render(<UserProfile userId={1} />)

  expect(await screen.findByText("Alice")).toBeInTheDocument()
})
