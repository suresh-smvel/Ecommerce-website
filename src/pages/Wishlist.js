function Wishlist() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  return (
    <div className="container mt-4">
      <h2>❤️ Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item) => (
          <div key={item.id} className="card p-3 mb-3">
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;