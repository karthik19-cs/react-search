import React from 'react'
import Home from './components/Home'
import Navbar from './components/Navbar'
import AddDoctor from './components/AddDoctor'
import Patients from './components/Patients'
 function App() {
  return (
    <div>
      <Navbar/><br/>
      {/* <AddDoctor/>
      <Home/> */}
      <Patients/>
    </div>
  )
}
export default App