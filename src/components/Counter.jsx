import React, { useState } from "react"

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <>
      <p data-testid="count">{count}</p>
      <button onClick={() => setCount(count + 5)}>Increment</button>
    </>
  )
}
export default Counter;
