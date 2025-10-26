import React from 'react'

const Service = () => {
    const count = (num) =>{
            
            console.log(num*2);
            
    }
  return (
    <div>
        <h1>Hello Wrold</h1>
        <button onClick={() => {count(5)}}> Count </button>
    </div>
  )
}

export default Service