import { useEffect, useState } from 'react'
import './App.css'
import Products from './components/Products/Products'

function App() {
  // useState
  const [allData, setAllData] = useState([])
  // useEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setAllData(data))
  }, [])
  return (
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
      {
        allData.map(singleData => <Products
          singleData={singleData}
          key={singleData.id}
        ></Products>)
      }
    </div>
  )
}

export default App
