import { useState } from 'react'
import './App.css'

function App() {

  const [price, setPrice] = useState(0);

  const IncreaseHandle = () => {
    const newPrice = price + 1;
    setPrice(newPrice);
  }

  const DecreaseHadle = ()  =>{
    const newPrice = price -1;
    setPrice(newPrice)
  }
  return (
    <div>
      <h1>price  :{price} </h1>
      <button className='m-5' onClick={IncreaseHandle}> Increase</button>
      <button onClick={DecreaseHadle}>Decrease</button>
      <h3 className='font-bold '>Price  : {price} </h3>
      <p>Price : {price} </p>
    </div>
  )
}

export default App
