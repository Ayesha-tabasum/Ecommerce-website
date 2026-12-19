import React from 'react'
import { useState, useEffect } from 'react'
import { getAllProducts } from '../../services/product'
import { search } from '../../services/product'
import Loader from '../../components/Loader'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";

import './Product.css'

const Product = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
 const [filters,setFilters]=useState({search: "",
    category: "",
    sort: "",
    minPrice: "",
    maxPrice: "",
    page: 1,
    limit: 5,})

  const fetchProduct = async (signal) => {
  try {
    setLoading(true);
    const products = Array.isArray(data)
  ? data
  : Array.isArray(data?.data)
  ? data.data
  : Array.isArray(data?.products)
  ? data.products
  : [];

setProduct(products);
  } catch (error) {
    if (error.name !== "CanceledError") console.log(error);
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  
    fetchProduct();
  }, [filters]); // 400ms debounce

  
  if (loading) return <Loader/>;

  return (

   <section className="product-container">
  <h2>PRODUCTS</h2>
  <input className='search'
  type="text"
  placeholder="Search Product..."
  value={filters.search}
  onChange={(e) =>
    setFilters({
      ...filters,
      search: e.target.value,
      page: 1,
    })
  }
/>


<select className='filter'
  value={filters.sort}
  onChange={(e) =>
    setFilters({
      ...filters,
      sort: e.target.value,
    })
  }
>
  <option value="">Newest</option>
  <option value="price-asc">Price Low-High</option>
  <option value="price-des">Price High-Low</option>
  <option value="title-asc">A-Z</option>
  <option value="title-desc">Z-A</option>
</select>

  {
  product.length === 0 ? (
    <h4>NO PRODUCTS FOUND</h4>
  ) : (
    <section className="product">
      {product.map((p) => (
        <div key={p._id} className='product-card'>
          <img
            src={
              p.images && p.images.length > 0
                ? p.images[0]
                : "/placeholder.png"
            }
            alt={p.title}
          />

          <h3>{p.title}</h3>

          <p>
            {p.description
              ? p.description.slice(0, 40) + "..."
              : ""}
          </p>

          
            <button onClick={() => {
    console.log("Clicked", p._id);
    navigate(`/product/${p._id}`);
  }}>Show more</button>
          
        </div>

      ))}

      <div>
  
</div>
    </section>
  )}
</section>

  )
}

export default Product
