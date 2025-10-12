import React from 'react'
import Home from './Pages/Home'
import Product  from './components/Counter'
import { useContext } from 'react'
import { CounterCountex } from './contex/Counter'
function App() {

  const counterState =useContext(CounterCountex)
  console.log(counterState)
  return (
    <div>
      <h1> Counter value is {counterState.count}</h1>
      <p>My name is {counterState.name}</p>
     {/* <Home/> */}
     <Product/>
      
    </div>
  )
}

export default App
