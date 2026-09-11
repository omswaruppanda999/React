import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15)

  //let counter = 15

  const addValue = () => {
    if(counter <= 19){
      setCounter(counter + 1)
      if (counter === 19){
        alert(`counter will not increase more than 20`)
      }
      // console.log("counter will not increase more than 20")
    }
    // console.log("value added", Math.random());
    console.log("clicked", counter)
    //counter = counter + 1
    // setCounter(counter)
    
  }

  const removeValue = () => {
    if(counter > 0){
      setCounter(counter - 1)
      // console.log("counter will not decrease less than 0")
    }
  }


  return (
    <>
    <h1>Chai aur react</h1>
    <h2>Counter value : {counter}</h2>

    <button
    onClick = {addValue}
    >Add value {counter}</button>
    <br />
    <button
    onClick = {removeValue}
    >Remove value {counter}</button>
    <p>footer: {counter}</p>
    </>
   )
}

export default App

// setCounter(prevCoumter => prevCounter + 1) 
// setCounter(prevCoumter => prevCounter + 1) 
// setCounter(prevCoumter => prevCounter + 1) 
// setCounter(prevCoumter => prevCounter + 1) 
