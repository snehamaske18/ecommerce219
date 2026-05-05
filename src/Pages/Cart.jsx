import React, { useContext } from 'react'
import { CartContext } from '../Context/CartContext'
import { Link } from 'react-router-dom';
import '../product.css'

function Cart() {

    let {carts, setcarts}=useContext(CartContext);

    console.log(carts);


    function removeFromCart(product, index){

    let filteredata =carts.filter((item)=>{
           
        return (
          item!=product
        )
      })

      setcarts(filteredata);

    }
    
  return (
    <div  className="grid">
       {
            carts.map((product, index) => (
              <div key={product.id} className='card'>
                <img src={product.thumbnail} alt={product.title} />
                <h3>{product.title}</h3>
                <p>{product.brand}</p>
                <p>${product.price}</p>

                <Link to={`/details/${product.id}`}>Read More</Link>

                 < button  onClick={()=>{removeFromCart(product, index)}}>REMOVE</button> 
              </div>
            ))
          }


    </div>
  )
}

export default Cart
