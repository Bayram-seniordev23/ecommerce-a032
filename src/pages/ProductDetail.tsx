import { useParams } from "react-router-dom";
import products from "../assets/data/products";


const ProductDetail = () => {
  const { id } = useParams();

  const product = products.find((item)=> item.id === id);
  
  return (
    <div>
<img width={250} src={product.imgUrl} alt="" />
    </div>
  )
}

export default ProductDetail