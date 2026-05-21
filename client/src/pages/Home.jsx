import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex items-center justify-between py-8">
        <div>
          <h1 className="text-3xl font-bold">EduEnroll</h1>
          <p className="text-gray-500">Modern AI-powered course enrollment</p>
        </div>
        <div>
          <Link to="/courses" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Browse Courses</Link>
        </div>
      </header>
      <section className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">Welcome students</div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">AI Chatbot support</div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">Personalized recommendations</div>
      </section>
    </div>
  )
}
