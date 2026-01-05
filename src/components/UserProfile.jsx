import React, { useEffect, useState } from "react"
import { fetchUser } from "../api/api"

export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetchUser(userId).then(data => setUser(data))
  }, [userId])

  if (!user) return <p>Loading...</p>

  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  )
}
