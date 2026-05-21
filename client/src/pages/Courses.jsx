import React, { useEffect, useState } from 'react'
import api from '../services/api'
import CourseCard from '../components/CourseCard'

export default function Courses(){
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')

  useEffect(()=>{ fetchCourses() }, [])

  const fetchCourses = async () => {
    const res = await api.get('/courses')
    setCourses(res.data)
  }

  const submitSearch = async (e) => {
    e.preventDefault();
    const res = await api.get('/courses', { params: { search } })
    setCourses(res.data)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <form onSubmit={submitSearch} className="mb-4 flex gap-2">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search courses" className="flex-1 p-2 border rounded" />
        <button className="bg-indigo-600 text-white px-4 rounded">Search</button>
      </form>
      <div className="grid md:grid-cols-3 gap-6">
        {courses.map(c => <CourseCard key={c._id} course={c} />)}
      </div>
    </div>
  )
}
