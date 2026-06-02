import { Link, useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  // ❌ Remove item from cart
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  // 💰 Total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="container mt-4">
      <h2>Cart Page</h2>

      {/* 🔴 Logout Button */}
      <button onClick={handleLogout} className="btn btn-danger mb-3">
        Logout
      </button>

      {/* 🛒 Back to Products */}
      <Link to="/products">
        <button className="btn btn-primary mb-3 ms-2">Back to Products</button>
      </Link>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="card p-3 mb-3">
              <h5>{item.name}</h5>
              <p>
                ₹{item.price} x {item.quantity} = ₹{item.price * item.quantity}
              </p>
              <button
                className="btn btn-danger"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total Price */}
          <h4>Total: ₹{totalPrice}</h4>

          {/* ✅ Pay Now button */}
          <div className="mt-3">
            <Link to="/checkout">
              <button className="btn btn-success">Pay Now</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;