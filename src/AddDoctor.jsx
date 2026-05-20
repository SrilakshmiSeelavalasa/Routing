import React from 'react'
import { useState } from 'react'
import axios from 'axios'

export default function AddDoctor() {
    const [name,setName]=useState("")
    const [gender,setGender]=useState("")
    const [age,setAge]=useState("")
    const [specialization,setSpecialization]=useState("")
    const [salary,setSalary]=useState("")


    function handleSubmit(e){
        e.preventDefault()

        const newDoctor={
            name,
            gender,
            age,
            specialization,
            salary 

        }
        axios.post("https://doc-back.onrender.com/doctors",newDoctor)
        .then(()=>{
            alert("Posted Successfully")
        })

    }
  return (
    <div>
        Register Here
        <form action="" onSubmit={handleSubmit}>
            <input type="text"
            value={name}
            placeholder="Enter doctor name"
            onChange={(e)=>setName(e.target.value)}
            />
            <br></br>
            <input type="text"
            placeholder="Enter doctor gender"
            value={gender}
            onChange={(e)=>setGender(e.target.value)}
            />
            <br></br>
            <input type="text"
            value={age}
            placeholder="Enter doctor age"
            onChange={(e)=>setAge(e.target.value)}
            />
            <br></br>
            <input type="text"
            value={specialization}
            placeholder="Enter doctor specialization"
            onChange={(e)=>setSpecialization(e.target.value)}
            />
            <br></br>
            <input type="text"
            value={salary}
            placeholder="Enter doctor salary"
            onChange={(e)=>setSalary(e.target.value)}
            />
            <br></br>
        <button>Add Doctor</button>
      </form>
    </div>
  )
}
