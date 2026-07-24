import React from 'react'
import DoctorCard from './DoctorCard'
export default function Home() {
  return (
    <div>
      <h1>All Doctors(Home Page )</h1>
      <DoctorCard 
          name="Ram"
          specialization="cardio"
          gender="male"/>
         <DoctorCard 
          name="Krish"
          specialization="Eye Specialist"
          gender="female"/>
         <DoctorCard 
          name="Raju"
          specialization="kidney"
          gender="female"/>
    </div>
  )
}