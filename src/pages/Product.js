import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Product({ cart, setCart }) {
  const navigate = useNavigate();

  // 🔍 Search
  const [search, setSearch] = useState("");

  // 🎯 Price Filter
  const [priceFilter, setPriceFilter] = useState("all");

  // 🛍️ Products (added category also)
  const products = [
    { id: 1, name: "iPhone", price: 70000, category: "electronics", image: "/images/iPhone.jpg" },
    { id: 2, name: "Laptop", price: 50000, category: "electronics", image: "/images/laptop.jpg" },
    { id: 3, name: "Shoes", price: 2000, category: "fashion", image: "/images/shoes.jpg" },
  ];

  // ❤️ Wishlist
  const addToWishlist = (item) => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find((i) => i.id === item.id);
    if (!exists) {
      wishlist.push(item);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert("Added to Wishlist ❤️");
    } else {
      alert("Already in Wishlist");
    }
  };

  // ➕ Cart
  const addToCart = (item) => {
    const existingItem = cart.find((i) => i.id === item.id);

    if (existingItem) {
      const updatedCart = cart.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // 🔍 + 🎯 Filter Logic
  const filteredProducts = products.filter((item) => {
    // search filter
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    // price filter
    let matchesPrice = true;

    if (priceFilter === "low") {
      matchesPrice = item.price < 10000;
    } else if (priceFilter === "medium") {
      matchesPrice = item.price >= 10000 && item.price <= 60000;
    } else if (priceFilter === "high") {
      matchesPrice = item.price > 60000;
    }

    return matchesSearch && matchesPrice;
  });

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="container mt-4">
      <h2>Product Page</h2>

      {/* 🔴 Logout */}
      <button onClick={handleLogout} className="btn btn-danger mb-3">
        Logout
      </button>

      {/* 🛒 Cart */}
      <Link to="/cart">
        <button className="btn btn-warning mb-3 ms-2">
          Cart ({cart.length})
        </button>
      </Link>

      {/* ❤️ Wishlist */}
      <Link to="/wishlist">
        <button className="btn btn-info mb-3 ms-2">
          Wishlist ❤️
        </button>
      </Link>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search products..."
        className="form-control mb-3"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🎯 Price Filter */}
      <select
        className="form-control mb-3"
        onChange={(e) => setPriceFilter(e.target.value)}
      >
        <option value="all">All Prices</option>
        <option value="low">Below ₹10,000</option>
        <option value="medium">₹10,000 - ₹60,000</option>
        <option value="high">Above ₹60,000</option>
      </select>

      {/* 📦 Products */}
      <div className="row">
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((item) => (
            <div className="col-md-4" key={item.id}>
              <div className="card p-3 mb-4 shadow">
                <img
                  src={item.image}
                  alt={item.name}
                  className="img-fluid mb-2"
                  style={{ height: "200px", objectFit: "contain" }}
                />

                <h4>{item.name}</h4>
                <p>Price: ₹{item.price}</p>

                <button
                  className="btn btn-primary me-2"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>

                <button
                  className="btn btn-outline-danger"
                  onClick={() => addToWishlist(item)}
                >
                  ❤️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Product;