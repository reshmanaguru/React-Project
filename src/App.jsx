import React from 'react'
import Navbar from './components/Navbar'
import './components/styles.css'
import Section from './components/Section'
import Doctorcard from './components/Doctorcard'
import Footer from './components/Footer'
import Registration from './components/Registration'
import Home from './components/Home'
//import{useState} from "react"
//import{useEffect} from "react"

function App() {
//let [count,setCount]=useState(0)
//let [othercount,setOtherCount]=useState(0)
//useEffect(()=>{
  //console.log('api call logic is running')
//})
  return (
    <div>
      {/*  
      {count}
      <button onClick={()=>setCount(count+1)}>click</button>
        {othercount}
      <button onClick={()=>setOtherCount(othercount+1)}>click o count</button>*/}
      <Navbar/>
      <Section/>
<div className='doctorcontainer'>
  <Doctorcard name='John' specialization='Heart Specialist' gender='male'/>
  <Doctorcard name='Madhu' specialization='Neuro Specialist' gender='female'/>
  <Doctorcard name='Satya' specialization='Bones Specialist' gender='male'/>
  <Doctorcard name='Jessy' specialization='Ortho Specialist' gender='female'/>
</div>
<Registration/>
<Footer/>
  </div>
  )
}

export default App
