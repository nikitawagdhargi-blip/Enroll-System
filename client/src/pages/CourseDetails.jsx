import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function CourseDetails(){
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const { user } = useAuth()

  useEffect(()=>{ api.get(`/courses/${id}`).then(r=>setCourse(r.data)) }, [id])

  const enroll = async () => {
    await api.post(`/courses/${id}/enroll`)
    alert('Enrolled')
  }

  if (!course) return <div>Loading...</div>
  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold">{course.title}</h2>
      <p className="text-sm text-gray-500">{course.instructor} • {course.duration}</p>
      <p className="mt-4">{course.description}</p>
      <div className="mt-6">
        {user ? <button onClick={enroll} className="bg-indigo-600 text-white px-4 py-2 rounded">Enroll</button> : <p>Please login to enroll</p>}
      </div>
    </div>
  )
}
