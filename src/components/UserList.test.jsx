import { render, screen } from "@testing-library/react"
import UserList from "./UserList";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      {id: 1, username: "Alice"},
      {id: 2, username: "Bob"}
    ])
  })
)

test("renders usernames", async () => {
  render(<UserList />)

  expect(await screen.findByText("Alice")).toBeInTheDocument()
  expect(await screen.findByText("Bob")).toBeInTheDocument()
})
