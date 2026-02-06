import { useState } from 'react';
import {BrowserRouter, Routes, Route} from "react-router";
import './App.css';
import { Home } from './pages/Home.jsx';
import { Aboutus } from './pages/Aboutus.jsx';
import { Contacts } from './pages/Contacts.jsx';
import { Autorization } from './pages/Autorization.jsx';
import { Link } from 'react-router';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element = {<Home />}/>
        <Route path="/about" element = {<Aboutus />}/>
        <Route path="/contacts" element = {<Contacts />}/>
        <Route path="/sign" element = {<Autorization />}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
    </>
  )
}

export default App
