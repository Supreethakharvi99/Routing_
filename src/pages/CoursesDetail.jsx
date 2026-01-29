import React from 'react'
import { useParams } from 'react-router-dom'

const CoursesDetail = () => {
   const param =  useParams();
   
  return (
    <div>
        <h1> {param.id} Course Detail Page</h1>
    </div>
  )
}

export default CoursesDetail