import { Link } from "react-router-dom";
import heroImg from "../assets/images/hero-img.png";
import '../styles/home.scss'
import Services from "../services/Services";
import ProductList from "../components/UI/ProductList";
import { useEffect, useState } from "react";
import products from "../assets/data/products";
const Home = () => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  useEffect(() => {
   const filteredTrendingProducts = products.filter(
      (item) => item.category === "mobile"
    );
    setTrendingProducts(filteredTrendingProducts)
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
    </main>
  )
}

export default Home