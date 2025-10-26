
import './App.css'
import Cities from './components/Cities/Cities';
import Products from './components/Products/Products';



function App() {
  // const products = {
  //   name: 'M3 Pro',
  //   price: 124500
  // }
  
  const products  = [
    {name : 'Nokia'  ,  price : 1200},
    {name : 'samsung s24 ultra'  ,  price : 20400},
    {name : 'Itel x32'  ,  price : 1530}
  ];
   const forAlt =() =>{
    alert("You clicked")
  }

  
  return (
    <div>
    
 {
  products.map( product => <Products
  product = {product}
   alert =  {forAlt}
  ></Products>)
 }
      
    </div>
  )
}

export default App
