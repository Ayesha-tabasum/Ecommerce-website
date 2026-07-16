
import Hero from "../../components/Hero/Hero"
import Categories from "../../components/Categories/Categories"
import Banner from "../../components/Banner/Banner"
import Product from "../Product/Product"
import Newsletter from "../../components/Newsletter/Newsletter"
import Footer from "../../components/Footer/Footer"
import Navbar from "../../components/Navbar/Navbar"


const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Categories/>
      <Product/>
      <Banner/>
      <Newsletter/>
      <Footer/>
    </div>
  )
}

export default Home
