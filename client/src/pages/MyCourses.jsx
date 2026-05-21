import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function MyCourses(){
  const [courses, setCourses] = useState([])
  useEffect(()=>{ api.get('/courses').then(r=>setCourses(r.data)) }, [])
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">My Courses</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {courses.map(c => (
          <div key={c._id} className="p-4 bg-white rounded shadow">{c.title}</div>
        ))}
      </div>
    </div>
  )
}
