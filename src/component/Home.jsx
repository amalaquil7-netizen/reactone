import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function Home()
 {
    const[data,setData]=useState([])
    const fetchData=async()=>{
        const result=await fetch('/restaurent.json')
    const data=await result.json()
console.log(data) 
setData(data.restaurants)

}
useEffect(()=>{
    fetchData()},[])
  return (
    <div>
        <Row>
            {data.map(item=>(
                <Col>
                <Link to={`/view/${item.id}`} style={{textDecorationLine:'none'}}>
                
         <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={item.photograph} />
      <Card.Body>
        <Card.Title><h3>{item.name}</h3></Card.Title>
        <Card.Text>
            {item.address}
        </Card.Text>
       
      </Card.Body>
    </Card>

    </Link>
    </Col>))}
    </Row>      
    </div>
  )
}

export default Home
