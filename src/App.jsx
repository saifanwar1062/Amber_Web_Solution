import { useState } from 'react'
import { HelmetProvider } from 'react-helmet-async'

import './App.css'
import AllRoutes from './Allroutes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <HelmetProvider>
      <AllRoutes />
    </HelmetProvider>
  )
}

export default App
