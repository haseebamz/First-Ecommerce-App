import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Home from "./pages/Home";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
    <div className="wrapper" >
      <BrowserRouter>
        <Navbar expand="lg" className="bg-body-tertiary nav-wrap">
          <Container>
            <Navbar.Brand as={Link} className="navbar" to="/">
              React-Bootstrap
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/">
                  Home
                </Nav.Link>
                <Nav.Link as={Link} to="/Contact">
                  Contact
                </Nav.Link>
                <Nav.Link as={Link} to="/About">
                  About
                </Nav.Link>
                
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Products" element={<Products/>} />
          <Route path="/product/:id" element={<ProductDetails/>}  />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
        </Routes>

     
      </BrowserRouter>
      </div>
    </>
  );
}

export default App;
