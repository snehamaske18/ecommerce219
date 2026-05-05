import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../component/Loading'
import './productdetails.css'

function ProductDetails() {

  let [product, setProduct] = useState(null)
  let [loading, setLoading] = useState(true)

  let { id } = useParams()

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        let res = await fetch(`https://dummyjson.com/products/${id}`)
        let data = await res.json()

        setProduct(data)
        setLoading(false)
      } catch (error) {
        console.log(error)
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) return <Loading />

  return (
    <div className="details-container">

      <div className="details-card">

        {/* Left - Images */}
        <div className="images">
          <img className="main-img" src={product.thumbnail} alt={product.title} />

         
        </div>

        {/* Right - Info */}
        <div className="info">
          <h2>{product.title}</h2>

          <p><b>Category:</b> {product.category}</p>
          <p><b>Brand:</b> {product.brand}</p>

          <h3>Price: ${product.price}</h3>
          <p><b>Discount:</b> {product.discountPercentage}%</p>

          <p><b>Rating:</b> ⭐ {product.rating}</p>
          <p><b>Stock:</b> {product.stock}</p>

          <p>{product.description}</p>

         
        </div>

      </div>

    </div>
  )
}

export default ProductDetails