import { renderHook, act } from "@testing-library/react"

import useToggle from "./useToggle"

test("initial false", () => {
  const { result } = renderHook(() => useToggle())
  expect(result.current[0]).toBe(false)
})

test("toggle true then false", () => {
  const { result } = renderHook(() => useToggle())

  act(() => result.current[1]())
  expect(result.current[0]).toBe(true)

  act(() => result.current[1]())
  expect(result.current[0]).toBe(false)
})
