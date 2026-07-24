import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Patients() {
    const [patientsList, setPatientsList] = useState([])
    //modified data
    const [searchTerm, setSearchTerm] = useState("")
    useEffect(() => {
        fetchPatients()
    }, [])
    async function fetchPatients() {
        await axios.get("https://doc-back1.onrender.com/patients")
            .then((res) => {
                console.log(res.data)
                setPatientsList(res.data)
            })
    }
    //modified data
    const filteredList = patientsList.filter((i) => {
        return i.name.toLowerCase().includes(searchTerm.toLowerCase())
    })
    console.log(filteredList)
    let dataList = searchTerm ? filteredList : patientsList
    return (
        <div>
            {/* input field block */}
            <div>
                <input
                    type="text"
                    placeholder="Enter a name to search"
                    onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            {/* search result block */}
            {
                searchTerm && filteredList.length == 0 ? (
                    <p>No Data</p>
                ) : (
                    <div>
                        {
                            dataList.map((i)=>(
                                <div key={i.id}>
                                    <p><b>Name</b>:{i.name}</p>
                                    <p>Age:{i.age}</p>
                                    <p>Weight:{i.weight}</p>
                                    <p>Gender:{i.gender}</p>
                                    <p>Disease:{i.disease}</p>
                                    <p>Doctor Name:{i.doctor.name}</p>
                                    <p>Specialization:{i.doctor.specialization}</p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
            {/* {
                patientsList.map((i)=>(
                    <div key={i.id}>
                        <p>Name:{i.name}</p>
                        <p>Age:{i.age}</p>
                        <p>Weight:{i.weight}</p>
                        <p>Gender:{i.gender}</p>
                        <p>Disease:{i.disease}</p>
                        <p>Doctor Name:{i.doctor.name}</p>
                        <p>Specialization:{i.doctor.specialization}</p>
                    </div>
                ))
            } */}
        </div>
    )
}
export default Patients