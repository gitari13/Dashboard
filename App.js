import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes, } from 'react-router-dom';
import Home from './components/Home';
import Courses from './pages/Courses';
import Department from './pages/Department';
import Faculty from './pages/Faculty';
import Settings from './pages/Settings';
import Unit from './pages/Unit';
import Login from './pages/Login';
import Register from './pages/Register';



function App() {
  return (

     <>
     <Home />
     
      <Router>
        <Routes>
      
          <Route path="/course" element={<Courses />} />
          <Route path="/department" element={<Department />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/unit" element={<Unit />} />
         
        </Routes>
      </Router>
    </>
 
  );
}

export default App;