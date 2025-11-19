import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'

import Content from './components/content';
import Header from './components/header';
import Footer from './components/footer';

import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Read from './components/read';
import Create from './components/create';
import Edit from './components/edit';

function App() {

  // Example React state (not used in this lab but kept by default)
  const [count, setCount] = useState(0);

  return (
    <>
      {/* Main application component */}

      {/* BrowserRouter enables routing between different components/pages */}
      <BrowserRouter>

        {/* Navigation bar using React-Bootstrap */}
        <Navbar bg="primary" data-bs-theme="dark">
          <Container>

            {/* Brand logo/title linking back to home */}
            <Navbar.Brand href="/">Navbar</Navbar.Brand>

            {/* Navigation links for different routes */}
            <Nav className="me-auto">
              <Nav.Link href="/">Home</Nav.Link>
              <Nav.Link href="/read">Read</Nav.Link>
              <Nav.Link href="/create">Create</Nav.Link>
            </Nav>

          </Container>
        </Navbar>

        {/* Define all available routes in the application */}
        <Routes>

          {/* Route for the Home page */}
          <Route path='/' element={<Content />}></Route>

          {/* Route to display the list of movies */}
          <Route path='/read' element={<Read />}></Route>

          {/* Route to display the Create Movie form */}
          <Route path='/create' element={<Create />}></Route>

          {/* Route for editing a specific movie, using its id */}
          <Route path='/edit/:id' element={<Edit />}></Route>

        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
