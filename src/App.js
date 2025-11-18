import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './Pages/Home';
import Recipes from './Pages/Recipes';
import Contact from './Pages/Contact';
import './App.css'; // Add custom CSS for footer positioning
import logo from './/Images/logo.jpg'

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
  <div className="container-fluid px-4">
   <Link className="navbar-brand d-flex align-items-center fw-bold text-dark" to="/">
  <img 
    src={logo} 
    alt="Logo" 
    style={{ width: "45px", height: "45px", borderRadius: "50%", marginRight: "10px" }} 
  />
  Maggi Recipes
</Link>


    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link text-dark fw-semibold" to="/">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-dark fw-semibold" to="/recipes">
            Recipes
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-dark fw-semibold" to="/contact">
            Contact
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>


        {/* Main Content */}
        <div className="main-content  flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="footer  text-center  p-3 mt-auto">
          <p className=" footer-content mb-0">© {new Date().getFullYear()} Maggi Recipe World</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
