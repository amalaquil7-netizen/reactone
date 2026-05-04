import React, { use, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function View() {
  const params=useParams()
  console.log(params.id)
  const[data,setData]=useState([])
  const FetchData=async()=>{
    const result=await fetch('/restaurent.json')
    const data=await result.json()
    setData(data.restaurants)
  }
  useEffect(()=>{FetchData()},[])
const checkId=data.find(item=>item.id==params.id)
console.log(checkId,'llllll')
  return (
    <div>
      {checkId?(
        <div>
        <h1>{checkId.name}</h1>
        
        <img variant="top" src={checkId.photograph} style={{width:'200PX',height:'300px'}}/>
<strong><h1>Cuisine type:{checkId.cuisine_type} </h1></strong>


</div>
      ):'loading'}
      
    </div>
  )
}

export default View
