import React from 'react'
import './Explore-Dynamic-Data.css'

const ExploreDynamicData = (props) => {
console.log(props.name);

  return (
    <div className='head' >
      <h2>Explore-Dynamic-Data</h2>
      <h3>Name : {props.name} </h3>
      <h3>Age : {props.age} </h3>
      <h3>Profession : {props.profession} </h3>
    </div>
  )
}

export default ExploreDynamicData