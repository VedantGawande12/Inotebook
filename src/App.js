import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Navbar from './components/Navbar';
import NoteState from './context/notes/NoteState';
import Alert from './components/Alert';
import Login from './components/Login';
import Signup from './components/Signup';
import { useState } from 'react';

function App() {
  const [alert,setalert] = useState(null);
  const showalert = (message,type) => {
    setalert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setalert(null);
    }, 2000);
  } 
  return (
    <>
    <NoteState>
    <Router>
      <Navbar />
      <Alert alert={alert} />
      <div className="App container my-3">
        <Routes>
          <Route path="/" element={<Home showalert={showalert} />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login showalert={showalert} />} />
          <Route path="/signup" element={<Signup showalert={showalert} />} />
        </Routes>
      </div>
    </Router>
    </NoteState>
    </>
  );
}

export default App;