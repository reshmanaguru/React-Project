import { useState } from "react"
import Home from "./Home"
function Registration() {
  let [name,setName]=useState('')
  let [age,setAge]=useState('')
  let [gender,setGender]=useState('')
  let [specialization,setSpecialization]=useState('')
  let [salary,setSalary]=useState('')
  let [newdoctor,setNewDoctor]=useState(null)
  function handleform(e) {
    e.preventDefault()
    let formdetails={
      name,age,gender,specialization,salary,id:Date.now()
    }
    console.log(formdetails)
    setNewDoctor(formdetails)
  }
  return (
    <div>
      <form action="" className='form-container' onSubmit={handleform}>
        <h1>Add New Doctor</h1>
        <input onChange={(e)=>setName(e.target.value)} value={name} type="text" placeholder="Enter Doctor Name"/>
        <input onChange={(e)=>setAge(e.target.value)} value={age} type="text" placeholder="Enter Age"/>
        <select name="" id="" value={gender} onChange={(e)=>setGender(e.target.value)}>
          <option>Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
          </select>
          <input onChange={(e)=>setSpecialization(e.target.value)} value={specialization} type="text" placeholder="Enter Specialization"/>
          <input onChange={(e)=>setSalary(e.target.value)} value={salary} type="text" placeholder="Enter Salary"/>
          <button type='submit'>Add Doctor</button>
        </form>
          <Home newdoctor={newdoctor}/>
          </div>
          );
        }
export default Registration