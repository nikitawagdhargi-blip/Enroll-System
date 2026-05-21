import React from 'react'
import { Link } from 'react-router-dom'

export default function CourseCard({ course }){
  return (
    <div className="bg-white rounded shadow hover:shadow-lg overflow-hidden">
      <div className="h-40 bg-gray-100 flex items-center justify-center">Thumbnail</div>
      <div className="p-4">
        <h3 className="font-semibold">{course.title}</h3>
        <p className="text-sm text-gray-500">{course.instructor}</p>
        <p className="mt-2 text-sm text-gray-700">{course.description?.slice(0,100)}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-gray-500">{course.duration}</span>
          <Link to={`/courses/${course._id}`} className="text-indigo-600">View</Link>
        </div>
      </div>
    </div>
  )
}
