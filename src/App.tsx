import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import LiveData from './pages/LiveData'
import Navbar from './components/Navbar'

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/live" element={<LiveData />} />
      </Routes>
    </Router>
  )
}

export default App
