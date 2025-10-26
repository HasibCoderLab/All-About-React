
import './App.css'
import ExploreDynamicData from './Components/ExploreDynamicData/ExploreDynamicData'
import Service from './Components/Service/Service'

function App() {

  return (
    // <Service></Service>
    <div>
      <ExploreDynamicData name='Mahim'  age='19'  profession=' Student'></ExploreDynamicData>
      <ExploreDynamicData name='Khalid' age='24' profession='Tourist'> </ExploreDynamicData>
      <ExploreDynamicData name='Rifat' age='16' profession='Writer'></ExploreDynamicData>
      <ExploreDynamicData name='Abbasi' age='20' profession='Developer'></ExploreDynamicData>
    </div>


  )
}

export default App
