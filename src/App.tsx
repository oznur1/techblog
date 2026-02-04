import React from 'react';

import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/header';
import Home from './pages/home';
import Services from './pages/services';
import About from './pages/about';
import Blogs from './pages/blogs';
import Contact from './pages/contact';
import Login from './pages/login';

function App() {
  return (
  <BrowserRouter>
  <Header/>
  <Routes>
    <Route path='/' element={<Home/>}/>
     <Route path='/services' element={<Services/>}/>
      <Route path='/about' element={<About/>}/>
       <Route path='/blogs' element={<Blogs/>}/>
        <Route path='/contact' element={<Contact/>}/>
         <Route path='/login' element={<Login/>}/>
  </Routes>
  
  </BrowserRouter>
  );
}

export default App;
