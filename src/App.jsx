import React from 'react'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Route, Router, Routes } from 'react-router-dom'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'
import Courses from './pages/Courses'
import CoursesDetail from './pages/CoursesDetail'
import NavBar2 from './components/NavBar2'


const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <NavBar/>
      <NavBar2/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/courses' element={<Courses/>} />
        <Route path='/courses/:id' element={<CoursesDetail/>}/>
        <Route path='/product' element={<Product/>} >
         <Route path='men' element={<Men/>} />
         <Route path='women' element={<Women/>} />
         <Route path='kids' element={<Kids/>} /> 
        </Route>

        <Route path='*' element={<NotFound/>} />

      </Routes>
      <Footer/>
    </div>
  )
}

export default App