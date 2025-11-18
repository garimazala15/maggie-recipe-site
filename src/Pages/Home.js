import homeImg from "../Images/home2.jpg";
import "../App.css"; // we’ll add styles here
import { Link } from "react-router-dom";  // <-- Import Link


export default function Home() {
  return (
    <div className="home-page">
  <div className="home-overlay">

    <h1 className="text-warning fw-bold mb-3 text-center">
      Welcome to Maggi Recipe World 
    </h1>

    <p className="fs-5 text-center text-light">
      Discover unique, delicious, and quick Maggi recipes created just for you!
    </p>

    <div className="text-center mt-4">
      <Link to="/recipes" className="magic-btn">
        Explore
      </Link>
    </div>

    <div className="home-features mt-5">
      <div className="feature-box">⭐ Quick & Easy</div>
      <div className="feature-box">🧀 Cheesy Specials</div>
      <div className="feature-box">🔥 Spicy Delights</div>
    </div>

  </div>
</div>

  );
}
