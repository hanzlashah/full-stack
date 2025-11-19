import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [message, setMessage] = useState(0)
  useEffect(()=>{
    fetch(" http://localhost:4000/api/message")
    .then((res)=>res.json())
    .then((data)=>setMessage(data.message))
    .catch((err)=>console.error(err))
  },[])

  return (
    <>
      
      <h1>Welcome to chia aur code frontend</h1>
      
      <h2 className="read-the-docs">
       data {message}
      </h2>
    </>
  )
}

export default App
