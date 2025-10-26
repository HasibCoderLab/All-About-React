
import { useEffect, useState } from 'react';
import './App.css'

function App() {

  const [price, setPrice] = useState(0);
  const UpdatePrice  = () =>{
  const newPrice = price  +1 ;
  setPrice(newPrice);
  }

  // useEffect( () =>{
  //   alert("Hi")
  // },[price] )

  useEffect(() => {
    alert("User  click a btn for update price")
  },[price])
  

  return (
    <div className=' bg-sky-400 p-12 rounded-2xl'>
      <h1 className='m-10'> Price  {price} </h1>
  
    <button onClick={UpdatePrice}> Click me </button>
    </div>
  )
}

export default App
