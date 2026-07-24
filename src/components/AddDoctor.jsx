import React,{useState} from 'react'
import axios from 'axios'
export default function AddDoctor() {
    const [name,setName]=useState("")
    const [gender,setGender]=useState("")
    const [specialization,setSpecialization]=useState("")
    const [salary,setSalary]=useState()
    const [age,setAge]=useState()
    function handleSubmit(){
        let newDoctor={
            name,gender,specialization,salary,age
        }
        console.log("New Doctor",newDoctor)
        axios.post("https://doc-back1.onrender.com/doctors",newDoctor)
            .then((res)=>{
                console.log("Response from Backend:",res)
            })
        //console.log(name,gender,specialization,salary,age)
        setName("")
        setGender("")
        setSpecialization("")
        setSalary("")
        setAge("")
    }

  return (
    <div className='container'>
        <input 
        type="text" 
        value={name}
        placeholder='Enter doctor name'
        onChange={(e)=>setName(e.target.value)} /> <br />

        <input 
           type="text" 
           value={gender}
           placeholder="Enter doctor's gender"
           onChange={(e)=>setGender(e.target.value)} /> <br />

        <input 
           type="text" 
           value={specialization}
           placeholder="Enter Specilization"
           onChange={(e)=>setSpecialization(e.target.value)} /> <br />

        <input 
           type="number" 
           value={salary}
           placeholder="Enter Salary"
           onChange={(e)=>setSalary(e.target.value)} />  <br />
 
        <input 
           type="number" 
           value={age}
           placeholder="Enter doctors age"
           onChange={(e)=>setAge(e.target.value)} />
        <br/>

        <button onClick={handleSubmit}>Submit</button>  <br />
      
    </div>
  )
}