import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Home Page</h2>

      <br />

      <Link to="/login">Go to Login</Link>

      <br /><br />

      <Link to="/products">View Products</Link>
    </div>
  );
}

export default Home;