import React from 'react'
import { getOneProduct } from '../../services/product'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Loader from '../../components/Loader'
import "./ProductDetail.css"
 import {  FaHeart , FaStar } from 'react-icons/fa'
 import { toast } from 'react-toastify';
 import { addToCart } from '../../services/cart'
 import { useNavigate } from 'react-router-dom'


const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const navigate=useNavigate();
    const [quantity,setQuantity]=useState(1);
  

    //increase quantity
    const increaseQuantity=()=>{
       setQuantity((prev)=>prev+1)
       toast.success("quantity increase successfully")
    }


    //decrease quantity
    const decreaseQuantity=()=>{
        if(quantity>1)
       setQuantity((prev)=>prev-1)
    toast.success("quantity deleted successfully")
    }

            //ADD TO CART FUNCTION

   const handleAddToCart = async (productId, quantity) => {
    try {
        await addToCart(productId, quantity);

        toast.success("Product added to cart");
        navigate("/cart/getCart");

    } catch (error) {

        if (error.response?.status === 401) {

            toast.error("Please login first");

            setTimeout(() => {
                navigate("/auth/login");
            }, 1500);

        } else {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );
        }
    }
};

        //FETCH ONE PRODUCT
    const FetchOneProduct = async () => {
        try {
            const data = await getOneProduct(id);
            console.log(data.data);
           
            setProduct(data.data)
        } catch (error) {
            console.log(error)
        }
    };

    useEffect(() => {
        FetchOneProduct()
         
    }, [id])

    if (!product) { return <Loader /> }

    return (
        <section>
            <div className='product-details'>
                <div className="product-img">
                    <img src={product.images?.[0]} alt={product.title} />
                    
                </div>
                <div className="product-detail">
                    <h1>{product.title}</h1>
                    <h3>{product.description}</h3>
                    <h3>Price : {product.price}</h3>
                    {
                        product.discountPrice > 0 && (
                            <p>Discount : {product.discountPrice}%</p>
                        )
                    }
                    <div className="rating">
     <FaStar/><FaStar/><FaStar/><FaStar/><FaStar/>
                    </div>
                    {

                        product.category ?  ( <h2>
                        <strong>Category : </strong> {product.category?.name }
                    </h2>) : (
                         <h3>{"NO CATEGORY YET"}</h3>
                    )
                    }
                    <div className="quantity">
                        <button onClick={increaseQuantity}>+</button>
                        <p>{quantity}</p>
                        <button onClick={decreaseQuantity}>-</button>
                    </div>
                    <div className="buttons">
                        <button className="wishlist"> <FaHeart/> Wishlist</button>
                        <button className="cart-btn" onClick={()=>handleAddToCart(product._id,quantity)}>Add to cart</button>
                    </div>

                </div>
            </div>
<hr/>
            <div className="reviews">
                <h2>Product reviews</h2>
               <section className="review">
                {
                     (product.reviews?.length ?? 0) === 0 ? (
                        <h3>NO REVIEWS YET</h3>
                    ) : (
                        product.reviews.map((p) => (
                            <div key={p._id}>
                                <h4>{p.user?.name}</h4>
                                <p>
                                    <FaStar/><FaStar/><FaStar/><FaStar/><FaStar/>
                                </p>
                                <p>{p.comment}</p>
                            </div>
                        ))
                    )
                }
               </section>
            </div>

        </section>
    )
}

export default ProductDetail