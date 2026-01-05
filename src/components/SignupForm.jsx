import React, { useState } from "react"

export default function SignupForm({ handleSubmit }) {
  const [email, setEmail] = useState("")

  const submit = (e) => {
    e.preventDefault()
    handleSubmit(email)
  }

  return (
    <form onSubmit={submit}>
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  )
}
