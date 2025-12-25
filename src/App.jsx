import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'
import Projects from './components/Projects'
import Tasks from './components/Tasks'
import Login from './pages/Login'

function App() {
  // const [count, setCount] = useState(0)

  return (
   <>
  
   <Projects></Projects>
   <Tasks></Tasks>
   {/* <Login></Login> */}
   <h1>hi</h1>
   </>
  )
}

export default App
