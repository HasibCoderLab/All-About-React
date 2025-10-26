import React from 'react'

const Products = (props) => {
 console.log(props);
 
  
  return (
    <div className='bg-green-300 p-2.5'>
         <h1 className=' m-5 border py-3.5 border-amber-950'> Name : {props.product.name} </h1>
         <h1 className='mb-3'> Price : {props.product.price} </h1>
       <button onClick={props.alert}>Click me </button>
       
        </div>
  )
}

export default Products