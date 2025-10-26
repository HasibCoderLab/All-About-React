import React from 'react'

const Products = ({singleData}) => {
   const {id,name,phone,website,email} = singleData ;
    
  return (
    <div className=' border-1 border-sky-200 rounded-2xl  p-4'>
        <small className='bg-red-300 m-10 p-7 rounded-b'> ID : {id} </small>
        <h2 className='bg-indigo-300 m-10 p-7 rounded-2xl'> Name : {name} </h2>
        <h4 className='bg-sky-500 m-10 p-7 rounded-2xl'> Phone : {phone} </h4>
        <h2 className='bg-blue-400 m-10 p-7 rounded-2xl'> Website : {website} </h2>
        {/* <h1 className='bg-indigo-600'> Name : {name} </h1> */}
    </div>
  )
}

export default Products