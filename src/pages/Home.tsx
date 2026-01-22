import { Link } from "react-router-dom";
import heroImg from "../assets/images/hero-img.png";
import '../styles/home.scss'
import Services from "../services/Services";
import ProductList from "../components/UI/ProductList";
import { useEffect, useState } from "react";
import products from "../assets/data/products";
import Oclock from "../components/UI/Oclock"
const Home = () => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [bestSalesProducts, setBestSalesProducts] = useState([]);
  useEffect(() => {
   const filteredTrendingProducts = products.filter(
      (item) => item.category === "mobile"
    );
       const filteredBestSalesProducts = products.filter(
      (item) => item.category === "chair"
    );
    setTrendingProducts(filteredTrendingProducts)
    setBestSalesProducts(filteredBestSalesProducts)
  }, [])

  const year = new Date().getFullYear();
  return (
    <main>
      <section className="hero__section">
        <div className="box-left">
          <h1>Welcome to SalehFlix</h1>
          <p>Your ultimate destination for movies and series.
            Explore our vast collection and find your next favorite watch!{year}</p>
          <Link to="/shop">
            <button>Shop now</button>
          </Link>
        </div>
        <div className="box-right">
          <img src={heroImg} alt="Hero Image" />
        </div>
      </section>
      <Services />
      <section className="trending_product">
        <h1>Trending Product</h1>
        <ProductList data={trendingProducts}/>

      </section>
      <section>
        <h1 className="text-center">
Best Sales Product</h1>
        <ProductList data={bestSalesProducts}/>
      </section>
      <section className="oclockSection">
        <h1>Endirimli mehsullara son</h1>
        <Oclock/>
<h1>Gun</h1>
      </section>
    </main>
  )
}


export default Home