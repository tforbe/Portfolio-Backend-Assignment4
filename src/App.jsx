import React, { useState } from 'react';
import {BrowserRouter as Router, Route, Link, Routes} from 'react-router-dom';

// imports
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Education from './pages/Education';
import Services from './pages/Services';
import Contact from './pages/Contact';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import API_URL from './config';

import Logo from './assets/TF-logo.png';
//nav function 
function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleSignOut = async () => {
    try {
      await fetch(`${API_URL}/auth/signout`);
    } catch (err) {
      console.error(err);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      {/* css setup */}
      <div style={{fontFamily: 'Arial, sans-serif'}}>
          <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '15px 30px',
            backgroundColor: '#808080',
            color: '#000000'
          }}> 
          {/* custom logo */}
          <div style={{display: 'flex', alignItems: 'center'}}>
            <img src={Logo} alt="TF Portfolio Logo"
            style={{height: '50px', width: 'auto'}}
            />
          </div>
          {/* links list */}
          <ul style={{display: 'flex', alignItems: 'center', listStyle: 'none', gap: '20px', margin: 0, padding: 0}}>
            <li><Link to="/" style={{color: '#ffffff', textDecoration: 'none'}}>Home</Link></li>
            <li><Link to="/about" style={{color: '#ffffff', textDecoration: 'none'}}>About Me</Link></li>
            <li><Link to="/projects" style={{color: '#ffffff', textDecoration: 'none'}}>Projects</Link></li>
            <li><Link to="/education" style={{color: '#ffffff', textDecoration: 'none'}}>Education</Link></li>
            <li><Link to="/services" style={{color: '#ffffff', textDecoration: 'none'}}>Services</Link></li>
            <li><Link to="/contact" style={{color: '#ffffff', textDecoration: 'none'}}>Contact</Link></li>
            {!user ? (
              <>
                <li><Link to="/signin" style={{color: '#ffffff', textDecoration: 'none'}}>Sign In</Link></li>
                <li><Link to="/signup" style={{color: '#ffffff', textDecoration: 'none'}}>Sign Up</Link></li>
              </>
            ) : (
              <>
                <li style={{color: '#000000', fontWeight: 'bold'}}>{user.name} ({user.role})</li>
                <li><button onClick={handleSignOut} style={{backgroundColor: '#000000', color: '#ffffff', border: 'none', padding: '5px 10px', cursor: 'pointer'}}>Sign Out</button></li>
              </>
            )}
          </ul>
          </nav>
          <div style={{maxWidth: '1200px', margin: '0 auto', padding: '20px'}}>
            {/* defines paths for the links in the list */}
            <Routes>
              <Route path="/" element={<Home />}/>
              <Route path="/about" element={<About />}/>
              <Route path="/projects" element={<Projects user={user} />}/>
              <Route path="/education" element={<Education user={user} />}/>
              <Route path="/services" element={<Services />}/>
              <Route path="/contact" element={<Contact user={user} />}/>
              <Route path="/signin" element={<SignIn setUser={setUser} />}/>
              <Route path="/signup" element={<SignUp />}/>
            </Routes>
          </div>
      </div>
    </Router>
  );
}

export default App;
