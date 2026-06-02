import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Checkout({ cart, setCart }) {
  const navigate = useNavigate();

  const [orderPlaced, setOrderPlaced] = useState(false);

  // 🧾 Form state
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: "",
  });

  // 💰 Total
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // 🧾 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 💳 Place Order
  const handleOrder = () => {
    // 🚨 Simple validation
    if (!form.name || !form.phone || !form.address || !form.pincode) {
      alert("Please fill all details");
      return;
    }

    // 📦 Create order object
    const newOrder = {
      id: Date.now(),
      items: cart,
      total: totalPrice,
      user: form,
      date: new Date().toLocaleString(),
      status: "Order Placed",
    };

    // 📦 Save multiple orders
    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    existingOrders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(existingOrders));

    setOrderPlaced(true);

    // 🧹 clear cart
    setCart([]);
    localStorage.removeItem("cart");

    // 🔄 redirect to orders page
    setTimeout(() => {
      navigate("/orders");
    }, 2000);
  };

  return (
    <div className="container mt-4">
      <h2>💳 Checkout Page</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : orderPlaced ? (
        <h3 className="text-success">
          🎉 Order placed successfully!
        </h3>
      ) : (
        <>
          {/* 🧾 User Details Form */}
          <div className="card p-3 mb-3">
            <h4>Shipping Details</h4>

            <input
              type="text"
              name="name"
              placeholder="Name"
              className="form-control mb-2"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              className="form-control mb-2"
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Address"
              className="form-control mb-2"
              onChange={handleChange}
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              className="form-control mb-2"
              onChange={handleChange}
            />
          </div>

          {/* 📦 Order Items */}
          <div className="card p-3 mb-3">
            <h4>Order Summary</h4>
            {cart.map((item) => (
              <p key={item.id}>
                {item.name} - ₹{item.price} × {item.quantity}
              </p>
            ))}
          </div>

          {/* 💰 Total */}
          <h3>Total: ₹{totalPrice}</h3>

          {/* 💳 Button */}
          <button
            className="btn btn-success mt-3"
            onClick={handleOrder}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;