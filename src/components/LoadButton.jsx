import React, { useState } from "react"

export default function LoadButton() {
  const [text, setText] = useState("Click to load.")

  const loadData = async () => {
    const res = await fetch("/username")
    const { username } = await res.json()
    setText(`Loaded: ${username}`)
  }

  return <button onClick={loadData}>{text}</button>
}
