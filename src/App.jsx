import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Movies from './pages/Movies'
import Series from './pages/Series'
import Trending from './pages/Trending'
import Search from './pages/Search'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Navigate to='/signup' replace />} />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/login' element={<Login/>}></Route> 
      <Route path='/home' element={<Home/>}/>
      <Route path='/movies' element={<Movies/>}/>
      <Route path='/series' element={<Series/>}/>
      <Route path='/trending' element={<Trending/>}/>
      <Route path='/search' element={<Search/>}/>
      <Route path='*' element={<Navigate to='/home' replace />} />
      </Routes>

    </BrowserRouter>
    </>
  )
}

export default App
                