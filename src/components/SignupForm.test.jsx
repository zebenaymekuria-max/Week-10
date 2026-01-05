import { render, screen, fireEvent } from "@testing-library/react"
import SignupForm from "./SignupForm"

test("updates input", () => {
  render(<SignupForm handleSubmit={jest.fn()} />)
  
  const input = screen.getByPlaceholderText("Email")
  fireEvent.change(input, { target: { value: "test@gmail.com" } })

  expect(input.value).toBe("test@gmail.com")
})

test("form submission sends email", () => {
  const mockFn = jest.fn()
  render(<SignupForm handleSubmit={mockFn} />)

  fireEvent.change(screen.getByPlaceholderText("Email"), {
    target: { value: "hello@gmail.com" }
  })

  fireEvent.click(screen.getByText("Submit"))

  expect(mockFn).toHaveBeenCalledWith("hello@gmail.com")
})
