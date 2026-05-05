import React from 'react'
import './Home.css'

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <div className="hero">
        <h1>Buy With Us</h1>
        <p>
          Discover amazing products at unbeatable prices. 
          Shop smart, live better.
        </p>
        <button className="btn">Shop Now</button>
      </div>

      {/* Image Section */}
      <div className="image-section">
        <img 
          src="https://static.vecteezy.com/system/resources/thumbnails/023/309/702/small/ai-generative-e-commerce-concept-shopping-cart-with-boxes-on-a-wooden-table-photo.jpg" 
          alt="shopping"
        />
      </div>

      {/* About Section */}
      <div className="about">
        <h2>Why Choose Us?</h2>
        <p>
          We provide high-quality products, fast delivery, and excellent customer service. 
          Your satisfaction is our priority.
        </p>
      </div>

    </div>
  )
}

export default Home