import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Pages/Home'
import AddProduct from './Pages/AddProduct'
import ShowProduct from './Pages/ShowProduct'
import Update from './Pages/Update'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/add' element={<AddProduct/>} />
        <Route path='/products' element={<ShowProduct/>} />
        <Route path='/update/:id' element={<Update/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App