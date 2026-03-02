import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import P3 from './Components/P3'   // make sure you import it

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<P3 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App