import React from "react"
import { Routes , Route } from "react-router-dom"
import Layout from "./component/Layout/Layout"
import Home from "./component/Layout/Home/Home"
import Menu from "./component/Layout/Menu/Menu"
import About from "./component/Layout/About/About"
import Booking from "./component/Layout/Booking/Booking"
import './App.css'

const App = () => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Layout />} >
           <Route index element={<Home />} />
           <Route path="menu" element={<Menu />} />
           <Route path="about" element={<About />} />\
           <Route path="booking" element={<Booking />} />


        </ Route >

      </Routes>
      
    </div>
  )
}

export default App
