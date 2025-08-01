import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Sample products
const products = [
  {
    id: 1,
    name: "Elegant Evening Dress",
    desc: "Perfect for parties and weddings.",
    price: 799,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Classic Men's Suit",
    desc: "Ideal for formal events.",
    price: 999,
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Designer Handbag",
    desc: "Trendy and spacious.",
    price: 499,
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Casual T-Shirt",
    desc: "Comfortable and stylish.",
    price: 199,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    name: "Party Gown",
    desc: "Shine at every party.",
    price: 899,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80"
  }
];

// Navbar component
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="logo">STYLE ON RENT</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/cart">Cart ({cartCount})</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

// Footer component
function Footer() {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} STYLE ON RENT. All rights reserved.</p>
    </footer>
  );
}

// Home page
function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to STYLE ON RENT</h1>
        <p>Rent the latest fashion at affordable prices. Look stylish for every occasion!</p>
        <Link to="/products"><button className="cta-btn">Shop Now</button></Link>
      </div>
      <div className="banner-images">
        <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80" alt="Dress" />
        <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80" alt="Suit" />
        <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80" alt="Bag" />
      </div>
    </div>
  );
}

// Product card component
function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.desc}</p>
      <p className="price">₹{product.price} / day</p>
      <button onClick={() => addToCart(product)}>Rent Now</button>
    </div>
  );
}

// Products page
function Products({ addToCart }) {
  return (
    <div>
      <h2>Our Collection</h2>
      <div className="products-list">
        {products.map(product => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

// Cart page
function Cart({ cart }) {
  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item, idx) => (
            <li key={idx}>
              <img src={item.image} alt={item.name} width={60} />
              <span>{item.name}</span>
              <span>₹{item.price} / day</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// About page
function About() {
  return (
    <div>
      <h2>About Us</h2>
      <p>
        STYLE ON RENT is an innovative e-commerce platform that allows customers to rent fashionable clothes and accessories for every occasion. Our mission is to make style accessible and affordable for everyone.
      </p>
    </div>
  );
}

// Contact page
function Contact() {
  return (
    <div>
      <h2>Contact Us</h2>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows={4} required></textarea>
        <button type="submit">Send</button>
      </form>
      <p>Email: support@styleonrent.com</p>
    </div>
  );
}

// Main App component
function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Inline CSS for quick setup
  React.useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      body {
        font-family: 'Segoe UI', Arial, sans-serif;
        background: #f7f7f7;
        color: #222;
        margin: 0;
      }
      .navbar {
        background: #fff;
        box-shadow: 0 2px 6px #0001;
        padding: 1rem 2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .logo {
        font-size: 1.5rem;
        font-weight: bold;
        color: #1a4d8f;
      }
      .nav-links {
        list-style: none;
        display: flex;
        gap: 1.5rem;
        margin: 0;
        padding: 0;
      }
      .nav-links a {
        text-decoration: none;
        color: #1a4d8f;
        font-weight: 500;
        transition: color 0.2s;
      }
      .nav-links a:hover {
        color: #e67300;
      }
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem 1rem;
      }
      .hero {
        background: linear-gradient(90deg, #e0eafc 0%, #cfdef3 100%);
        padding: 3rem 1rem;
        text-align: center;
        border-radius: 0 0 30px 30px;
        margin-bottom: 2rem;
      }
      .cta-btn {
        background: #e67300;
        color: #fff;
        border: none;
        padding: 0.8rem 2rem;
        border-radius: 25px;
        font-size: 1rem;
        cursor: pointer;
        transition: background 0.2s;
      }
      .cta-btn:hover {
        background: #1a4d8f;
      }
      .banner-images {
        display: flex;
        gap: 2rem;
        justify-content: center;
        margin: 2rem 0;
      }
      .banner-images img {
        width: 200px;
        border-radius: 16px;
        box-shadow: 0 2px 8px #0002;
      }
      .products-list {
        display: flex;
        gap: 2rem;
        flex-wrap: wrap;
        justify-content: center;
        margin: 2rem 0;
      }
      .product-card {
        background: #fff;
        border-radius: 16px;
        box-shadow: 0 2px 8px #0002;
        padding: 1rem;
        width: 250px;
        text-align: center;
        transition: transform 0.2s;
      }
      .product-card:hover {
        transform: translateY(-5px) scale(1.03);
      }
      .product-card img {
        width: 100%;
        border-radius: 12px;
        margin-bottom: 1rem;
      }
      .product-card h3 {
        margin: 0.5rem 0 0.25rem 0;
      }
      .product-card p {
        margin-bottom: 1rem;
      }
      .price {
        color: #e67300;
        font-weight: bold;
      }
      .product-card button {
        background: #1a4d8f;
        color: #fff;
        border: none;
        padding: 0.5rem 1.5rem;
        border-radius: 20px;
        cursor: pointer;
        margin-bottom: 0.5rem;
      }
      .product-card button:hover {
        background: #e67300;
      }
      .cart-list {
        list-style: none;
        padding: 0;
      }
      .cart-list li {
        display: flex;
        align-items: center;
        gap: 1rem;
        background: #fff;
        margin-bottom: 1rem;
        padding: 1rem;
        border-radius: 12px;
        box-shadow: 0 2px 8px #0001;
      }
      .contact-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 1rem;
      }
      .contact-form input, .contact-form textarea {
        padding: 0.7rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        outline: none;
      }
      .contact-form button {
        background: #e67300;
        color: #fff;
        border: none;
        padding: 0.7rem;
        border-radius: 20px;
        font-size: 1rem;
        cursor: pointer;
      }
      .contact-form button:hover {
        background: #1a4d8f;
      }
      footer {
        background: #1a4d8f;
        color: #fff;
        text-align: center;
        padding: 1rem 0;
        margin-top: 2rem;
        border-radius: 0 0 16px 16px;
      }
      @media (max-width: 768px) {
        .container {
          width: 95%;
          padding: 1rem 0.5rem;
        }
        .products-list {
          flex-direction: column;
          align-items: center;
        }
        .banner-images {
          flex-direction: column;
          align-items: center;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <Router>
      <Navbar cartCount={cart.length} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;