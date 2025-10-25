
import { Route, Routes } from 'react-router'
import './App.css'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Header from './Components/Header'
import Footer from './Components/Footer'


function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={ <Landing/> }/>
      <Route path="/home" element={ <Home/> }/>
    </Routes>
    <Footer/>
      
    </>
  )
}

export default App
