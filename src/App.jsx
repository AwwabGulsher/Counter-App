import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [count, setCount] = useState(0)

const inFn=()=>{
    setCount(count + 1) 
     
    
}
  const disFn=()=>{
    setCount(count - 1)
       
  }
  return (
    <>
     <h1 className='text-4xl text-orange-400 mt-3 '>Counter App</h1>
     <div className='bg-orange-300 h-[400px] w-[300px] p-3 rounded mt-10 '>
          <div className='mt-20 text-4xl font-bold text-white text-center font-cursive'>
           <h2>Count is <br /> {count}</h2>
          </div>

           <div className='flex justify-evenly mt-30'>
            <button onClick={disFn} className='bg-red-700 p-2 text-white rounded text-2xl'>Discrement</button>
            <button onClick={inFn} className='bg-green-800 p-2 text-white rounded  text-2xl'>Increment</button>
           </div>
     </div>

    </>
  )
}

export default App
