import React from 'react'
function DoctorCard(props) {
  return (
    <div className='card'>
      <h2 className='card-title'> 
        Specilization:{props.specialization} </h2>
      <p className='card-text'>Name:{props.name}</p>
       <p className='card-text'>Gender:{props.gender}</p>
    </div>
  )
}
export default DoctorCard