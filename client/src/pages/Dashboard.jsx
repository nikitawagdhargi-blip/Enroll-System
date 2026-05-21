import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function Dashboard(){
  const { user } = useAuth()
  return (
    <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
      <aside className="md:col-span-1 bg-white p-4 rounded shadow">Welcome, <strong>{user?.name}</strong></aside>
      <section className="md:col-span-3 bg-white p-4 rounded shadow">Student dashboard content and progress</section>
    </div>
  )
}
